-- Origo · Sletter man sin profil som ejer af en studiegruppe, går ejerskabet nu videre til det ældste medlem.
-- Gruppen slettes kun, hvis der ikke er andre medlemmer tilbage. Kør filen én gang i Supabase (SQL Editor).
-- Det, den slettende selv har delt (kort, filer, udfordringer, svar og fremgang), fjernes sammen med profilen, som før.
create or replace function public.slet_mig() returns void
  language plpgsql security definer set search_path = '' as $$
declare g record; ny uuid;
begin
  if auth.uid() is null then return; end if;
  for g in select id from public.grupper where ejer = auth.uid() loop
    select user_id into ny from public.gruppe_medlemmer
      where gruppe_id = g.id and user_id <> auth.uid() order by tilsluttet limit 1;
    if ny is not null then update public.grupper set ejer = ny where id = g.id; end if;
  end loop;
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.slet_mig() from public, anon;
grant execute on function public.slet_mig() to authenticated;
