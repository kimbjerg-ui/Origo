-- Origo · egne filer på profilen (SQL Editor → New query → indsæt → Run)
-- Kun teksten fra slides gemmes (titler, punkter, tabeller, underviserens noter), aldrig billeder.
-- Hver bruger ser kun sine egne filer og har højst 25 MB. Slettes profilen, slettes filerne med.
create table if not exists public.filer (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  id text not null check (char_length(id) <= 40),
  navn text not null check (char_length(navn) <= 200),
  fil text not null check (char_length(fil) <= 300),
  typ text not null check (typ in ('pdf', 'pptx')),
  antal int not null check (antal between 1 and 2000),
  data jsonb not null,
  bytes int not null default 0,
  oprettet timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);
alter table public.filer enable row level security;
drop policy if exists "egne filer" on public.filer;
create policy "egne filer" on public.filer
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update, delete on public.filer to authenticated;

-- Loftet: 25 MB pr. bruger, talt i den gemte tekst.
create or replace function public.filer_kvote() returns trigger
  language plpgsql security definer set search_path = ''
  as $$
declare brugt bigint;
begin
  new.bytes := octet_length(new.data::text);
  new.updated_at := now();
  select coalesce(sum(bytes), 0) into brugt from public.filer where user_id = new.user_id and id <> new.id;
  if brugt + new.bytes > 25 * 1024 * 1024 then
    raise exception 'origo_kvote' using hint = 'Pladsen på profilen er brugt (25 MB).';
  end if;
  return new;
end $$;
drop trigger if exists filer_kvote on public.filer;
create trigger filer_kvote before insert or update on public.filer
  for each row execute function public.filer_kvote();
