// Origo · lav-kort: laver kortforslag ud fra teksten i en forelæsning.
// Kaldes fra appen af en logget-ind bruger. Tæller brugen (højst 10 forelæsninger om måneden pr. bruger),
// sender teksten til Claude Haiku og returnerer forslag, som brugeren selv gennemser, før noget gemmes.
// Kræver hemmeligheden ANTHROPIC_API_KEY (Edge Functions → Secrets). Nøglen forlader aldrig serveren.
import { createClient } from 'npm:@supabase/supabase-js@2';

// Kun Origos egen adresse må kalde funktionen fra en browser. Flere adresser kan lægges i hemmeligheden
// ALLOWED_ORIGINS (kommasepareret), fx hvis du får eget domæne. CORS er ikke den egentlige sikring (den ligger i
// login + brugerloftet nedenfor), men det lukker for, at andre sider kan bruge en brugers login til kaldet.
const TILLADT = (Deno.env.get('ALLOWED_ORIGINS') ?? 'https://kimbjerg-ui.github.io').split(',').map((o) => o.trim()).filter(Boolean);
const corsFor = (req: Request) => {
  const o = req.headers.get('Origin') ?? '';
  return {
    ...(TILLADT.includes(o) ? { 'Access-Control-Allow-Origin': o } : {}),
    'Vary': 'Origin',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };
};
const lavSvar = (cors: Record<string, string>) => (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
const MAX_TEGN = 60000;

const SYSTEM = `Du laver studiekort til studerende på sundhedsuddannelser ud fra teksten i en forelæsning.
Regler:
- Brug KUN det, der står i forelæsningen. Find ikke på fakta, tal eller navne, der ikke står der.
- Skriv på samme sprog som forelæsningen. Skriv latinske navne præcis som i teksten.
- Spring slides over, der handler om praktiske ting: dagsorden, læringsmål, litteratur, gruppearbejde, datoer.
- Hvert kort skal kunne stå alene og teste én ting. Spørgsmål er korte og præcise. Svar er højst 25 ord.
- Quizspørgsmål har ét rigtigt svar og tre forkerte svar, der er troværdige og af samme slags som det rigtige (fx tre andre muskler eller nerver fra samme område).
- Forklaringen er 1-2 sætninger, der siger hvorfor svaret er rigtigt.
- "begreber" er de anatomiske strukturer, kortet handler om, skrevet med latinsk navn (fx "M. supraspinatus", "N. axillaris"). Tom liste hvis ingen.
- Lav ingen dubletter. Bland lette og svære spørgsmål.`;

const VAERKTOEJ = {
  name: 'gem_kort',
  description: 'Gem kortforslagene til forelæsningen.',
  input_schema: {
    type: 'object',
    properties: {
      kort: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            type: { type: 'string', enum: ['kort', 'quiz'] },
            slide: { type: 'integer', description: 'Nummeret på den slide, kortet bygger på' },
            sporgsmaal: { type: 'string' },
            svar: { type: 'string' },
            forkerte: { type: 'array', items: { type: 'string' }, description: 'Kun for quiz: præcis tre forkerte svar' },
            forklaring: { type: 'string' },
            begreber: { type: 'array', items: { type: 'string' } },
          },
          required: ['type', 'slide', 'sporgsmaal', 'svar', 'begreber'],
        },
      },
    },
    required: ['kort'],
  },
};

Deno.serve(async (req) => {
  const CORS = corsFor(req);
  const svar = lavSvar(CORS);
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return svar({ fejl: 'metode' }, 405);
  const auth = req.headers.get('Authorization') ?? '';
  const sb = createClient(Deno.env.get('SUPABASE_URL') ?? '', Deno.env.get('SUPABASE_ANON_KEY') ?? Deno.env.get('SUPABASE_PUBLISHABLE_KEY') ?? '', { global: { headers: { Authorization: auth } } });
  const { data: bruger } = await sb.auth.getUser();
  if (!bruger?.user) return svar({ fejl: 'login' }, 401);

  let ind: { titel?: string; slides?: { nr: number; t?: string; l?: string[]; n?: string }[]; kort?: number; quiz?: number };
  try { ind = await req.json(); } catch { return svar({ fejl: 'input' }, 400); }
  const slides = Array.isArray(ind.slides) ? ind.slides.slice(0, 400) : [];
  if (!slides.length) return svar({ fejl: 'tom' }, 400);
  const antalKort = Math.min(Math.max(Number(ind.kort) || 12, 0), 20), antalQuiz = Math.min(Math.max(Number(ind.quiz) || 6, 0), 10);
  if (!antalKort && !antalQuiz) return svar({ fejl: 'input' }, 400);

  let tekst = `Forelæsning: ${String(ind.titel ?? '').slice(0, 200)}\n\n`;
  for (const s of slides) {
    const del = `[Slide ${Number(s.nr) || 0}] ${String(s.t ?? '')}\n${(Array.isArray(s.l) ? s.l : []).map(String).join('\n')}${s.n ? `\nUnderviserens noter: ${String(s.n)}` : ''}\n\n`;
    if (tekst.length + del.length > MAX_TEGN) break;
    tekst += del;
  }

  const { data: tilbage, error: kvote } = await sb.rpc('ai_tael', { loft: 10 });
  if (kvote) return svar({ fejl: /ai_loft/.test(kvote.message) ? 'loft' : 'kvote' }, /ai_loft/.test(kvote.message) ? 429 : 500);

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': Deno.env.get('ANTHROPIC_API_KEY') ?? '', 'anthropic-version': '2026-10-21' },
      body: JSON.stringify({
        model: 'claude-haiku-5-5', max_tokens: 6000, system: SYSTEM,
        tools: [VAERKTOEJ], tool_choice: { type: 'tool', name: 'gem_kort' },
        messages: [{ role: 'user', content: `${tekst}\nLav ${antalKort} kort (type "kort") og ${antalQuiz} quizspørgsmål (type "quiz") ud fra forelæsningen. Gem dem med gem_kort.` }],
      }),
    });
    if (!r.ok) throw new Error('ai ' + r.status);
    const d = await r.json();
    const brug = d.content?.find((c: { type: string }) => c.type === 'tool_use');
    const kort = (brug?.input?.kort ?? []).filter((k: { sporgsmaal?: string; svar?: string }) => k?.sporgsmaal && k?.svar).slice(0, antalKort + antalQuiz);
    return svar({ kort, tilbage });
  } catch (e) {
    await sb.rpc('ai_tilbage');
    console.error(e);
    return svar({ fejl: 'ai' }, 502);
  }
});
