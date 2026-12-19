-- Hợp nhất hồ sơ công khai: Năng lực theo cờ is_public + Tiền định theo destiny_privacy
-- Trang /u/[slug] là một nguồn công khai duy nhất; không trả liên hệ, NOOI ID, ví, sức khỏe.

alter table public.capability_educations add column if not exists is_public boolean not null default false;
alter table public.capability_experiences add column if not exists is_public boolean not null default false;
alter table public.capability_credentials add column if not exists is_public boolean not null default false;
alter table public.capability_relations add column if not exists is_public boolean not null default false;

drop function if exists public.get_public_profile(text);

create function public.get_public_profile(slug text)
returns table (
  user_id uuid,
  full_name text,
  public_slug text,
  public_bio text,
  public_headline text,
  public_avatar_url text,
  public_website text,
  public_social_links jsonb,
  public_skills text[],
  public_is_visible boolean,
  ref_code text,
  created_at timestamptz,
  capability jsonb,
  destiny jsonb
)
language sql
stable
security definer
set search_path to ''
as $$
  select
    p.user_id,
    p.full_name,
    p.public_slug,
    coalesce(p.public_bio, '')::text,
    coalesce(p.public_headline, '')::text,
    coalesce(p.public_avatar_url, '')::text,
    coalesce(p.public_website, '')::text,
    coalesce(p.public_social_links, '{}'::jsonb),
    coalesce(p.public_skills, '{}'),
    p.public_is_visible,
    p.ref_code,
    p.created_at,
    case when cp.user_id is not null then jsonb_build_object(
      'headline', cp.headline,
      'summary', cp.summary,
      'primary_field', cp.primary_field,
      'years_experience', cp.years_experience,
      'languages', to_jsonb(cp.languages),
      'status', cp.status,
      'verified_at', cp.verified_at,
      'educations', coalesce((
        select jsonb_agg(jsonb_build_object(
          'id', e.id, 'school', e.school, 'degree', e.degree, 'field_of_study', e.field_of_study,
          'start_year', e.start_year, 'end_year', e.end_year, 'description', e.description, 'is_verified', e.is_verified
        ) order by e.end_year desc nulls last, e.created_at desc)
        from public.capability_educations e where e.user_id = p.user_id and e.is_public
      ), '[]'::jsonb),
      'experiences', coalesce((
        select jsonb_agg(jsonb_build_object(
          'id', x.id, 'organization', x.organization, 'role', x.role, 'start_year', x.start_year,
          'end_year', x.end_year, 'is_current', x.is_current, 'description', x.description, 'is_verified', x.is_verified
        ) order by x.is_current desc, x.start_year desc nulls last, x.created_at desc)
        from public.capability_experiences x where x.user_id = p.user_id and x.is_public
      ), '[]'::jsonb),
      'credentials', coalesce((
        select jsonb_agg(jsonb_build_object(
          'id', c.id, 'title', c.title, 'issuer', c.issuer, 'issued_year', c.issued_year,
          'credential_ref', c.credential_ref, 'credential_url', c.credential_url, 'is_verified', c.is_verified
        ) order by c.issued_year desc nulls last, c.created_at desc)
        from public.capability_credentials c where c.user_id = p.user_id and c.is_public
      ), '[]'::jsonb),
      'relations', coalesce((
        select jsonb_agg(jsonb_build_object(
          'id', r.id, 'related_name', r.related_name, 'relationship', r.relationship, 'note', r.note, 'is_verified', r.is_verified
        ) order by r.created_at desc)
        from public.capability_relations r where r.user_id = p.user_id and r.is_public
      ), '[]'::jsonb)
    ) else null end as capability,
    jsonb_build_object(
      'than_so', jsonb_build_object(
        'enabled', coalesce((p.destiny_privacy->>'than_so')::boolean, false) and p.numerology_report is not null,
        'life_path', case when coalesce((p.destiny_privacy->>'than_so')::boolean, false) and p.numerology_report is not null
          then p.numerology_report->'lifePath'->>'value' end,
        'life_path_name', case when coalesce((p.destiny_privacy->>'than_so')::boolean, false) and p.numerology_report is not null
          then p.numerology_report->'lifePath'->>'name' end
      ),
      'tu_vi', jsonb_build_object(
        'enabled', coalesce((p.destiny_privacy->>'tu_vi')::boolean, false) and p.tuvi_report is not null,
        'ban_menh', case when coalesce((p.destiny_privacy->>'tu_vi')::boolean, false) and p.tuvi_report is not null
          then p.tuvi_report->'banMenh'->>'napAm' end,
        'hanh', case when coalesce((p.destiny_privacy->>'tu_vi')::boolean, false) and p.tuvi_report is not null
          then p.tuvi_report->'banMenh'->>'hanhName' end,
        'than_chu', case when coalesce((p.destiny_privacy->>'tu_vi')::boolean, false) and p.tuvi_report is not null
          then p.tuvi_report->'thanChu'->>'name' end
      ),
      'chiem_tinh', jsonb_build_object(
        'enabled', coalesce((p.destiny_privacy->>'chiem_tinh')::boolean, false) and p.chiem_tinh_report is not null,
        'sun', case when coalesce((p.destiny_privacy->>'chiem_tinh')::boolean, false) and p.chiem_tinh_report is not null
          then p.chiem_tinh_report->>'sunSign' end,
        'moon', case when coalesce((p.destiny_privacy->>'chiem_tinh')::boolean, false) and p.chiem_tinh_report is not null
          then p.chiem_tinh_report->>'moonSign' end,
        'rising', case when coalesce((p.destiny_privacy->>'chiem_tinh')::boolean, false) and p.chiem_tinh_report is not null
          then p.chiem_tinh_report->>'risingSign' end
      )
    ) as destiny
  from public.profiles p
  left join public.capability_profiles cp on cp.user_id = p.user_id
  where p.public_slug = lower(trim(slug))
    and p.public_is_visible = true
  limit 1;
$$;

grant execute on function public.get_public_profile(text) to anon, authenticated, service_role;
notify pgrst, 'reload schema';
