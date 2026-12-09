// Origo · opsætning af profiler (valgfrit login).
// Indsæt Project URL og anon public key fra Supabase (Settings → API). Brug ALDRIG service_role-nøglen her.
// Står felterne tomme, virker siden uden login, og fremgangen gemmes kun i browseren.
window.OVB_CONFIG = {
  supabaseUrl: 'https://wplhjijhewolaylscuev.supabase.co',
  supabaseKey: 'sb_publishable_mB70zSF1ExX0iFMcq15CgQ_zoFXOAzG',
  kpMateriale: true, // false = slår holdets forelæsningsmateriale (data/privat.bin) helt fra: ingen holdkode-boks, intet hentes. Brug false i salgsversionen.
  kontaktMail: '' // e-mailadresse til henvendelser om rettigheder; står den tom, bruges feedback-siden
};
