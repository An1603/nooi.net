-- Bổ sung point_lifetime (tổng điểm thưởng đã tích lũy) vào wallet.get_summary cho Dashboard

create or replace function wallet.get_summary(p_limit integer default 20)
returns jsonb language plpgsql security definer set search_path = wallet, public as $$
declare v_uid uuid := auth.uid(); v_wallet uuid; v_balances jsonb; v_txs jsonb;
begin
  if v_uid is null then raise exception 'UNAUTHENTICATED'; end if;
  select id into v_wallet from wallet.wallets where user_id = v_uid;
  if v_wallet is null then
    return jsonb_build_object('wallet_id', null, 'balances', '[]'::jsonb, 'transactions', '[]'::jsonb,
      'level', (select level from public.profiles where user_id = v_uid), 'point_lifetime', 0, 'generated_at', now());
  end if;

  select coalesce(jsonb_agg(jsonb_build_object(
      'asset', a.code, 'name', a.name, 'class', a.asset_class,
      'total', coalesce(b.total, 0), 'held', coalesce(h.held, 0),
      'available', coalesce(b.total, 0) - coalesce(h.held, 0),
      'spendable', a.spendable, 'transferable', a.transferable, 'expires', a.expires
    ) order by case a.code when 'POINT' then 1 when 'TRUST' then 2 else 9 end), '[]'::jsonb)
  into v_balances
  from wallet.accounts acc
  join wallet.assets a on a.code = acc.asset_code
  left join lateral (select sum(e.amount) total from wallet.entries e where e.account_id = acc.id) b on true
  left join lateral (select sum(ho.amount) held from wallet.holds ho where ho.wallet_id = v_wallet and ho.asset_code = acc.asset_code and ho.status = 'open') h on true
  where acc.wallet_id = v_wallet and acc.kind = 'user' and a.enabled;

  select coalesce(jsonb_agg(x order by created_at desc), '[]'::jsonb) into v_txs from (
    select t.created_at,
      jsonb_build_object(
        'id', t.id, 'type', t.type, 'status', t.status, 'created_at', t.created_at,
        'rule_code', t.rule_code, 'ref_type', t.ref_type, 'ref_id', t.ref_id,
        'type_label', case t.type when 'earn' then 'Cộng điểm thưởng' when 'grant_trust' then 'Ghi nhận uy tín' when 'spend' then 'Tiêu điểm' when 'grant' then 'Cộng điểm' when 'migrate' then 'Chuyển từ hệ cũ' else t.type end,
        'asset', (select e2.asset_code from wallet.entries e2 join wallet.accounts a3 on a3.id = e2.account_id where e2.tx_id = t.id and a3.wallet_id = v_wallet and a3.kind = 'user' limit 1),
        'amount', (select coalesce(sum(e.amount), 0) from wallet.entries e join wallet.accounts a2 on a2.id = e.account_id where e.tx_id = t.id and a2.wallet_id = v_wallet and a2.kind = 'user')
      ) as x
    from wallet.transactions t
    where t.user_id = v_uid
    order by t.created_at desc
    limit greatest(1, least(coalesce(p_limit, 20), 100))
  ) s;

  return jsonb_build_object(
    'wallet_id', v_wallet,
    'balances', v_balances,
    'transactions', v_txs,
    'level', (select level from public.profiles where user_id = v_uid),
    'point_lifetime', (
      select coalesce(sum(e.amount), 0)::bigint from wallet.entries e
      join wallet.accounts a on a.id = e.account_id
      where a.wallet_id = v_wallet and a.kind = 'user' and e.asset_code = 'POINT' and e.amount > 0
    ),
    'generated_at', now()
  );
end $$;
