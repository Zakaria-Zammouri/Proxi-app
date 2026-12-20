"""Generate the French voice-over with edge-tts (free neural TTS) and export timing data.
Usage: python make_vo.py
"""
import asyncio, json, os, subprocess, sys, shutil

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..'))
sys.path.insert(0, os.path.join(HERE, 'pydeps'))
import edge_tts

AUDIO_DIR = os.path.join(ROOT, 'audio')
os.makedirs(AUDIO_DIR, exist_ok=True)
VOICE = 'fr-FR-YvetteNeural'
RATE = '+5%'
PITCH = '+0Hz'
BASE = os.path.abspath(os.path.join(ROOT, '..', '..'))
FFMPEG = os.path.join(HERE, 'node_modules', 'ffmpeg-static', 'ffmpeg.exe')
FFPROBE = os.path.join(HERE, 'node_modules', 'ffprobe-static', 'bin', 'win32', 'x64', 'ffprobe.exe')

# id, text, target time of the FIRST spoken word (seconds), rate override
CLIPS = [
    ('vo_01_intro', 'Proxi. La livraison locale, autrement.', 0.70, None),
    ('vo_02_constat', 'Trouver un commerce de quartier et commander localement prend parfois trop de temps. Proxi simplifie tout ça.', 5.20, None),
    ('vo_03_client', "Côté client, découvrez les commerces autour de vous et explorez leurs produits. Ajoutez au panier, validez votre commande en quelques étapes, puis suivez son avancement en toute simplicité.", 13.15, '+0%'),
    ('vo_04_ecosysteme', 'Et parce que Proxi est un écosystème complet : le commerçant reçoit et prépare la commande, tandis que le livreur consulte les courses disponibles et gère ses livraisons.', 25.20, '-5%'),
    ('vo_05a_simple', 'Simple.', 35.15, None),
    ('vo_05b_proche', 'Proche.', 36.15, None),
    ('vo_05c_rapide', 'Rapide.', 37.15, None),
    ('vo_05d_valeur', 'Trois espaces connectés, une seule expérience, pensée pour votre quotidien.', 37.95, '+12%'),
    ('vo_06_conclusion', 'Proxi, vos commerces à portée de main.', 42.05, '+7%'),
]


async def synth(clip_id, text, rate):
    mp3 = os.path.join(AUDIO_DIR, clip_id + '.mp3')
    last_err = None
    for attempt in range(4):
        try:
            c = edge_tts.Communicate(text, VOICE, rate=rate, pitch=PITCH, boundary='WordBoundary')
            audio = bytearray()
            words = []
            async for ch in c.stream():
                if ch['type'] == 'audio':
                    audio.extend(ch['data'])
                elif ch['type'] == 'WordBoundary':
                    words.append({
                        'start': round(ch['offset'] / 1e7, 4),
                        'duration': round(ch['duration'] / 1e7, 4),
                        'text': ch['text'],
                    })
            if not audio or not words:
                raise RuntimeError('empty tts response')
            with open(mp3, 'wb') as f:
                f.write(audio)
            return mp3, words
        except Exception as e:
            last_err = e
            await asyncio.sleep(2 + attempt * 2)
    raise RuntimeError(f'TTS failed for {clip_id}: {last_err!r}')


def probe_duration(path):
    out = subprocess.check_output([FFPROBE, '-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nk=1:nw=1', path], text=True)
    return float(out.strip())


async def main():
    timeline = []
    for clip_id, text, target, rate_override in CLIPS:
        rate = rate_override or RATE
        mp3, words = await synth(clip_id, text, rate)
        dur = probe_duration(mp3)
        first = words[0]['start']
        speech_end = words[-1]['start'] + words[-1]['duration']
        clip_start = round(target - first, 4)
        abs_words = [{
            'text': w['text'],
            'start': round(clip_start + w['start'], 4),
            'end': round(clip_start + w['start'] + w['duration'], 4),
        } for w in words]
        # trim only the trailing dead air, keep 0.25 s natural release
        trim = min(dur, speech_end + 0.25)
        wav = os.path.join(AUDIO_DIR, clip_id + '.wav')
        subprocess.run([FFMPEG, '-y', '-v', 'error', '-i', mp3, '-t', f'{trim:.4f}', '-ar', '48000', '-ac', '1',
                        '-af', 'highpass=f=70,acompressor=threshold=0.12:ratio=2.5:attack=8:release=120:makeup=1.6', wav], check=True)
        entry = {
            'id': clip_id, 'text': text, 'file': os.path.basename(wav), 'mp3': os.path.basename(mp3),
            'voice': VOICE, 'rate': rate, 'clip_start': clip_start, 'trim_duration': round(trim, 4),
            'first_word': round(clip_start + first, 4), 'speech_end': round(clip_start + speech_end, 4),
            'words': abs_words,
        }
        timeline.append(entry)
        print(f"{clip_id}: first={entry['first_word']:.2f} speech_end={entry['speech_end']:.2f} trim={trim:.2f} mp3={dur:.2f}")
        print('   ' + ' | '.join(f"{w['text']}@{w['start']:.2f}" for w in abs_words))
    with open(os.path.join(AUDIO_DIR, 'vo_timeline.json'), 'w', encoding='utf-8') as f:
        json.dump({'voice': VOICE, 'rate': RATE, 'clips': timeline}, f, ensure_ascii=False, indent=2)
    print('Timeline written.')

asyncio.run(main())
