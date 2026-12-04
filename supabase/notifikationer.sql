-- Origo · push-notifikationer til Kims telefon via ntfy (SQL Editor → New query → indsæt → Run)
-- Sender en besked, når nogen tilmelder sig betaen, opretter en profil, sender feedback eller svarer på spørgeskemaet.
-- Af hensyn til privatlivet sendes ingen navne eller e-mails, kun tal, uddannelse og feedbackens første linje.
-- Emnet (topic) er hemmeligt: erstat DIT-HEMMELIGE-EMNE med dit eget og læg det aldrig på GitHub.
-- Fejler ntfy, sker der intet: tilmeldingen gemmes altid.
create extension if not exists pg_net;

create or replace function public.origo_ping(titel text, besked text, tags text[] default '{}')
  returns void language plpgsql security definer set search_path = '' as $$
begin
  perform net.http_post(
    url := 'https://ntfy.sh/',
    body := jsonb_build_object('topic', 'DIT-HEMMELIGE-EMNE', 'title', titel, 'message', besked, 'tags', to_jsonb(tags),
      'click', 'https://supabase.com/dashboard/project/wplhjijhewolaylscuev/editor')
  );
exception when others then null;
end $$;
revoke all on function public.origo_ping(text, text, text[]) from public, anon, authenticated;

create or replace function public.origo_ping_trigger() returns trigger
  language plpgsql security definer set search_path = '' as $$
declare n bigint;
begin
  begin
    if tg_table_name = 'beta_tilmelding' then
      select count(*) into n from public.beta_tilmelding;
      perform public.origo_ping('Ny betatester 🎉', format('%s · %s. Nu %s tilmeldte i alt.', new.uddannelse, coalesce(nullif(new.skole, ''), 'ingen skole angivet'), n), array['tada']);
    elsif tg_table_name = 'beta_besked' then
      perform public.origo_ping('Ny feedback i Origo', left(new.tekst, 160) || case when char_length(new.tekst) > 160 then ' …' else '' end, array['speech_balloon']);
    elsif tg_table_name = 'beta_feedback' then
      select count(*) into n from public.beta_feedback;
      perform public.origo_ping('Nyt svar på spørgeskemaet', format('%s svar i alt.', n), array['clipboard']);
    elsif tg_table_name = 'users' then
      select count(*) into n from auth.users;
      perform public.origo_ping('Ny profil i Origo', format('Nu %s profiler i alt.', n), array['bust_in_silhouette']);
    end if;
  exception when others then null;
  end;
  return new;
end $$;

drop trigger if exists origo_ping on public.beta_tilmelding;
create trigger origo_ping after insert on public.beta_tilmelding for each row execute function public.origo_ping_trigger();
drop trigger if exists origo_ping on public.beta_besked;
create trigger origo_ping after insert on public.beta_besked for each row execute function public.origo_ping_trigger();
drop trigger if exists origo_ping on public.beta_feedback;
create trigger origo_ping after insert on public.beta_feedback for each row execute function public.origo_ping_trigger();
drop trigger if exists origo_ping on auth.users;
create trigger origo_ping after insert on auth.users for each row execute function public.origo_ping_trigger();

-- Testbesked, så du kan se, at det virker:
select public.origo_ping('Origo er koblet på ✅', 'Du får nu besked, når nogen tilmelder sig, opretter en profil eller sender feedback.', array['white_check_mark']);
