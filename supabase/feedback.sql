-- Origo · svar fra spørgeskemaet efter betaen (feedback.html)
-- SQL Editor → New query → indsæt → Run. Svarene ser du under Table Editor → beta_feedback.
create table if not exists public.beta_feedback (
  id bigint generated always as identity primary key,
  uddannelse text check (char_length(uddannelse) <= 40),
  dage text check (char_length(dage) <= 10),
  brugte text[],
  bedste text check (char_length(bedste) <= 1000),
  mangler text check (char_length(mangler) <= 1000),
  savn text check (char_length(savn) <= 10),
  upload text check (char_length(upload) <= 10),
  fag text check (char_length(fag) <= 500),
  pris text check (char_length(pris) <= 10),
  email text check (char_length(email) <= 160),
  oprettet timestamptz not null default now()
);
alter table public.beta_feedback enable row level security;
drop policy if exists "alle kan svare" on public.beta_feedback;
create policy "alle kan svare" on public.beta_feedback
  for insert to anon, authenticated with check (true);
grant insert on public.beta_feedback to anon, authenticated;
