alter table public.leads add column if not exists sector text, add column if not exists specific_pain text;
create index if not exists leads_sector_idx on public.leads(sector);
create index if not exists leads_specific_pain_idx on public.leads(specific_pain);
create or replace function public.ceo_populate_diagnostic_profile() returns trigger language plpgsql set search_path = '' as $$
begin
 if new.diagnostic_answers is not null then
 new.sector := new.diagnostic_answers->>'sector';
 new.specific_pain := new.diagnostic_answers->>'specific_pain';
 new.business_type := coalesce(new.diagnostic_answers->>'business_type',new.business_type);
 new.main_problem := coalesce(new.diagnostic_answers->>'main_problem',new.main_problem);
 end if;
 return new;
end;
$$;
drop trigger if exists ceo_populate_diagnostic_profile on public.leads;
create trigger ceo_populate_diagnostic_profile before insert or update of diagnostic_answers on public.leads for each row execute function public.ceo_populate_diagnostic_profile();
notify pgrst, 'reload schema';