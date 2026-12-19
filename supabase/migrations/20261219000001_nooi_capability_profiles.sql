-- Hồ sơ Năng lực NOOI — Giai đoạn 1: thông tin tự khai + xác minh (cấp TRUST)

create table if not exists public.capability_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  headline text,
  primary_field text,
  years_experience integer check (years_experience is null or (years_experience >= 0 and years_experience <= 80)),
  summary text,
  languages text[] not null default '{}'::text[],
  status text not null default 'draft' check (status in ('draft', 'submitted', 'verified')),
  verified_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.capability_educations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  school text not null check (char_length(school) between 1 and 300),
  degree text check (degree is null or char_length(degree) <= 200),
  field_of_study text check (field_of_study is null or char_length(field_of_study) <= 200),
  start_year integer check (start_year is null or (start_year >= 1900 and start_year <= 2100)),
  end_year integer check (end_year is null or (end_year >= 1900 and end_year <= 2100)),
  description text check (description is null or char_length(description) <= 1000),
  is_verified boolean not null default false,
  verified_at timestamptz,
  verified_by uuid,
  created_at timestamptz not null default now()
);
create index if not exists capability_educations_user_idx on public.capability_educations(user_id);

create table if not exists public.capability_experiences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  organization text not null check (char_length(organization) between 1 and 300),
  role text not null check (char_length(role) between 1 and 200),
  start_year integer check (start_year is null or (start_year >= 1900 and start_year <= 2100)),
  end_year integer check (end_year is null or (end_year >= 1900 and end_year <= 2100)),
  is_current boolean not null default false,
  description text check (description is null or char_length(description) <= 1000),
  is_verified boolean not null default false,
  verified_at timestamptz,
  verified_by uuid,
  created_at timestamptz not null default now()
);
create index if not exists capability_experiences_user_idx on public.capability_experiences(user_id);

create table if not exists public.capability_credentials (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 300),
  issuer text not null check (char_length(issuer) between 1 and 300),
  issued_year integer check (issued_year is null or (issued_year >= 1900 and issued_year <= 2100)),
  credential_ref text check (credential_ref is null or char_length(credential_ref) <= 200),
  credential_url text check (credential_url is null or char_length(credential_url) <= 500),
  note text check (note is null or char_length(note) <= 1000),
  is_verified boolean not null default false,
  verified_at timestamptz,
  verified_by uuid,
  created_at timestamptz not null default now()
);
create index if not exists capability_credentials_user_idx on public.capability_credentials(user_id);

create table if not exists public.capability_relations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  related_name text not null check (char_length(related_name) between 1 and 200),
  relationship text not null check (char_length(relationship) between 1 and 100),
  related_user_id uuid references auth.users(id) on delete set null,
  note text check (note is null or char_length(note) <= 500),
  is_verified boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists capability_relations_user_idx on public.capability_relations(user_id);

-- RLS: chỉ chủ hồ sơ đọc/ghi dữ liệu của mình (API dùng service role sau khi xác thực, policy bảo vệ thêm nếu gọi trực tiếp)
do $$
declare t text;
begin
  foreach t in array array['capability_profiles','capability_educations','capability_experiences','capability_credentials','capability_relations'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "capability_own" on public.%I', t);
    execute format('create policy "capability_own" on public.%I for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id)', t);
    execute format('revoke all on public.%I from anon', t);
  end loop;
end $$;

-- Quy tắc điểm uy tín khi xác minh năng lực (một lần cho mỗi mục được xác minh, tối đa 40)
insert into wallet.earn_rules (code, name, asset_code, amount, max_per_user, cooldown_seconds, active, notes) values
  ('CAPABILITY_VERIFIED', 'Xác minh năng lực / chứng chỉ', 'TRUST', 40, 40, 0, true, 'Hội đồng/ban xác minh NOOI duyệt một mục trong Hồ sơ Năng lực')
on conflict (code) do nothing;
