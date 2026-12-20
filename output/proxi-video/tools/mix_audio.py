"""Assemble VO track, apply music ducking and export final mix (45.000 s, 48 kHz stereo).
Outputs: audio/vo_full.wav, audio/music_ducked.wav, audio/mix_raw.wav
"""
import json, math, os, wave, subprocess
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..'))
AUDIO = os.path.join(ROOT, 'audio')
SR = 48000
DUR = 45.0
N = int(SR * DUR)

def read_wav(path):
    with wave.open(path, 'rb') as w:
        ch = w.getnchannels(); sw = w.getsampwidth(); sr = w.getframerate(); n = w.getnframes()
        raw = w.readframes(n)
    assert sw == 2 and sr == SR, (path, sw, sr)
    x = np.frombuffer(raw, dtype='<i2').astype(np.float64) / 32768.0
    if ch > 1: x = x.reshape(-1, ch)
    return x

def write_wav(path, x):
    x = np.clip(x, -1.0, 1.0)
    data = (x * 32767.0).astype('<i2')
    ch = 1 if x.ndim == 1 else x.shape[1]
    with wave.open(path, 'wb') as w:
        w.setnchannels(ch); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(data.tobytes())

def place(track, start, sig, gain=1.0):
    i = int(round(start * SR)); j = min(len(track), i + len(sig))
    if j > i: track[i:j] += sig[:j - i] * gain

def db(x): return 20 * math.log10(max(1e-9, x))

tl = json.load(open(os.path.join(AUDIO, 'vo_timeline.json'), encoding='utf-8'))
vo = np.zeros(N, dtype=np.float64)
active = np.zeros(N, dtype=np.float64)  # 0..1 voice activity for ducking
for clip in tl['clips']:
    x = read_wav(os.path.join(AUDIO, clip['file']))
    if x.ndim > 1: x = x.mean(axis=1)
    # tiny gain trim for consistency
    place(vo, clip['clip_start'], x, 1.0)
    a = max(0, int((clip['clip_start'] - 0.12) * SR))
    b = min(N, int((clip['clip_start'] + clip['trim_duration'] + 0.40) * SR))
    w = np.ones(b - a)
    up = int(0.20 * SR); dn = int(0.55 * SR)
    w[:up] = np.linspace(0, 1, up) ** 1.5
    w[-dn:] *= np.linspace(1, 0, dn) ** 1.5
    active[a:b] = np.maximum(active[a:b], w)
active = np.clip(active, 0, 1)

# gentle voice bus polish: high-pass 80 Hz + normalize speech RMS
def highpass_fft(x, fc=80.0):
    n = len(x); nfft = 1 << int(math.ceil(math.log2(n + 4000)))
    spec = np.fft.rfft(x, nfft); fr = np.fft.rfftfreq(nfft, 1 / SR)
    h = 1.0 / np.sqrt(1.0 + (fc / np.maximum(fr, 1e-6)) ** 4)
    return np.fft.irfft(spec * h, nfft)[:n]
vo = highpass_fft(vo, 75.0)
sp = vo[np.abs(vo) > 0.01]
rms_speech = np.sqrt(np.mean(sp ** 2))
print('VO raw: peak', round(db(np.max(np.abs(vo))), 2), 'speech RMS', round(db(rms_speech), 2), 'dBFS')
# normalize speech segment RMS to -18.0 dBFS, leave peaks controlled by soft limiter
target_rms = 10 ** (-18.0 / 20)
vo = vo * (target_rms / rms_speech)
# soft-knee limiter on peaks (threshold 0.70)
def soft_limit(x, thr=0.72):
    y = x.copy()
    over = np.abs(y) > thr
    y[over] = np.sign(y[over]) * (thr + (1 - thr) * np.tanh((np.abs(y[over]) - thr) / (1 - thr)))
    return y
vo = soft_limit(vo, 0.72)
print('VO mastered: peak', round(db(np.max(np.abs(vo))), 2), 'speech RMS', round(db(np.sqrt(np.mean(vo[np.abs(vo) > 0.01] ** 2))), 2), 'dBFS')
write_wav(os.path.join(AUDIO, 'vo_full.wav'), vo)

# music bed + baked ducking
music = read_wav(os.path.join(AUDIO, 'music_bed.wav'))
assert music.shape == (N, 2), music.shape
base_gain = 0.43          # music-only sections ≈ -22 dB RMS
duck_depth = 0.64         # further -8.9 dB under the voice
gain_env = base_gain * (1.0 - duck_depth * active)
music_d = music * gain_env[:, None]
# final fades
t = np.arange(N) / SR
fade = np.clip(t / 0.15, 0, 1) * np.clip((44.98 - t) / 0.85, 0, 1) ** 1.2
music_d *= fade[:, None]
write_wav(os.path.join(AUDIO, 'music_ducked.wav'), music_d)

vo_st = np.column_stack([vo, vo])
mix = vo_st + music_d
# quick level checks
for a, b in [(0, 5), (5, 13), (13, 25), (25, 35), (35, 42), (42, 45)]:
    seg = mix[int(a * SR):int(b * SR)]
    print(f'{a:>2}-{b:<2}s mix RMS {db(np.sqrt(np.mean(seg ** 2))):.1f} dBFS peak {db(np.max(np.abs(seg))):.1f}')
peak = np.max(np.abs(mix))
print('Pre-master mix peak', round(db(peak), 2), 'dBFS')
# keep headroom for ffmpeg loudnorm (I=-14 LUFS, TP=-1.0)
if peak > 0.95: mix = mix / peak * 0.95
write_wav(os.path.join(AUDIO, 'mix_raw.wav'), mix)
print('Wrote vo_full.wav, music_ducked.wav, mix_raw.wav')
