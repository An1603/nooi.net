-- NOOI Wallet — giai đoạn 1: cầu nối hàm public.* cho PostgREST RPC
-- PostgREST chỉ phơi schema public theo mặc định; các hàm lõi nằm ở schema wallet.

create or replace function public.wallet_get_summary(p_limit integer default 20)
returns jsonb language sql security definer set search_path = wallet, public as $$
  select wallet.get_summary(p_limit);
$$;

create or replace function public.wallet_spend_points(
  p_points bigint, p_merchant text, p_ref_type text, p_ref_id text, p_idem text
) returns jsonb language sql security definer set search_path = wallet, public as $$
  select wallet.spend_points(p_points, p_merchant, p_ref_type, p_ref_id, p_idem);
$$;

create or replace function public.wallet_admin_grant(
  p_user uuid, p_asset text, p_points bigint, p_rule_code text,
  p_ref_type text, p_ref_id text, p_idem text, p_actor text
) returns jsonb language sql security definer set search_path = wallet, public as $$
  select wallet.admin_grant(p_user, p_asset, p_points, p_rule_code, p_ref_type, p_ref_id, p_idem, p_actor);
$$;

create or replace function public.wallet_integrity_check()
returns jsonb language sql security definer set search_path = wallet, public as $$
  select wallet.integrity_check();
$$;

create or replace function public.wallet_period_root(p_from timestamptz, p_to timestamptz)
returns jsonb language sql security definer set search_path = wallet, public as $$
  select wallet.period_root(p_from, p_to);
$$;

revoke execute on function public.wallet_get_summary(integer) from public, anon;
revoke execute on function public.wallet_spend_points(bigint, text, text, text, text) from public, anon;
revoke execute on function public.wallet_admin_grant(uuid, text, bigint, text, text, text, text, text) from public, anon, authenticated;
revoke execute on function public.wallet_integrity_check() from public, anon, authenticated;
revoke execute on function public.wallet_period_root(timestamptz, timestamptz) from public, anon, authenticated;

grant execute on function public.wallet_get_summary(integer) to authenticated, service_role;
grant execute on function public.wallet_spend_points(bigint, text, text, text, text) to authenticated, service_role;
grant execute on function public.wallet_admin_grant(uuid, text, bigint, text, text, text, text, text) to service_role;
grant execute on function public.wallet_integrity_check() to service_role;
grant execute on function public.wallet_period_root(timestamptz, timestamptz) to service_role;

notify pgrst, 'reload schema';
