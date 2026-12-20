"""Build French subtitle cues from the real edge-tts word timings.
Outputs:
  - output/proxi-video/audio/subtitles.json  (shared cue data for the video engine)
  - output/proxi-video/build/timeline.js     (window.SUBS / window.VO for the HTML engine)
  - video/proxi-promo.srt                    (deliverable subtitles)
  - video/proxi-promo.ass                    (styled subtitles backup, orange keywords)
  - video/script-voix-off.md                 (deliverable voice-over script)
"""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..'))
BASE = os.path.abspath(os.path.join(ROOT, '..', '..'))
AUDIO = os.path.join(ROOT, 'audio')
BUILD = os.path.join(ROOT, 'build')
VIDEO = os.path.join(BASE, 'video')
os.makedirs(VIDEO, exist_ok=True)

tl = json.load(open(os.path.join(AUDIO, 'vo_timeline.json'), encoding='utf-8'))
all_words = []
for clip in tl['clips']:
    for w in clip['words']:
        all_words.append({'text': w['text'], 'start': w['start'], 'end': w['end'], 'clip': clip['id']})

# Cue definitions: "line 1 | line 2", [highlighted] markup. 'min_hold' optional tail hold (s).
CUES = [
    (1.0,  "Proxi.", None),
    (1.0,  "La livraison locale, [autrement].", None),
    (1.0,  "Trouver un [commerce de quartier]", None),
    (1.0,  "et commander [localement]", None),
    (1.0,  "prend parfois [trop de temps].", 0.42),
    (1.0,  "Proxi [simplifie tout ça].", 0.50),
    (1.0,  "Côté client, découvrez | les [commerces] autour de vous", None),
    (1.0,  "et explorez leurs [produits].", 0.18),
    (1.0,  "Ajoutez au [panier],", 0.10),
    (1.0,  "validez votre [commande] | en quelques étapes", 0.10),
    (1.0,  "puis suivez son [avancement] | en toute simplicité.", 0.50),
    (1.0,  "Et parce que [Proxi] est | un [écosystème] complet :", 0.25),
    (1.0,  "le [commerçant] reçoit | et prépare la commande,", 0.20),
    (1.0,  "tandis que le [livreur] consulte | les courses disponibles", 0.05),
    (1.0,  "et gère ses [livraisons].", 0.55),
    (1.0,  "[Simple].", None),
    (1.0,  "[Proche].", None),
    (1.0,  "[Rapide].", None),
    (1.0,  "Trois espaces [connectés],", 0.10),
    (1.0,  "une seule [expérience],", 0.10),
    (1.0,  "pensée pour votre [quotidien].", 0.25),
    (1.0,  "Proxi, vos commerces | à [portée de main].", None),
]

def tokens_of(line):
    """Return list of (token_text, highlighted) from a line with [..] markup."""
    out = []
    pos = 0
    for m in re.finditer(r'\[([^\]]+)\]|([^\[\]]+)', line):
        hl = m.group(1) is not None
        chunk = m.group(1) if hl else m.group(2)
        for tk in re.findall(r"[\wÀ-ÖØ-öø-ÿ'’-]+|[^\w\s]", chunk, flags=re.UNICODE):
            out.append((tk, hl))
    return out

def norm(s):
    return s.lower().replace('\u2019', "'").strip()

def sep_before(tokens, k):
    """French typography spacing between token k-1 and token k."""
    if k == 0:
        return ''
    tk = tokens[k][0] if isinstance(tokens[k], tuple) else tokens[k]
    prev = tokens[k - 1][0] if isinstance(tokens[k - 1], tuple) else tokens[k - 1]
    if re.fullmatch(r"[.,)\]]+", tk):      # no space before . , ) ]
        return ''
    if re.fullmatch(r"[«(\[]+", prev):    # no space after « ( [
        return ''
    return ' '

def join_line(tokens):
    return ''.join(sep_before(tokens, k) + (tokens[k][0] if isinstance(tokens[k], tuple) else tokens[k]) for k in range(len(tokens)))

# match cue tokens sequentially against the TTS word list (punctuation-insensitive)
cursor = 0
raw = []
for min_hold, text, hold in CUES:
    lines = text.split('|')
    line_tokens = []
    for li, ln in enumerate(lines):
        toks = tokens_of(ln.strip())
        line_tokens.append(toks)
    flat = [tk for ln in line_tokens for tk in ln]
    first_w = None
    last_w = None
    for tk, hl in flat:
        if re.fullmatch(r"[^\wÀ-ÖØ-öø-ÿ]+", tk):
            continue  # punctuation only, no timing word
        target = norm(tk)
        found = None
        for j in range(cursor, len(all_words)):
            wt = norm(all_words[j]['text'])
            if wt == target or wt.strip(".,:;!?»«\"") == target.strip(".,:;!?»«\""):
                found = j
                break
        if found is None:
            raise SystemExit(f'token not found in TTS words: {tk!r} (cue {text!r}) cursor={cursor}')
        cursor = found + 1
        if first_w is None:
            first_w = all_words[found]['start']
        last_w = all_words[found]['end']
    raw.append({'text': text, 'lines': line_tokens, 'first': first_w, 'last': last_w, 'hold': hold, 'min_hold': min_hold})

cues = []
prev_end = 0.0
for i, r in enumerate(raw):
    start = round(r['first'] - 0.07, 3)
    if start < prev_end:
        start = prev_end
    if start < 0:
        start = 0.0
    end_hold = 0.22 if r['hold'] is None else r['hold']
    end = r['last'] + end_hold
    if i + 1 < len(raw):
        nxt = raw[i + 1]['first'] - 0.02
        end = min(end, nxt)
    if i == 0:
        start = 0.42
    if i == len(raw) - 1:
        end = 44.86  # hold the closing line until the end card settles
    end = round(min(end, 44.86), 3)
    # guarantee a readable minimum duration
    if end - start < 0.55:
        end = round(start + 0.55, 3)
    if i + 1 < len(raw) and end > raw[i + 1]['first'] - 0.02:
        end = round(raw[i + 1]['first'] - 0.02, 3)
    prev_end = end
    cues.append({
        'index': i + 1, 'start': start, 'end': end,
        'lines': [[{'t': tk, 'hl': hl} for tk, hl in ln] for ln in r['lines']],
        'plain': ' '.join(join_line(ln) for ln in r['lines']),
    })
    print(f"cue {i+1:>2}: {start:6.2f} -> {end:6.2f}  {cues[-1]['plain']}")

# sanity: no overlaps, ordering
for a, b in zip(cues, cues[1:]):
    assert a['end'] <= b['start'] + 1e-6, (a, b)

json.dump({'cues': cues}, open(os.path.join(AUDIO, 'subtitles.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=2)

# timeline.js for the HTML engine
os.makedirs(BUILD, exist_ok=True)
with open(os.path.join(BUILD, 'timeline.js'), 'w', encoding='utf-8') as f:
    f.write('// Auto-generated from the real edge-tts word timings (make_subs.py)\n')
    f.write('window.VO = ' + json.dumps({'voice': tl['voice'], 'clips': [
        {k: c[k] for k in ('id', 'text', 'first_word', 'speech_end')} for c in tl['clips']]}, ensure_ascii=False, indent=1) + ';\n')
    f.write('window.SUBS = ' + json.dumps(cues, ensure_ascii=False, indent=1) + ';\n')

# ---------------- SRT ----------------
def srt_time(t):
    ms = int(round(t * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f'{h:02d}:{m:02d}:{s:02d},{ms:03d}'

with open(os.path.join(VIDEO, 'proxi-promo.srt'), 'w', encoding='utf-8', newline='\r\n') as f:
    for c in cues:
        f.write(f"{c['index']}\n{srt_time(c['start'])} --> {srt_time(c['end'])}\n{c['plain']}\n\n")

# ---------------- ASS (orange keywords, Sora/Manrope fallback) ----------------
def ass_time(t):
    cs = int(round(t * 100))
    h, cs = divmod(cs, 360000)
    m, cs = divmod(cs, 6000)
    s, cs = divmod(cs, 100)
    return f'{h}:{m:02d}:{s:02d}.{cs:02d}'

ass_header = """[Script Info]
Title: Proxi - La livraison locale, autrement.
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Sub,Manrope,46,&H00FFFFFF,&H00FFFFFF,&H2E1E0310,&H2E1E0310,-1,0,0,0,100,100,0,0,1,2.4,0,2,90,90,118,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
ass_lines = []
for c in cues:
    parts = []
    for li, ln in enumerate(c['lines']):
        s = ''
        for k, tk in enumerate(ln):
            piece = tk['t']
            if tk['hl']:
                piece = '{\\c&H5CB2FF&}' + piece + '{\\c&HFFFFFF&}'
            s += sep_before([x['t'] for x in ln], k) + piece
        parts.append(s)
    txt = '\\N'.join(parts)
    ass_lines.append(f"Dialogue: 0,{ass_time(c['start'])},{ass_time(c['end'])},Sub,,0,0,0,,{{\\fad(120,90)}}{txt}")
with open(os.path.join(VIDEO, 'proxi-promo.ass'), 'w', encoding='utf-8') as f:
    f.write(ass_header + '\n'.join(ass_lines) + '\n')

# ---------------- Script VO deliverable ----------------
script = """# Proxi — Script voix off (45 s)

**Voix :** française naturelle (`fr-FR-YvetteNeural`, voix neuronale edge-tts), débit calé sur le montage.
**Durée totale :** 45,000 s — format vertical 1080 × 1920 (9:16).

| Bloc | Fenêtre | Texte voix off | Durée de parole |
|---|---|---|---|
"""
blocks = [
    ('1 — Intro', '0:00 – 0:05', 'Proxi. La livraison locale, autrement.', 0.70, 3.90),
    ('2 — Le constat', '0:05 – 0:13', 'Trouver un commerce de quartier et commander localement prend parfois trop de temps. Proxi simplifie tout ça.', 5.20, 10.995),
    ('3 — Expérience client', '0:13 – 0:25', 'Côté client, découvrez les commerces autour de vous et explorez leurs produits. Ajoutez au panier, validez votre commande en quelques étapes, puis suivez son avancement en toute simplicité.', 13.15, 23.80),
    ('4 — Écosystème', '0:25 – 0:35', 'Et parce que Proxi est un écosystème complet : le commerçant reçoit et prépare la commande, tandis que le livreur consulte les courses disponibles et gère ses livraisons.', 25.20, 34.24),
    ('5 — Valeur', '0:35 – 0:42', 'Simple. Proche. Rapide. Trois espaces connectés, une seule expérience, pensée pour votre quotidien.', 35.15, 41.81),
    ('6 — Signature', '0:42 – 0:45', 'Proxi, vos commerces à portée de main.', 42.05, 44.11),
]
for name, win, txt, a, b in blocks:
    script += f"| {name} | {win} | « {txt} » | {a:.2f} s → {b:.2f} s |\n"
script += """
## Découpage mot à mot (repères de synchronisation)

Les sous-titres français (`proxi-promo.srt`) et les animations à l'écran sont calés sur les horodatages réels des mots générés par la synthèse vocale.

| Mot | Début | Fin |
|---|---|---|
"""
with open(os.path.join(VIDEO, 'script-voix-off.md'), 'w', encoding='utf-8', newline='\n') as f:
    f.write(script)
    for w in all_words:
        f.write(f"| {w['text']} | {w['start']:.2f} s | {w['end']:.2f} s |\n")
    f.write("""
## Notes de production

- Voix : synthèse neuronale française `fr-FR-YvetteNeural` (edge-tts 7.4.2, service gratuit), débit ajusté par bloc (+5 % à -5 %), sans traitement robotique.
- Musique : piste tech/startup originale composée et synthétisée localement (Python/NumPy, 120 BPM, ré majeur), mixée sous la voix avec ducking.
- Aucune promesse non vérifiée : pas de paiement en ligne, pas de géolocalisation temps réel, pas de notifications push, pas de backend — uniquement les écrans et parcours réellement présents dans l'application.
- Les captures d'écran utilisées sont des captures réelles de l'application (Expo web), 1080 × 2340, recadrées dans des habillages de téléphone. Les noms des clients de l'« Activité récente » de l'espace livreur ont été floutés par précaution.
""")
print('Wrote subtitles.json, timeline.js, video/proxi-promo.srt, video/proxi-promo.ass, video/script-voix-off.md')
