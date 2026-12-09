-- Origo · studiegrupper (SQL Editor → New query → indsæt alt → Run)
-- Man opretter en gruppe og deler en kort kode. Kun medlemmer kan se gruppens indhold.
-- Der deles aldrig fejl, svar, noter eller filer, medmindre brugeren selv trykker «Del». Filer deles kun som tekst.
-- Højst 12 medlemmer pr. gruppe. Slettes en profil, slettes personens rækker også.

create table if not exists public.grupper (
  id uuid primary key default gen_random_uuid(),
  navn text not null check (char_length(navn) between 1 and 60),
  kode text not null unique,
  ejer uuid not null references auth.users on delete cascade,
  oprettet timestamptz not null default now()
);
create table if not exists public.gruppe_medlemmer (
  gruppe_id uuid not null references public.grupper on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  kaldenavn text not null check (char_length(kaldenavn) between 1 and 30),
  tilsluttet timestamptz not null default now(),
  primary key (gruppe_id, user_id)
);
create table if not exists public.gruppe_fremgang (
  gruppe_id uuid not null references public.grupper on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  streak int not null default 0 check (streak between 0 and 5000),
  xp int not null default 0 check (xp between 0 and 10000000),
  lektioner int not null default 0 check (lektioner between 0 and 1000),
  kort_sat int not null default 0 check (kort_sat between 0 and 100000),
  kapitler jsonb not null default '{}' check (pg_column_size(kapitler) < 4000),
  opdateret timestamptz not null default now(),
  primary key (gruppe_id, user_id)
);
create table if not exists public.gruppe_kort (
  id uuid primary key default gen_random_uuid(),
  gruppe_id uuid not null references public.grupper on delete cascade,
  forfatter uuid not null default auth.uid() references auth.users on delete cascade,
  type text not null check (type in ('kort', 'note')),
  q text not null check (char_length(q) between 1 and 500),
  a text not null check (char_length(a) between 1 and 4000),
  emne text not null default '' check (char_length(emne) <= 60),
  oprettet timestamptz not null default now()
);
create table if not exists public.gruppe_udfordringer (
  id uuid primary key default gen_random_uuid(),
  gruppe_id uuid not null references public.grupper on delete cascade,
  af uuid not null default auth.uid() references auth.users on delete cascade,
  titel text not null check (char_length(titel) between 1 and 80),
  spm jsonb not null check (jsonb_typeof(spm) = 'array' and jsonb_array_length(spm) between 1 and 15 and pg_column_size(spm) < 60000),
  oprettet timestamptz not null default now()
);
create table if not exists public.gruppe_svar (
  udfordring_id uuid not null references public.gruppe_udfordringer on delete cascade,
  gruppe_id uuid not null references public.grupper on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  point int not null check (point between 0 and 15),
  antal int not null check (antal between 1 and 15),
  oprettet timestamptz not null default now(),
  primary key (udfordring_id, user_id)
);
create table if not exists public.gruppe_filer (
  id uuid primary key default gen_random_uuid(),
  gruppe_id uuid not null references public.grupper on delete cascade,
  delt_af uuid not null default auth.uid() references auth.users on delete cascade,
  navn text not null check (char_length(navn) between 1 and 200),
  fil text not null check (char_length(fil) <= 300),
  antal int not null check (antal between 1 and 2000),
  data jsonb not null check (pg_column_size(data) < 3000000),
  oprettet timestamptz not null default now()
);

-- Hjælper: er den loggede bruger medlem? (security definer, så reglerne ikke går i ring)
create or replace function public.er_medlem(g uuid) returns boolean
  language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.gruppe_medlemmer where gruppe_id = g and user_id = auth.uid())
$$;
revoke all on function public.er_medlem(uuid) from public, anon;
grant execute on function public.er_medlem(uuid) to authenticated;

-- Loft pr. gruppe, så ingen kan fylde databasen
create or replace function public.begrens() returns trigger
  language plpgsql security definer set search_path = '' as $$
declare n int; maks int := tg_argv[0]::int;
begin
  execute format('select count(*) from public.%I where gruppe_id = $1', tg_table_name) into n using new.gruppe_id;
  if n >= maks then raise exception 'gruppe_loft'; end if;
  return new;
end $$;
drop trigger if exists begr_kort on public.gruppe_kort;
create trigger begr_kort before insert on public.gruppe_kort for each row execute function public.begrens(600);
drop trigger if exists begr_filer on public.gruppe_filer;
create trigger begr_filer before insert on public.gruppe_filer for each row execute function public.begrens(20);
drop trigger if exists begr_udf on public.gruppe_udfordringer;
create trigger begr_udf before insert on public.gruppe_udfordringer for each row execute function public.begrens(60);

-- Regler: kun medlemmer ser noget
alter table public.grupper enable row level security;
alter table public.gruppe_medlemmer enable row level security;
alter table public.gruppe_fremgang enable row level security;
alter table public.gruppe_kort enable row level security;
alter table public.gruppe_udfordringer enable row level security;
alter table public.gruppe_svar enable row level security;
alter table public.gruppe_filer enable row level security;

drop policy if exists g_se on public.grupper;
create policy g_se on public.grupper for select to authenticated using (public.er_medlem(id));
drop policy if exists g_omdoeb on public.grupper;
create policy g_omdoeb on public.grupper for update to authenticated using (ejer = auth.uid()) with check (ejer = auth.uid());

drop policy if exists m_se on public.gruppe_medlemmer;
create policy m_se on public.gruppe_medlemmer for select to authenticated using (public.er_medlem(gruppe_id));
drop policy if exists m_navn on public.gruppe_medlemmer;
create policy m_navn on public.gruppe_medlemmer for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists m_fjern on public.gruppe_medlemmer;
create policy m_fjern on public.gruppe_medlemmer for delete to authenticated
  using (exists (select 1 from public.grupper g where g.id = gruppe_id and g.ejer = auth.uid()));

drop policy if exists f_se on public.gruppe_fremgang;
create policy f_se on public.gruppe_fremgang for select to authenticated using (public.er_medlem(gruppe_id));
drop policy if exists f_ny on public.gruppe_fremgang;
create policy f_ny on public.gruppe_fremgang for insert to authenticated with check (user_id = auth.uid() and public.er_medlem(gruppe_id));
drop policy if exists f_ret on public.gruppe_fremgang;
create policy f_ret on public.gruppe_fremgang for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid() and public.er_medlem(gruppe_id));

drop policy if exists k_se on public.gruppe_kort;
create policy k_se on public.gruppe_kort for select to authenticated using (public.er_medlem(gruppe_id));
drop policy if exists k_ny on public.gruppe_kort;
create policy k_ny on public.gruppe_kort for insert to authenticated with check (forfatter = auth.uid() and public.er_medlem(gruppe_id));
drop policy if exists k_slet on public.gruppe_kort;
create policy k_slet on public.gruppe_kort for delete to authenticated
  using (forfatter = auth.uid() or exists (select 1 from public.grupper g where g.id = gruppe_id and g.ejer = auth.uid()));

drop policy if exists u_se on public.gruppe_udfordringer;
create policy u_se on public.gruppe_udfordringer for select to authenticated using (public.er_medlem(gruppe_id));
drop policy if exists u_ny on public.gruppe_udfordringer;
create policy u_ny on public.gruppe_udfordringer for insert to authenticated with check (af = auth.uid() and public.er_medlem(gruppe_id));
drop policy if exists u_slet on public.gruppe_udfordringer;
create policy u_slet on public.gruppe_udfordringer for delete to authenticated
  using (af = auth.uid() or exists (select 1 from public.grupper g where g.id = gruppe_id and g.ejer = auth.uid()));

drop policy if exists s_se on public.gruppe_svar;
create policy s_se on public.gruppe_svar for select to authenticated using (public.er_medlem(gruppe_id));
drop policy if exists s_ny on public.gruppe_svar;
create policy s_ny on public.gruppe_svar for insert to authenticated with check (user_id = auth.uid() and public.er_medlem(gruppe_id));

drop policy if exists d_se on public.gruppe_filer;
create policy d_se on public.gruppe_filer for select to authenticated using (public.er_medlem(gruppe_id));
drop policy if exists d_ny on public.gruppe_filer;
create policy d_ny on public.gruppe_filer for insert to authenticated with check (delt_af = auth.uid() and public.er_medlem(gruppe_id));
drop policy if exists d_slet on public.gruppe_filer;
create policy d_slet on public.gruppe_filer for delete to authenticated
  using (delt_af = auth.uid() or exists (select 1 from public.grupper g where g.id = gruppe_id and g.ejer = auth.uid()));

grant select, insert, update, delete on public.grupper, public.gruppe_medlemmer, public.gruppe_fremgang,
  public.gruppe_kort, public.gruppe_udfordringer, public.gruppe_svar, public.gruppe_filer to authenticated;
revoke all on public.grupper, public.gruppe_medlemmer, public.gruppe_fremgang,
  public.gruppe_kort, public.gruppe_udfordringer, public.gruppe_svar, public.gruppe_filer from anon;

-- Funktioner: opret, deltag, ny kode, forlad
create or replace function public.opret_gruppe(p_navn text, p_kaldenavn text) returns uuid
  language plpgsql security definer set search_path = '' as $$
declare k text; g uuid; i int; a text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
begin
  if auth.uid() is null then raise exception 'ai_login'; end if;
  if (select count(*) from public.grupper where ejer = auth.uid()) >= 5 then raise exception 'gruppe_for_mange'; end if;
  loop
    k := ''; for i in 1..6 loop k := k || substr(a, 1 + floor(random() * 32)::int, 1); end loop;
    exit when not exists (select 1 from public.grupper where kode = k);
  end loop;
  insert into public.grupper (navn, kode, ejer) values (left(trim(p_navn), 60), k, auth.uid()) returning id into g;
  insert into public.gruppe_medlemmer (gruppe_id, user_id, kaldenavn) values (g, auth.uid(), left(trim(p_kaldenavn), 30));
  return g;
end $$;

create or replace function public.join_gruppe(p_kode text, p_kaldenavn text) returns uuid
  language plpgsql security definer set search_path = '' as $$
declare g uuid;
begin
  if auth.uid() is null then raise exception 'ai_login'; end if;
  select id into g from public.grupper where kode = upper(trim(p_kode));
  if g is null then raise exception 'gruppe_ukendt'; end if;
  if exists (select 1 from public.gruppe_medlemmer where gruppe_id = g and user_id = auth.uid()) then return g; end if;
  if (select count(*) from public.gruppe_medlemmer where gruppe_id = g) >= 12 then raise exception 'gruppe_fuld'; end if;
  insert into public.gruppe_medlemmer (gruppe_id, user_id, kaldenavn) values (g, auth.uid(), left(trim(p_kaldenavn), 30));
  return g;
end $$;

create or replace function public.ny_kode(p_gruppe uuid) returns text
  language plpgsql security definer set search_path = '' as $$
declare k text; i int; a text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
begin
  if not exists (select 1 from public.grupper where id = p_gruppe and ejer = auth.uid()) then raise exception 'gruppe_ikke_ejer'; end if;
  loop
    k := ''; for i in 1..6 loop k := k || substr(a, 1 + floor(random() * 32)::int, 1); end loop;
    exit when not exists (select 1 from public.grupper where kode = k);
  end loop;
  update public.grupper set kode = k where id = p_gruppe;
  return k;
end $$;

-- Forlad gruppen: din fremgang og dine svar fjernes. Er du ejer, går ejerskabet til det ældste medlem; er du alene, slettes gruppen.
create or replace function public.forlad_gruppe(p_gruppe uuid) returns void
  language plpgsql security definer set search_path = '' as $$
declare ny uuid;
begin
  if not public.er_medlem(p_gruppe) then return; end if;
  delete from public.gruppe_fremgang where gruppe_id = p_gruppe and user_id = auth.uid();
  delete from public.gruppe_svar where gruppe_id = p_gruppe and user_id = auth.uid();
  delete from public.gruppe_medlemmer where gruppe_id = p_gruppe and user_id = auth.uid();
  select user_id into ny from public.gruppe_medlemmer where gruppe_id = p_gruppe order by tilsluttet limit 1;
  if ny is null then delete from public.grupper where id = p_gruppe;
  else update public.grupper set ejer = ny where id = p_gruppe and ejer = auth.uid(); end if;
end $$;

revoke all on function public.opret_gruppe(text, text), public.join_gruppe(text, text), public.ny_kode(uuid), public.forlad_gruppe(uuid) from public, anon;
grant execute on function public.opret_gruppe(text, text), public.join_gruppe(text, text), public.ny_kode(uuid), public.forlad_gruppe(uuid) to authenticated;
