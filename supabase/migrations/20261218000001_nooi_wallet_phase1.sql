-- NOOI Wallet — Giai đoạn 1: sổ cái bút toán kép, điểm thưởng (POINT) + uy tín (TRUST)
-- Kèm chuỗi băm chống sửa, hàm đối chiếu toàn vẹn, RLS khoá chặt.
-- Quyết định kiến trúc: ~/hermes-notes/projects/NOOI-CORE/00-quyet-dinh-kien-truc-ho-so-va-vi.md
-- Không có XNOOI nạp tiền, không chuyển P2P, không blockchain trong giai đoạn 1.

create schema if not exists wallet;

-- ============ BẢNG ============

create table if not exists wallet.assets (
  code text primary key,
  name text not null,
  asset_class text not null check (asset_class in ('point','reputation','credit','crypto')),
  decimals smallint not null default 0 check (decimals between 0 and 18),
  transferable boolean not null default false,
  spendable boolean not null default true,
  expires boolean not null default false,
  default_ttl_months integer,
  enabled boolean not null default true,
  notes text,
  created_at timestamptz not null default now()
);

insert into wallet.assets (code, name, asset_class, transferable, spendable, expires, default_ttl_months, enabled, notes) values
  ('POINT', 'Điểm thưởng NOOI', 'point', false, true, true, 18, true, 'Không mua bằng tiền, không quy đổi ra tiền; tặng qua phiếu quà'),
  ('TRUST', 'Điểm uy tín NOOI', 'reputation', false, false, false, null, true, 'Không mua, không chuyển nhượng, không tiêu'),
  ('XNOOI', 'Xu dịch vụ NOOI (chưa bật)', 'credit', false, true, false, null, false, 'Chưa bật nạp — chờ luật sư rà soát')
on conflict (code) do nothing;

create table if not exists wallet.wallets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  status text not null default 'active' check (status in ('active','frozen','closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists wallet.accounts (
  id uuid primary key default gen_random_uuid(),
  wallet_id uuid references wallet.wallets(id) on delete restrict,
  asset_code text not null references wallet.assets(code),
  kind text not null check (kind in ('user','issuer','merchant','escrow','bonus_pool','fee','voucher_pool','expiry_burn')),
  owner_ref text,
  status text not null default 'active' check (status in ('active','closed')),
  created_at timestamptz not null default now(),
  constraint accounts_user_shape check (
    (kind = 'user' and wallet_id is not null and owner_ref is null)
    or (kind <> 'user' and wallet_id is null and owner_ref is not null)
    or (kind in ('issuer','bonus_pool','fee','voucher_pool','expiry_burn') and wallet_id is null)
  )
);
create unique index if not exists accounts_user_uniq on wallet.accounts(wallet_id, asset_code, kind) where kind = 'user';
create unique index if not exists accounts_system_uniq on wallet.accounts(asset_code, kind, coalesce(owner_ref, '')) where kind <> 'user';

create table if not exists wallet.transactions (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('earn','spend','grant_trust','revoke_trust','expire','issue_voucher','claim_voucher','topup_credit','spend_credit','hold','capture','release','refund','reverse','convert','migrate')),
  status text not null default 'posted' check (status in ('pending','posted','reversed')),
  idempotency_key text not null unique,
  request_hash text,
  initiated_by text not null,
  user_id uuid references auth.users(id) on delete set null,
  ref_type text,
  ref_id text,
  rule_code text,
  metadata jsonb not null default '{}'::jsonb,
  reverses_tx_id uuid references wallet.transactions(id),
  created_at timestamptz not null default now(),
  posted_at timestamptz not null default now()
);
create index if not exists transactions_user_idx on wallet.transactions(user_id, created_at desc);
create index if not exists transactions_rule_idx on wallet.transactions(user_id, rule_code) where rule_code is not null;

create table if not exists wallet.entries (
  id bigserial primary key,
  tx_id uuid not null references wallet.transactions(id),
  account_id uuid not null references wallet.accounts(id),
  asset_code text not null references wallet.assets(code),
  amount bigint not null check (amount <> 0 and amount between -1000000000000000 and 1000000000000000),
  created_at timestamptz not null default now(),
  prev_hash text not null default 'GENESIS',
  row_hash text not null default ''
);
create index if not exists entries_tx_idx on wallet.entries(tx_id);
create index if not exists entries_account_idx on wallet.entries(account_id);

create table if not exists wallet.holds (
  id uuid primary key default gen_random_uuid(),
  wallet_id uuid not null references wallet.wallets(id) on delete restrict,
  asset_code text not null references wallet.assets(code),
  amount bigint not null check (amount > 0),
  purpose text not null,
  ref_type text,
  ref_id text,
  status text not null default 'open' check (status in ('open','captured','released')),
  expires_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists holds_open_idx on wallet.holds(wallet_id, asset_code) where status = 'open';

create table if not exists wallet.earn_rules (
  code text primary key,
  name text not null,
  asset_code text not null references wallet.assets(code),
  amount bigint not null check (amount > 0),
  max_per_user bigint,
  cooldown_seconds integer not null default 0,
  active boolean not null default true,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists wallet.vouchers (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  issuer_user_id uuid not null references auth.users(id) on delete restrict,
  recipient_user_id uuid references auth.users(id) on delete restrict,
  asset_code text not null references wallet.assets(code),
  amount bigint not null check (amount > 0),
  status text not null default 'active' check (status in ('active','claimed','expired','revoked')),
  expires_at timestamptz not null,
  claimed_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists wallet.reputation_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  rule_code text not null,
  points bigint not null check (points <> 0),
  ref_type text,
  ref_id text,
  approved_by text,
  note text,
  created_at timestamptz not null default now()
);
create unique index if not exists reputation_events_uniq on wallet.reputation_events(user_id, rule_code, coalesce(ref_id, ''));

create table if not exists wallet.attestations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null,
  payload_hash text not null,
  chain text,
  anchor_tx text,
  status text not null default 'issued' check (status in ('issued','revoked')),
  issued_at timestamptz not null default now(),
  revoked_at timestamptz
);

create table if not exists wallet.chain_anchors (
  id uuid primary key default gen_random_uuid(),
  period_start timestamptz not null,
  period_end timestamptz not null,
  root_hash text not null,
  entry_count integer not null,
  chain text,
  anchor_tx text,
  anchored_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists wallet.audit_log (
  id bigserial primary key,
  actor text not null,
  action text not null,
  object_type text,
  object_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- ============ RLS + PHÂN QUYỀN ============
-- Khoá đọc/ghi trực tiếp: mọi đường đọc đi qua hàm SECURITY DEFINER; mọi đường ghi qua hàm ghi sổ.
do $$
declare t text;
begin
  foreach t in array array['assets','wallets','accounts','transactions','entries','holds','earn_rules','vouchers','reputation_events','attestations','chain_anchors','audit_log'] loop
    execute format('alter table wallet.%I enable row level security', t);
  end loop;
end $$;

revoke all on schema wallet from public;
grant usage on schema wallet to authenticated, service_role;

revoke all on all tables in schema wallet from anon, authenticated;
revoke all on all sequences in schema wallet from anon, authenticated;
grant select on all tables in schema wallet to service_role;

-- ============ HÀM PHỤ TRỢ ============

-- Chuỗi băm chống sửa: mỗi bút toán chứa băm bút toán trước + nội dung dòng
create or replace function wallet.entries_hash()
returns trigger language plpgsql security definer set search_path = wallet, public, extensions as $$
declare v_prev text;
begin
  if new.id is null then
    new.id := nextval('wallet.entries_id_seq');
  end if;
  perform pg_advisory_xact_lock(918273645);
  select e.row_hash into v_prev from wallet.entries e order by e.id desc limit 1;
  new.prev_hash := coalesce(v_prev, 'GENESIS');
  new.row_hash := encode(extensions.digest(convert_to(
    new.prev_hash || '|' || new.tx_id::text || '|' || new.account_id::text || '|' ||
    new.asset_code || '|' || new.amount::text || '|' || new.id::text, 'UTF8'), 'sha256'), 'hex');
  return new;
end $$;

create or replace function wallet.entries_guard()
returns trigger language plpgsql as $$
begin
  raise exception 'wallet.entries is append-only (không được sửa/xoá bút toán)';
end $$;

drop trigger if exists entries_hash_trg on wallet.entries;
create trigger entries_hash_trg before insert on wallet.entries
  for each row execute function wallet.entries_hash();

drop trigger if exists entries_no_update_trg on wallet.entries;
create trigger entries_no_update_trg before update or delete on wallet.entries
  for each row execute function wallet.entries_guard();

-- Cân đối bút toán + không cho số dư người dùng âm (kiểm ở cuối giao dịch)
create or replace function wallet.check_tx_balanced()
returns trigger language plpgsql security definer set search_path = wallet, public as $$
declare v_bad int;
begin
  select count(*) into v_bad from (
    select asset_code from wallet.entries where tx_id = new.tx_id group by asset_code having sum(amount) <> 0
  ) s;
  if v_bad > 0 then
    raise exception 'UNBALANCED_TX:%', new.tx_id;
  end if;

  select count(*) into v_bad from (
    select e.account_id from wallet.entries e
    join wallet.accounts a on a.id = e.account_id
    where a.kind = 'user'
      and e.account_id in (select distinct account_id from wallet.entries where tx_id = new.tx_id)
    group by e.account_id having sum(e.amount) < 0
  ) s;
  if v_bad > 0 then
    raise exception 'NEGATIVE_USER_BALANCE';
  end if;
  return null;
end $$;

drop trigger if exists entries_balanced_trg on wallet.entries;
create constraint trigger entries_balanced_trg after insert on wallet.entries
  deferrable initially deferred for each row execute function wallet.check_tx_balanced();

-- Bảo vệ giao dịch khỏi sửa/xoá
create or replace function wallet.transactions_guard()
returns trigger language plpgsql as $$
begin
  raise exception 'wallet.transactions is append-only';
end $$;
drop trigger if exists transactions_no_update_trg on wallet.transactions;
create trigger transactions_no_update_trg before update or delete on wallet.transactions
  for each row execute function wallet.transactions_guard();

-- ============ HÀM LÕI ============

create or replace function wallet._ensure_wallet(p_user uuid)
returns uuid language plpgsql security definer set search_path = wallet, public as $$
declare v_wallet uuid; v_asset text;
begin
  if p_user is null then raise exception 'USER_REQUIRED'; end if;
  insert into wallet.wallets(user_id) values (p_user) on conflict (user_id) do nothing;
  select id into v_wallet from wallet.wallets where user_id = p_user;
  for v_asset in select code from wallet.assets where asset_class in ('point','reputation') and enabled loop
    insert into wallet.accounts(wallet_id, asset_code, kind) values (v_wallet, v_asset, 'user') on conflict do nothing;
  end loop;
  return v_wallet;
end $$;

create or replace function wallet._acct(p_wallet uuid, p_asset text, p_kind text, p_owner text default null)
returns uuid language plpgsql security definer set search_path = wallet, public as $$
declare v_id uuid;
begin
  if p_kind = 'user' then
    select id into v_id from wallet.accounts where wallet_id = p_wallet and asset_code = p_asset and kind = 'user';
    if v_id is null then
      insert into wallet.accounts(wallet_id, asset_code, kind) values (p_wallet, p_asset, 'user') on conflict do nothing;
      select id into v_id from wallet.accounts where wallet_id = p_wallet and asset_code = p_asset and kind = 'user';
    end if;
    return v_id;
  end if;
  select id into v_id from wallet.accounts where asset_code = p_asset and kind = p_kind and coalesce(owner_ref, '') = coalesce(p_owner, '');
  if v_id is null then
    insert into wallet.accounts(asset_code, kind, owner_ref) values (p_asset, p_kind, p_owner) on conflict do nothing;
    select id into v_id from wallet.accounts where asset_code = p_asset and kind = p_kind and coalesce(owner_ref, '') = coalesce(p_owner, '');
  end if;
  return v_id;
end $$;

create or replace function wallet._balance(p_account uuid)
returns bigint language sql stable security definer set search_path = wallet, public as $$
  select coalesce(sum(amount), 0)::bigint from wallet.entries where account_id = p_account;
$$;

create or replace function wallet._available(p_wallet uuid, p_asset text, p_account uuid)
returns bigint language sql stable security definer set search_path = wallet, public as $$
  select wallet._balance(p_account) - coalesce((
    select sum(amount) from wallet.holds where wallet_id = p_wallet and asset_code = p_asset and status = 'open'
  ), 0);
$$;

-- Ghi một giao dịch cân đối; idempotent theo p_idem
create or replace function wallet._post_ledger(
  p_type text, p_idem text, p_initiated_by text, p_user uuid,
  p_ref_type text, p_ref_id text, p_rule_code text, p_meta jsonb, p_legs jsonb
) returns jsonb language plpgsql security definer set search_path = wallet, public as $$
declare v_tx_id uuid; v_leg jsonb; v_dup boolean := false;
begin
  select id into v_tx_id from wallet.transactions where idempotency_key = p_idem;
  if v_tx_id is not null then
    return jsonb_build_object('transaction_id', v_tx_id, 'deduplicated', true);
  end if;

  insert into wallet.transactions(type, status, idempotency_key, initiated_by, user_id, ref_type, ref_id, rule_code, metadata)
  values (p_type, 'posted', p_idem, p_initiated_by, p_user, p_ref_type, p_ref_id, p_rule_code, coalesce(p_meta, '{}'::jsonb))
  on conflict (idempotency_key) do nothing
  returning id into v_tx_id;

  if v_tx_id is null then
    select id into v_tx_id from wallet.transactions where idempotency_key = p_idem;
    return jsonb_build_object('transaction_id', v_tx_id, 'deduplicated', true);
  end if;

  for v_leg in select * from jsonb_array_elements(p_legs) loop
    insert into wallet.entries(tx_id, account_id, asset_code, amount)
    values (v_tx_id, (v_leg->>'account_id')::uuid, v_leg->>'asset', (v_leg->>'amount')::bigint);
  end loop;

  return jsonb_build_object('transaction_id', v_tx_id, 'deduplicated', v_dup);
end $$;

-- Cấp điểm thưởng HOẶC điểm uy tín (chỉ gọi từ phía dịch vụ/quản trị)
create or replace function wallet.admin_grant(
  p_user uuid, p_asset text, p_points bigint, p_rule_code text,
  p_ref_type text, p_ref_id text, p_idem text, p_actor text default 'service'
) returns jsonb language plpgsql security definer set search_path = wallet, public as $$
declare
  v_rule wallet.earn_rules; v_asset wallet.assets; v_wallet uuid; v_acc uuid; v_iss uuid;
  v_total bigint; v_avail bigint; v_res jsonb;
begin
  if p_user is null then raise exception 'USER_REQUIRED'; end if;
  if p_idem is null or length(p_idem) < 4 then raise exception 'IDEMPOTENCY_KEY_REQUIRED'; end if;
  if p_asset not in ('POINT', 'TRUST') then raise exception 'ASSET_NOT_ALLOWED'; end if;
  select * into v_asset from wallet.assets where code = p_asset;
  if not found or not v_asset.enabled then raise exception 'ASSET_DISABLED'; end if;
  if p_points = 0 then raise exception 'AMOUNT_ZERO'; end if;
  if p_asset = 'POINT' and p_points < 0 then raise exception 'POINT_NEGATIVE_NOT_ALLOWED'; end if;

  select * into v_rule from wallet.earn_rules where code = p_rule_code and asset_code = p_asset and active;
  if not found then raise exception 'RULE_NOT_FOUND:% / %', p_rule_code, p_asset; end if;

  if p_points > 0 then
    -- kiểm tra idempotency trước khi kiểm hạn mức để gọi lặp không bị chặn oan
    if exists (select 1 from wallet.transactions where idempotency_key = p_idem) then
      select id into v_wallet from wallet.wallets where user_id = p_user;
      if v_wallet is not null then
        select id into v_acc from wallet.accounts where wallet_id = v_wallet and asset_code = p_asset and kind = 'user';
        return jsonb_build_object('transaction_id', (select id from wallet.transactions where idempotency_key = p_idem),
                                  'deduplicated', true, 'balance_after', wallet._balance(v_acc));
      end if;
      return jsonb_build_object('transaction_id', (select id from wallet.transactions where idempotency_key = p_idem), 'deduplicated', true);
    end if;

    if v_rule.max_per_user is not null then
      select coalesce(sum(e.amount), 0) into v_total
      from wallet.transactions t
      join wallet.accounts a on a.wallet_id = (select id from wallet.wallets where user_id = p_user)
        and a.asset_code = p_asset and a.kind = 'user'
      join wallet.entries e on e.tx_id = t.id and e.account_id = a.id
      where t.user_id = p_user and t.rule_code = p_rule_code and t.type in ('earn','grant_trust');
      if v_total + p_points > v_rule.max_per_user then
        raise exception 'RULE_LIMIT_EXCEEDED:% > %', p_rule_code, v_rule.max_per_user;
      end if;
    end if;

    if v_rule.cooldown_seconds > 0 and exists (
      select 1 from wallet.transactions t
      where t.user_id = p_user and t.rule_code = p_rule_code and t.type in ('earn','grant_trust')
        and t.created_at > now() - make_interval(secs => v_rule.cooldown_seconds)
    ) then
      raise exception 'RULE_COOLDOWN:%', p_rule_code;
    end if;
  end if;

  v_wallet := wallet._ensure_wallet(p_user);
  v_acc := wallet._acct(v_wallet, p_asset, 'user', null);
  v_iss := wallet._acct(v_wallet, p_asset, 'issuer', null);

  if p_asset = 'POINT' then
    perform 1 from wallet.accounts where id = v_acc for update;
  end if;

  v_res := wallet._post_ledger(
    case when p_asset = 'TRUST' then 'grant_trust' else 'earn' end,
    p_idem, p_actor, p_user, p_ref_type, p_ref_id, p_rule_code,
    jsonb_build_object('note', v_rule.name),
    jsonb_build_array(
      jsonb_build_object('account_id', v_acc, 'asset', p_asset, 'amount', p_points),
      jsonb_build_object('account_id', v_iss, 'asset', p_asset, 'amount', -p_points)
    )
  );
  v_avail := wallet._balance(v_acc);
  return v_res || jsonb_build_object('balance_after', v_avail);
end $$;

-- Tiêu điểm thưởng (người dùng) — chỉ POINT, không cho âm
create or replace function wallet._spend_points(
  p_user uuid, p_points bigint, p_merchant text, p_ref_type text, p_ref_id text, p_idem text, p_actor text
) returns jsonb language plpgsql security definer set search_path = wallet, public as $$
declare v_wallet uuid; v_acc uuid; v_mer uuid; v_avail bigint; v_res jsonb; v_asset wallet.assets;
begin
  if p_points is null or p_points <= 0 then raise exception 'AMOUNT_INVALID'; end if;
  if p_idem is null or length(p_idem) < 4 then raise exception 'IDEMPOTENCY_KEY_REQUIRED'; end if;
  select * into v_asset from wallet.assets where code = 'POINT';
  if not v_asset.enabled then raise exception 'ASSET_DISABLED'; end if;

  if exists (select 1 from wallet.transactions where idempotency_key = p_idem) then
    return jsonb_build_object('transaction_id', (select id from wallet.transactions where idempotency_key = p_idem), 'deduplicated', true);
  end if;

  v_wallet := wallet._ensure_wallet(p_user);
  v_acc := wallet._acct(v_wallet, 'POINT', 'user', null);
  perform 1 from wallet.accounts where id = v_acc for update;
  v_avail := wallet._available(v_wallet, 'POINT', v_acc);
  if v_avail < p_points then raise exception 'INSUFFICIENT_FUNDS:% < %', v_avail, p_points; end if;

  v_mer := wallet._acct(v_wallet, 'POINT', 'merchant', coalesce(p_merchant, 'nooi'));
  v_res := wallet._post_ledger('spend', p_idem, p_actor, p_user, p_ref_type, p_ref_id, null,
    jsonb_build_object('merchant', coalesce(p_merchant, 'nooi')),
    jsonb_build_array(
      jsonb_build_object('account_id', v_acc, 'asset', 'POINT', 'amount', -p_points),
      jsonb_build_object('account_id', v_mer, 'asset', 'POINT', 'amount', p_points)
    )
  );
  return v_res || jsonb_build_object('balance_after', wallet._balance(v_acc));
end $$;

create or replace function wallet.spend_points(
  p_points bigint, p_merchant text, p_ref_type text, p_ref_id text, p_idem text
) returns jsonb language plpgsql security definer set search_path = wallet, public as $$
begin
  if auth.uid() is null then raise exception 'UNAUTHENTICATED'; end if;
  return wallet._spend_points(auth.uid(), p_points, p_merchant, p_ref_type, p_ref_id, p_idem, 'user');
end $$;

-- Đọc ví của chính người dùng (auth.uid())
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

-- Kiểm tra toàn vẹn sổ cái (dùng cho cron đối chiếu + kiểm thử)
create or replace function wallet.integrity_check()
returns jsonb language plpgsql security definer set search_path = wallet, public, extensions as $$
declare
  r record; v_prev text := 'GENESIS'; v_expected text; v_broken integer := 0;
  v_unbalanced integer; v_negative integer;
begin
  for r in select id, tx_id, account_id, asset_code, amount, prev_hash, row_hash from wallet.entries order by id loop
    if r.prev_hash <> v_prev then v_broken := v_broken + 1; end if;
    v_expected := encode(extensions.digest(convert_to(
      r.prev_hash || '|' || r.tx_id::text || '|' || r.account_id::text || '|' ||
      r.asset_code || '|' || r.amount::text || '|' || r.id::text, 'UTF8'), 'sha256'), 'hex');
    if r.row_hash <> v_expected then v_broken := v_broken + 1; end if;
    v_prev := r.row_hash;
  end loop;

  select count(*) into v_unbalanced from (
    select tx_id, asset_code from wallet.entries group by tx_id, asset_code having sum(amount) <> 0
  ) s;

  select count(*) into v_negative from (
    select e.account_id from wallet.entries e join wallet.accounts a on a.id = e.account_id
    where a.kind = 'user' group by e.account_id having sum(e.amount) < 0
  ) s;

  return jsonb_build_object(
    'ok', (v_broken = 0 and v_unbalanced = 0 and v_negative = 0),
    'broken_hash_rows', v_broken,
    'unbalanced_transactions', v_unbalanced,
    'negative_user_accounts', v_negative,
    'entry_count', (select count(*) from wallet.entries),
    'checked_at', now()
  );
end $$;

-- Băm gốc các bút toán trong kỳ (chuẩn bị neo chuỗi ở giai đoạn 2)
create or replace function wallet.period_root(p_from timestamptz, p_to timestamptz)
returns jsonb language sql stable security definer set search_path = wallet, public, extensions as $$
  select jsonb_build_object(
    'from', p_from, 'to', p_to,
    'entry_count', count(*),
    'root_hash', coalesce(encode(extensions.digest(convert_to(
      coalesce(string_agg(row_hash, '|' order by id), ''), 'UTF8'), 'sha256'), 'hex'), '')
  ) from wallet.entries where created_at >= p_from and created_at < p_to;
$$;

-- ============ QUY TẮC THƯỞNG BAN ĐẦU ============
insert into wallet.earn_rules (code, name, asset_code, amount, max_per_user, cooldown_seconds, active, notes) values
  ('JOURNAL_ENTRY', 'Viết nhật ký', 'POINT', 10, 100000, 0, true, 'Tương đương hệ N cũ: 1 nhật ký = 10 điểm'),
  ('PROFILE_COMPLETE', 'Hoàn tất hồ sơ', 'POINT', 100, 100, 0, true, 'Một lần cho mỗi người'),
  ('WELL_PROGRAM_90D_DONE', 'Hoàn thành chương trình Well 90 ngày', 'POINT', 200, 400, 0, true, 'Chỉ ghi khi người dùng đồng thuận chia sẻ sự kiện'),
  ('GUIDER_SESSION_DONE', 'Hoàn thành một ca Guider', 'POINT', 30, 3000, 0, true, 'Đối tác Well gọi'),
  ('REFERRAL_SIGNUP', 'Giới thiệu thành viên mới', 'POINT', 100, 2000, 0, true, 'Khi người được giới thiệu hoàn tất hồ sơ'),
  ('LEGACY_N_MIGRATION', 'Chuyển điểm N từ hệ cũ', 'POINT', 10, 1000000, 0, true, 'Chỉ dùng một lần khi chuyển đổi'),
  ('EXPERT_VERIFIED', 'Chuyên gia được xác minh', 'TRUST', 50, 50, 0, true, 'Hội đồng chuyên môn xác minh'),
  ('GUIDER_VERIFIED', 'Guider được xác minh', 'TRUST', 80, 80, 0, true, 'Vetting đầu vào'),
  ('GUIDER_SESSION_TRUST', 'Tín nhiệm sau ca Guider', 'TRUST', 15, 3000, 0, true, 'Ca được khách xác nhận'),
  ('PROFILE_TRUST', 'Hồ sơ đầy đủ', 'TRUST', 10, 10, 0, true, 'Một lần')
on conflict (code) do nothing;

-- ============ QUYỀN THỰC THI HÀM ============
revoke execute on all functions in schema wallet from public;
grant execute on function wallet.get_summary(integer) to authenticated, service_role;
grant execute on function wallet.spend_points(bigint, text, text, text, text) to authenticated, service_role;
grant execute on function wallet.admin_grant(uuid, text, bigint, text, text, text, text, text) to service_role;
grant execute on function wallet.integrity_check() to service_role;
grant execute on function wallet.period_root(timestamptz, timestamptz) to service_role;
grant execute on function wallet._ensure_wallet(uuid) to service_role;

-- ============ CHUYỂN ĐIỂM N CŨ (1 nhật ký = 10 điểm) ============
do $$
declare r record; v_points bigint; v_count bigint;
begin
  for r in select user_id from public.profiles loop
    perform wallet._ensure_wallet(r.user_id);
    select count(*) * 10 into v_points from public.documents where user_id = r.user_id and file_type = 'journal';
    if v_points > 0 then
      perform wallet.admin_grant(
        r.user_id, 'POINT', v_points, 'LEGACY_N_MIGRATION',
        'migration', 'legacy-n', 'migration:legacy-n:' || r.user_id::text, 'system:migration'
      );
    end if;
  end loop;
end $$;
