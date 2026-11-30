-- Øvebord · opsætning i Supabase (SQL Editor → New query → indsæt → Run)
create table if not exists public.fremgang (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null,
  updated_at timestamptz default now()
);
alter table public.fremgang enable row level security;
drop policy if exists "egen fremgang" on public.fremgang;
create policy "egen fremgang" on public.fremgang
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Lader en bruger slette sin egen profil (og dermed sin fremgang) fra siden.
create or replace function public.slet_mig() returns void
  language sql security definer set search_path = ''
  as $$ delete from auth.users where id = auth.uid(); $$;
revoke all on function public.slet_mig() from public, anon;
grant execute on function public.slet_mig() to authenticated;
