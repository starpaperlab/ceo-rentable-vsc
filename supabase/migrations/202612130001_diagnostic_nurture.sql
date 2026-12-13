begin;
alter table public.ceo_commercial_deliveries drop constraint ceo_commercial_deliveries_destination_check;
alter table public.ceo_commercial_deliveries add constraint ceo_commercial_deliveries_destination_check check(destination in ('crm','diagnostic_email','diagnostic_day_2','diagnostic_day_4','diagnostic_day_7','diagnostic_day_10'));
create or replace function public.ceo_schedule_diagnostic_nurture(p_from timestamptz) returns integer language plpgsql security invoker set search_path=pg_catalog,public as $$
declare n integer;begin
 insert into public.ceo_commercial_deliveries(event_id,destination,available_at)
 select e.event_id,'diagnostic_day_'||d.day,e.occurred_at+make_interval(days=>d.day)
 from public.ceo_commercial_events e join public.leads l on l.id=e.lead_id
 join public.ceo_commercial_deliveries j on j.event_id=e.event_id and j.destination='diagnostic_email' and j.status='delivered'
 cross join (values(2),(4),(7),(10)) d(day)
 where e.kind='diagnostic.completed' and not l.is_test and l.promotional_consent and l.created_at>=p_from
 and not exists(select 1 from public.leads newer where lower(newer.email)=lower(l.email) and newer.capture_id is not null and not newer.is_test and (newer.created_at,newer.id)>(l.created_at,l.id))
 and not exists(select 1 from public.ceo_commercial_events x join public.leads other on other.id=x.lead_id where lower(other.email)=lower(l.email) and not x.is_test and x.kind in ('trial.started','subscription.paid','registration.completed'))
 on conflict(event_id,destination) do nothing;
 get diagnostics n=row_count;return n;
end$$;
create or replace function public.ceo_nurture_eligible(p_id uuid,p_token uuid) returns boolean language sql security invoker set search_path=pg_catalog,public as $$
 select exists(select 1 from public.ceo_commercial_deliveries j join public.ceo_commercial_events e on e.event_id=j.event_id join public.leads l on l.id=e.lead_id
 where j.id=p_id and j.lease_token=p_token and j.status='leased' and j.lease_until>=now() and j.destination in ('diagnostic_day_2','diagnostic_day_4','diagnostic_day_7','diagnostic_day_10') and l.promotional_consent and not l.is_test
 and not exists(select 1 from public.leads newer where lower(newer.email)=lower(l.email) and newer.capture_id is not null and not newer.is_test and (newer.created_at,newer.id)>(l.created_at,l.id))
 and not exists(select 1 from public.ceo_commercial_events x join public.leads other on other.id=x.lead_id where lower(other.email)=lower(l.email) and not x.is_test and x.kind in ('trial.started','subscription.paid','registration.completed')));
$$;
revoke all on function public.ceo_schedule_diagnostic_nurture(timestamptz),public.ceo_nurture_eligible(uuid,uuid) from public,anon,authenticated;
grant execute on function public.ceo_schedule_diagnostic_nurture(timestamptz),public.ceo_nurture_eligible(uuid,uuid) to service_role;
notify pgrst,'reload schema';
commit;
