-- NOOI WELL — Hồ sơ Sức khỏe (giai đoạn 1)
-- Nguyên tắc: dữ liệu sức khỏe lưu ở schema `well`, mã hóa bằng pgcrypto (khóa nằm ở server Well),
-- RLS bật + không cấp quyền bảng cho client. NOOI Core chỉ giữ mã tham chiếu + trạng thái đồng thuận
-- trong public.health_profile_refs.

create schema if not exists well;
revoke all on schema well from public;
grant usage on schema well to service_role;

create table if not exists well.consents (
  user_id uuid not null references auth.users(id) on delete cascade,
  purpose text not null check (purpose in ('health_profile_store', 'health_profile_share_guider', 'research_anonymous')),
  granted boolean not null default false,
  policy_version text not null default '2026-12-19',
  updated_at timestamptz not null default now(),
  primary key (user_id, purpose)
);

create table if not exists well.health_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  ciphertext text not null,
  key_version integer not null default 1,
  consent_version text not null default '2026-12-19',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists well.audit_log (
  id bigserial primary key,
  user_id uuid,
  actor text not null,
  action text not null,
  detail jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists well_audit_user_idx on well.audit_log(user_id, created_at desc);

-- Mã tham chiếu tối thiểu phía NOOI Core (KHÔNG chứa dữ liệu sức khỏe)
create table if not exists public.health_profile_refs (
  user_id uuid primary key references auth.users(id) on delete cascade,
  well_ref uuid not null default gen_random_uuid(),
  consent_store boolean not null default false,
  consent_share_guider boolean not null default false,
  consent_research boolean not null default false,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

alter table well.consents enable row level security;
alter table well.health_profiles enable row level security;
alter table well.audit_log enable row level security;
alter table public.health_profile_refs enable row level security;

revoke all on all tables in schema well from anon, authenticated, public;
revoke all on all sequences in schema well from anon, authenticated, public;
revoke all on public.health_profile_refs from anon, authenticated, public;

-- ============ HÀM LÕI (chỉ service_role gọi được qua cầu nối public.*) ============

create or replace function well._mirror_ref(p_user uuid)
returns void language sql security definer set search_path = well, public as $$
  insert into public.health_profile_refs (user_id, consent_store, consent_share_guider, consent_research, updated_at)
  select p_user,
    coalesce(bool_or(granted) filter (where purpose = 'health_profile_store'), false),
    coalesce(bool_or(granted) filter (where purpose = 'health_profile_share_guider'), false),
    coalesce(bool_or(granted) filter (where purpose = 'research_anonymous'), false),
    now()
  from well.consents where user_id = p_user
  on conflict (user_id) do update set
    consent_store = excluded.consent_store,
    consent_share_guider = excluded.consent_share_guider,
    consent_research = excluded.consent_research,
    updated_at = now();
$$;

create or replace function well.save_health(
  p_user uuid, p_passphrase text, p_data jsonb,
  p_consent_store boolean, p_consent_share boolean, p_consent_research boolean,
  p_actor text default 'well-app'
) returns jsonb language plpgsql security definer set search_path = well, public, extensions as $$
declare v_cipher text;
begin
  if p_user is null then raise exception 'USER_REQUIRED'; end if;
  if p_passphrase is null or length(p_passphrase) < 16 then raise exception 'KEY_INVALID'; end if;
  if p_data is null or jsonb_typeof(p_data) <> 'object' then raise exception 'DATA_INVALID'; end if;
  if length(p_data::text) > 32768 then raise exception 'DATA_TOO_LARGE'; end if;
  if not coalesce(p_consent_store, false) then raise exception 'CONSENT_REQUIRED'; end if;

  insert into well.consents (user_id, purpose, granted, updated_at) values
    (p_user, 'health_profile_store', true, now()),
    (p_user, 'health_profile_share_guider', coalesce(p_consent_share, false), now()),
    (p_user, 'research_anonymous', coalesce(p_consent_research, false), now())
  on conflict (user_id, purpose) do update set granted = excluded.granted, updated_at = now();

  v_cipher := encode(extensions.pgp_sym_encrypt(p_data::text, p_passphrase, 'cipher-algo=aes256'), 'base64');

  insert into well.health_profiles (user_id, ciphertext, key_version, updated_at)
  values (p_user, v_cipher, 1, now())
  on conflict (user_id) do update set ciphertext = excluded.ciphertext, updated_at = now();

  perform well._mirror_ref(p_user);
  insert into well.audit_log (user_id, actor, action, detail)
  values (p_user, coalesce(p_actor, 'well-app'), 'save_health', jsonb_build_object('key_version', 1));

  return jsonb_build_object('ok', true, 'updated_at', now());
end $$;

create or replace function well.get_health(p_user uuid, p_passphrase text, p_actor text default 'well-app')
returns jsonb language plpgsql security definer set search_path = well, public, extensions as $$
declare v_store boolean; v_cipher text; v_updated timestamptz; v_data jsonb;
begin
  if p_user is null then raise exception 'USER_REQUIRED'; end if;
  select granted into v_store from well.consents where user_id = p_user and purpose = 'health_profile_store';
  if not coalesce(v_store, false) then raise exception 'CONSENT_REQUIRED'; end if;

  select ciphertext, updated_at into v_cipher, v_updated from well.health_profiles where user_id = p_user;
  if v_cipher is null then
    return jsonb_build_object('profile', null, 'updated_at', null, 'consents',
      (select jsonb_object_agg(purpose, granted) from well.consents where user_id = p_user));
  end if;

  v_data := extensions.pgp_sym_decrypt(decode(v_cipher, 'base64'), p_passphrase)::jsonb;
  insert into well.audit_log (user_id, actor, action, detail) values (p_user, coalesce(p_actor, 'well-app'), 'read_health', '{}'::jsonb);

  return jsonb_build_object(
    'profile', v_data,
    'updated_at', v_updated,
    'consents', (select coalesce(jsonb_object_agg(purpose, granted), '{}'::jsonb) from well.consents where user_id = p_user)
  );
end $$;

create or replace function well.get_status(p_user uuid)
returns jsonb language sql security definer set search_path = well, public as $$
  select jsonb_build_object(
    'has_profile', exists(select 1 from well.health_profiles where user_id = p_user),
    'updated_at', (select updated_at from well.health_profiles where user_id = p_user),
    'well_ref', (select well_ref from public.health_profile_refs where user_id = p_user),
    'consents', (select coalesce(jsonb_object_agg(purpose, granted), '{}'::jsonb) from well.consents where user_id = p_user)
  );
$$;

create or replace function well.set_consent(p_user uuid, p_purpose text, p_granted boolean, p_actor text default 'well-app')
returns jsonb language plpgsql security definer set search_path = well, public as $$
begin
  if p_purpose not in ('health_profile_store', 'health_profile_share_guider', 'research_anonymous') then
    raise exception 'PURPOSE_INVALID';
  end if;
  insert into well.consents (user_id, purpose, granted, updated_at)
  values (p_user, p_purpose, coalesce(p_granted, false), now())
  on conflict (user_id, purpose) do update set granted = excluded.granted, updated_at = now();
  perform well._mirror_ref(p_user);
  insert into well.audit_log (user_id, actor, action, detail)
  values (p_user, coalesce(p_actor, 'well-app'), 'set_consent', jsonb_build_object('purpose', p_purpose, 'granted', coalesce(p_granted, false)));
  return jsonb_build_object('ok', true, 'purpose', p_purpose, 'granted', coalesce(p_granted, false));
end $$;

-- ============ CẦU NỐI public.* CHO POSTGREST ============

create or replace function public.well_health_save(
  p_user uuid, p_passphrase text, p_data jsonb,
  p_consent_store boolean, p_consent_share boolean, p_consent_research boolean, p_actor text
) returns jsonb language sql security definer set search_path = well, public as $$
  select well.save_health(p_user, p_passphrase, p_data, p_consent_store, p_consent_share, p_consent_research, p_actor);
$$;

create or replace function public.well_health_get(p_user uuid, p_passphrase text, p_actor text)
returns jsonb language sql security definer set search_path = well, public as $$
  select well.get_health(p_user, p_passphrase, p_actor);
$$;

create or replace function public.well_health_status(p_user uuid)
returns jsonb language sql security definer set search_path = well, public as $$
  select well.get_status(p_user);
$$;

create or replace function public.well_consent_set(p_user uuid, p_purpose text, p_granted boolean, p_actor text)
returns jsonb language sql security definer set search_path = well, public as $$
  select well.set_consent(p_user, p_purpose, p_granted, p_actor);
$$;

revoke execute on all functions in schema well from public, anon, authenticated;
revoke execute on function public.well_health_save(uuid, text, jsonb, boolean, boolean, boolean, text) from public, anon, authenticated;
revoke execute on function public.well_health_get(uuid, text, text) from public, anon, authenticated;
revoke execute on function public.well_health_status(uuid) from public, anon, authenticated;
revoke execute on function public.well_consent_set(uuid, text, boolean, text) from public, anon, authenticated;

grant execute on function public.well_health_save(uuid, text, jsonb, boolean, boolean, boolean, text) to service_role;
grant execute on function public.well_health_get(uuid, text, text) to service_role;
grant execute on function public.well_health_status(uuid) to service_role;
grant execute on function public.well_consent_set(uuid, text, boolean, text) to service_role;

notify pgrst, 'reload schema';
