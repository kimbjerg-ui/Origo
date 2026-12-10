# Origo

Anatomi og fysiologi for sundhedsstuderende: lektioner, 3D-modeller, repetition og eksamenstræning.

- `index.html` er forsiden (installér og betatilmelding), `app.html` er selve appen.
- Appen kan installeres (manifest.webmanifest, sw.js, ikoner/).
- Betatilmelding kræver tabellen fra `supabase/beta.sql`.

- Siden er statisk og kører på GitHub Pages.
- Login er valgfrit (Supabase). Opsætning: `supabase/opsaetning.sql` og `config.js`.
- Holdets forelæsningsmateriale ligger krypteret i `data/privat.bin` og låses op med holdkoden.

Plancher: Gray's Anatomy (1918), offentligt domæne. Figurer: OpenStax Anatomy and Physiology 2e (CC BY-NC-SA 4.0). 3D: Open3DModel og Z-Anatomy (CC BY-SA 4.0), BodyParts3D (CC BY 4.0). Open3DModel er bygget på BodyParts3D og Z-Anatomy.
Ryggens 3D-model (`3d/ryg.glb`) bygges med `tools/ryg.mjs` af Open3DModels thorax/abdomen-, plexus brachialis- og skeletfiler plus syv halsmuskler fra Z-Anatomy.
