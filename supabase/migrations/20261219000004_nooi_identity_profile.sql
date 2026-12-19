-- Hồ sơ Định danh: mã NOOI ID + trường liên hệ + quyền riêng tư Tiền định

alter table public.profiles add column if not exists nooi_id text;
alter table public.profiles add column if not exists contact_email text;
alter table public.profiles add column if not exists contact_phone text;
alter table public.profiles add column if not exists contact_address text;
alter table public.profiles add column if not exists destiny_privacy jsonb not null default '{"than_so": false, "tu_vi": false, "chiem_tinh": false}'::jsonb;

update public.profiles
set nooi_id = 'NOOI-' || upper(substr(replace(user_id::text, '-', ''), 1, 8))
where nooi_id is null;

create or replace function public.profiles_set_nooi_id()
returns trigger language plpgsql set search_path = public as $$
begin
  if new.nooi_id is null or new.nooi_id = '' then
    new.nooi_id := 'NOOI-' || upper(substr(replace(new.user_id::text, '-', ''), 1, 8));
  end if;
  return new;
end $$;

drop trigger if exists profiles_set_nooi_id_trg on public.profiles;
create trigger profiles_set_nooi_id_trg before insert on public.profiles
  for each row execute function public.profiles_set_nooi_id();

create unique index if not exists profiles_nooi_id_uniq on public.profiles(nooi_id) where nooi_id is not null;
alter table public.profiles alter column nooi_id set not null;
