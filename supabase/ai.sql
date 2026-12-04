-- Origo · AI-kort: loft pr. bruger (SQL Editor → New query → indsæt → Run)
-- Tæller, hvor mange forelæsninger hver bruger har lavet AI-kort ud fra i indeværende måned.
-- Serverfunktionen lav-kort kalder ai_tael() som brugeren selv; over loftet afvises kaldet, før AI'en bruges.
create table if not exists public.ai_brug (
  user_id uuid not null references auth.users on delete cascade,
  maaned text not null,
  antal int not null default 0,
  primary key (user_id, maaned)
);
alter table public.ai_brug enable row level security;
drop policy if exists "se eget forbrug" on public.ai_brug;
create policy "se eget forbrug" on public.ai_brug for select to authenticated using (auth.uid() = user_id);
grant select on public.ai_brug to authenticated;

create or replace function public.ai_tael(loft int default 10) returns int
  language plpgsql security definer set search_path = '' as $$
declare m text := to_char(now() at time zone 'Europe/Copenhagen', 'YYYY-MM'); n int;
begin
  if auth.uid() is null then raise exception 'ai_login'; end if;
  insert into public.ai_brug (user_id, maaned, antal) values (auth.uid(), m, 1)
    on conflict (user_id, maaned) do update set antal = public.ai_brug.antal + 1
    returning antal into n;
  if n > least(loft, 10) then
    update public.ai_brug set antal = antal - 1 where user_id = auth.uid() and maaned = m;
    raise exception 'ai_loft';
  end if;
  return least(loft, 10) - n;
end $$;
revoke all on function public.ai_tael(int) from public, anon;
grant execute on function public.ai_tael(int) to authenticated;

-- Hvis AI'en fejler, gives forsøget tilbage, så det ikke tæller.
create or replace function public.ai_tilbage() returns void
  language plpgsql security definer set search_path = '' as $$
begin
  update public.ai_brug set antal = greatest(antal - 1, 0)
    where user_id = auth.uid() and maaned = to_char(now() at time zone 'Europe/Copenhagen', 'YYYY-MM');
end $$;
revoke all on function public.ai_tilbage() from public, anon;
grant execute on function public.ai_tilbage() to authenticated;
