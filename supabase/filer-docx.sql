-- Tillad Word-filer (.docx) i tabellen filer. Kør én gang i Supabase SQL Editor.
alter table public.filer drop constraint if exists filer_typ_check;
alter table public.filer add constraint filer_typ_check check (typ in ('pdf', 'pptx', 'docx'));
