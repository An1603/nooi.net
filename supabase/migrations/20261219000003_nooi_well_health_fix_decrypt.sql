-- Sửa giải mã: pgp_sym_decrypt trả về text trực tiếp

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
