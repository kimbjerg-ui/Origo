-- Origo · betatilmelding fra forsiden (SQL Editor → New query → indsæt → Run)
-- Alle kan tilmelde sig, men ingen kan læse listen via siden. Du ser den selv under Table Editor.
create table if not exists public.beta_tilmelding (
  id bigint generated always as identity primary key,
  navn text check (char_length(navn) <= 80),
  email text not null check (char_length(email) between 5 and 160),
  uddannelse text not null check (char_length(uddannelse) <= 40),
  skole text check (char_length(skole) <= 120),
  oprettet timestamptz not null default now()
);
alter table public.beta_tilmelding enable row level security;
drop policy if exists "alle kan tilmelde sig" on public.beta_tilmelding;
create policy "alle kan tilmelde sig" on public.beta_tilmelding
  for insert to anon, authenticated with check (true);
grant insert on public.beta_tilmelding to anon, authenticated;
