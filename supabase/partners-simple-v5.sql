-- Additive migration. Run once in the existing project; safe to rerun.
begin;
alter table public.partner_leads add column if not exists partner_label text
  check (partner_label is null or char_length(partner_label) between 2 and 120);

create or replace function public.declare_partner_lead(p_partner_id uuid,p_id uuid,p_label text)
returns text language plpgsql security invoker set search_path=public as $$
declare v_partner uuid; v_reference text;
begin
  if p_label is null or char_length(trim(p_label)) not between 2 and 120 then return null; end if;
  select user_id into v_partner from public.partner_profiles
    where user_id=p_partner_id and status='active' for update;
  if v_partner is null then return null; end if;
  select reference into v_reference from public.partner_leads
    where id=p_id and partner_id=v_partner and partner_label=trim(p_label);
  if v_reference is not null then return v_reference; end if;
  if (select count(*) from public.partner_leads where partner_id=v_partner
      and created_at>now()-interval '10 minutes')>=30 then return null; end if;
  insert into public.partner_leads(id,partner_id,partner_label)
    values(p_id,v_partner,trim(p_label)) on conflict(id) do nothing returning reference into v_reference;
  return v_reference;
end;
$$;
revoke all on function public.declare_partner_lead(uuid,uuid,text) from public,anon,authenticated;
grant execute on function public.declare_partner_lead(uuid,uuid,text) to service_role;
notify pgrst, 'reload schema';
commit;
