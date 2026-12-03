-- Origo · beskeder fra knappen "Giv feedback" i appen
-- SQL Editor → New query → indsæt → Run. Beskederne ser du under Table Editor → beta_besked.
create table if not exists public.beta_besked (
  id bigint generated always as identity primary key,
  type text check (char_length(type) <= 10),
  tekst text not null check (char_length(tekst) between 1 and 2000),
  side text check (char_length(side) <= 200),
  enhed text check (char_length(enhed) <= 160),
  email text check (char_length(email) <= 160),
  oprettet timestamptz not null default now()
);
alter table public.beta_besked enable row level security;
drop policy if exists "alle kan sende" on public.beta_besked;
create policy "alle kan sende" on public.beta_besked
  for insert to anon, authenticated with check (true);
grant insert on public.beta_besked to anon, authenticated;
