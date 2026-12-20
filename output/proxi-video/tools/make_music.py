"""Original royalty-free tech/startup music bed for the Proxi promo (45.000 s, 120 BPM, D major).
Pure numpy synthesis: pads, plucks, sub bass, soft kick, claps, hats, risers, reverb, ping-pong delay.
Output: output/proxi-video/audio/music_bed.wav (48 kHz, stereo, 16-bit)
"""
import os, wave, math
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..'))
AUDIO = os.path.join(ROOT, 'audio')
os.makedirs(AUDIO, exist_ok=True)
SR = 48000
DUR = 45.0
N = int(round(SR * DUR))
rng = np.random.default_rng(202604)

def hz(m):
    return 440.0 * (2.0 ** ((m - 69) / 12.0))

def tgrid(dur):
    return np.arange(int(round(dur * SR)), dtype=np.float64) / SR

def place(track, start, sig, gain=1.0):
    i = int(round(start * SR))
    if i >= len(track):
        return
    if track.ndim == 1:
        if sig.ndim == 2:
            sig = sig.mean(axis=1)
    elif sig.ndim == 1:
        sig = np.column_stack([sig, sig])
    j = min(len(track), i + len(sig))
    if j > i:
        track[i:j] += sig[:j - i] * gain

def pan(sig, p):
    """p in [-1,1]; constant-power pan for mono signal -> stereo."""
    a = (p + 1) * math.pi / 4
    return np.column_stack([sig * math.cos(a), sig * math.sin(a)])

def smooth_env(n, attack_s, release_s, sustain=1.0, curve=1.0):
    a = max(1, int(attack_s * SR)); r = max(1, int(release_s * SR))
    e = np.full(n, sustain, dtype=np.float64)
    if a < n: e[:a] = np.linspace(0, sustain, a, endpoint=False) ** curve
    if r < n: e[-r:] *= np.linspace(1, 0, r) ** curve
    return e

def fft_conv(x, ir):
    n = len(x) + len(ir) - 1
    nfft = 1 << int(math.ceil(math.log2(n)))
    y = np.fft.irfft(np.fft.rfft(x, nfft) * np.fft.rfft(ir, nfft), nfft)[:n]
    return y

def make_ir(decay=0.45, length=1.7, seed=7, lowcut=180.0, highcut=6500.0):
    r = np.random.default_rng(seed)
    n = int(length * SR); t = np.arange(n) / SR
    ir = r.standard_normal(n) * np.exp(-t / decay)
    # spectral shaping (smooth reverb, no harsh highs)
    spec = np.fft.rfft(ir); freqs = np.fft.rfftfreq(n, 1 / SR)
    spec[(freqs < lowcut) | (freqs > highcut)] = 0
    ir = np.fft.irfft(spec, n)
    ir[:int(0.012 * SR)] *= np.linspace(0, 1, int(0.012 * SR)) ** 2
    ir /= np.sqrt(np.sum(ir ** 2)) + 1e-9
    return ir

def reverb(stereo, wet=0.25, decay=0.45, seed=7):
    out = np.zeros_like(stereo)
    for ch in range(2):
        ir = make_ir(decay=decay, seed=seed + ch * 13, length=1.8)
        y = fft_conv(stereo[:, ch], ir)[:len(stereo)]
        out[:, ch] = y
    return stereo + wet * out

def pingpong(stem, delay_s=0.375, fb=0.36, wet=0.28, taps=5):
    out = stem.copy()
    d = int(round(delay_s * SR))
    cur = stem.copy()
    for k in range(1, taps + 1):
        cur = cur[:, ::-1]  # swap channels
        g = wet * (fb ** (k - 1))
        if k * d >= len(out): break
        out[k * d:] += cur[:len(out) - k * d] * g
    return out

# ----------------------------------------------------------------------------
# Harmony
# ----------------------------------------------------------------------------
# D major, warm add9 voicings
CHORDS = {
    'D':  dict(root=38, pad=[50, 57, 61, 64, 66], arp=[74, 78, 81, 83, 86]),
    'Bm': dict(root=35, pad=[47, 54, 57, 62, 64], arp=[71, 74, 78, 81, 83]),
    'G':  dict(root=31, pad=[43, 50, 54, 57, 59], arp=[67, 71, 74, 78, 81]),
    'A':  dict(root=33, pad=[45, 52, 54, 59, 61], arp=[69, 74, 78, 81, 85]),
}
CYCLE = ['D', 'Bm', 'G', 'A']

def chord_for(t):
    if t >= 42.0:
        return 'D'
    if t >= 40.0:
        return 'A'
    return CYCLE[int(t // 2.0) % 4]

# ----------------------------------------------------------------------------
# PAD
# ----------------------------------------------------------------------------
pad = np.zeros((N, 2))
for idx, start in enumerate(np.arange(0.0, 45.0, 2.0)):
    dur = 3.0 if start >= 42.0 else 2.0
    c = CHORDS[chord_for(start)]
    notes = c['pad'] + ([69, 73] if start >= 42.0 else [])
    rel = 1.0
    n = int(round((dur + rel) * SR)); t = tgrid(dur + rel)
    sigL = np.zeros(n); sigR = np.zeros(n)
    for j, m in enumerate(notes):
        f = hz(m)
        for det, target in [(-0.0018, 0), (0.002, 1), (0.0, 2)]:
            ff = f * (1 + det)
            # warm additive waveform (soft saw)
            w = np.zeros(n)
            for k in range(1, 7):
                w += np.sin(2 * np.pi * ff * k * t + rng.uniform(0, 2 * np.pi)) / (k ** 1.75)
            amp = 0.24 / (1 + j * 0.18)
            if target in (0, 2): sigL += w * amp
            if target in (1, 2): sigR += w * amp
    env = smooth_env(n, 0.55, rel, sustain=1.0, curve=1.2)
    # slow breathing LFO
    lfo = 1.0 + 0.06 * np.sin(2 * np.pi * 0.21 * t + idx * 0.9)
    env *= lfo
    seg = np.column_stack([sigL * env, sigR * env])
    # section level
    if start < 5.0: g = 0.58
    elif start < 13.0: g = 0.46
    elif start < 25.0: g = 0.40
    elif start < 35.0: g = 0.42
    elif start < 42.0: g = 0.48
    else: g = 0.62
    place(pad, start, seg, g)
pad = reverb(pad, wet=0.32, decay=0.55, seed=11)
# gentle stereo low-pass via moving average (~warmth)
pad[:, 0] = 0.8 * pad[:, 0] + 0.2 * np.convolve(pad[:, 0], np.ones(7) / 7, mode='same')
pad[:, 1] = 0.8 * pad[:, 1] + 0.2 * np.convolve(pad[:, 1], np.ones(7) / 7, mode='same')

# ----------------------------------------------------------------------------
# SUB BASS
# ----------------------------------------------------------------------------
bass = np.zeros((N, 2))
for beat_idx in range(int(42.0 / 0.5)):
    t0 = beat_idx * 0.5
    c = CHORDS[chord_for(t0)]
    root = c['root']
    f = hz(root)
    dur = 0.48
    t = tgrid(dur)
    env = np.exp(-t / 0.26) * (1 - np.exp(-t / 0.006))
    env *= smooth_env(len(t), 0.004, 0.06)
    w = np.sin(2 * np.pi * f * t) + 0.12 * np.sin(2 * np.pi * 2 * f * t)
    w = np.tanh(w * 1.2) / 1.2
    if t0 < 5.0: g = 0.24
    elif t0 < 13.0: g = 0.36
    elif t0 < 35.0: g = 0.44
    else: g = 0.38
    # octave/pulse lift on the offbeat in the fuller sections
    if 13.0 <= t0 < 35.0:
        t2 = tgrid(0.22); f2 = hz(root + 12)
        e2 = np.exp(-t2 / 0.11) * (1 - np.exp(-t2 / 0.004))
        w2 = np.sin(2 * np.pi * f2 * t2) * e2
        place(bass, t0 + 0.25, w2, g * 0.22)
    place(bass, t0, w * env, g)
# final D bass note
t = tgrid(2.7)
f = hz(38)
env = np.exp(-t / 1.4) * (1 - np.exp(-t / 0.01)) * smooth_env(len(t), 0.01, 1.2)
place(bass, 42.0, (np.sin(2 * np.pi * f * t) + 0.15 * np.sin(2 * np.pi * 2 * f * t)) * env, 0.46)

# ----------------------------------------------------------------------------
# PLUCK ARPEGGIO
# ----------------------------------------------------------------------------
arp = np.zeros((N, 2))
PATTERNS = [
    [0, 2, 1, 3, 2, 4, 3, 1],
    [0, 1, 3, 2, 4, 3, 2, 1],
    [0, 3, 2, 4, 1, 3, 2, 4],
    [0, 2, 4, 3, 1, 2, 3, 2],
]

def pluck(f, dur=0.9, tau=0.22, bright=1.0):
    t = tgrid(dur)
    env = (1 - np.exp(-t / 0.004)) * np.exp(-t / tau)
    w = (np.sin(2 * np.pi * f * t) + 0.34 * bright * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t / 0.11)
         + 0.12 * bright * np.sin(2 * np.pi * 3 * f * t) * np.exp(-t / 0.06))
    return w * env

for slot in range(21):  # 21 x 2 s = 42 s
    t0 = slot * 2.0
    c = CHORDS[chord_for(t0)]
    notes = c['arp']
    pat = PATTERNS[slot % len(PATTERNS)]
    if t0 < 5.0: g = 0.22
    elif t0 < 9.5: g = 0.30
    elif t0 < 13.0: g = 0.38
    elif t0 < 25.0: g = 0.42
    elif t0 < 35.0: g = 0.46
    else: g = 0.42
    for step, pi in enumerate(pat):
        if t0 < 5.0 and step in (2, 5, 7):
            continue  # sparse intro motif
        tt = t0 + step * 0.25
        if tt >= 42.0: continue
        m = notes[pi]
        # occasional octave shimmer
        if step in (3, 6) and t0 >= 13.0:
            m += 12
        vel = 0.82 + 0.18 * ((step * 7 + slot * 3) % 5) / 4
        sig = pluck(hz(m), dur=1.0, tau=0.20 + 0.04 * ((step + slot) % 3), bright=0.85 + 0.25 * (t0 >= 13.0))
        p = (-0.35 if step % 2 == 0 else 0.35)
        place(arp, tt, pan(sig, p), g * vel)
# sparse 16th sparkles in full sections
for slot in range(7, 18):  # 14-36s
    t0 = slot * 2.0
    if t0 >= 35.0: break
    c = CHORDS[chord_for(t0)]
    for step in range(16):
        if step % 2 == 0: continue
        tt = t0 + step * 0.125
        m = c['arp'][(step * 3) % len(c['arp'])] + 12
        sig = pluck(hz(m), dur=0.4, tau=0.10, bright=0.9)
        place(arp, tt, pan(sig, (-1) ** step * 0.55), 0.13)
# final shimmering D arpeggio
final_notes = [74, 78, 81, 86, 90, 93]
for i, m in enumerate(final_notes):
    sig = pluck(hz(m), dur=2.6, tau=0.9, bright=1.0)
    place(arp, 42.04 + i * 0.11, pan(sig, -0.4 + i * 0.16), 0.34 * (1 - i * 0.07))
arp = pingpong(arp, delay_s=0.375, fb=0.36, wet=0.30, taps=5)
arp = reverb(arp, wet=0.22, decay=0.42, seed=23)

# ----------------------------------------------------------------------------
# SOFT BELL HOOK (adds a memorable top line in the full sections)
# ----------------------------------------------------------------------------
hook = np.zeros((N, 2))
def bell(f, dur=1.8, tau=0.55):
    t = tgrid(dur)
    env = (1 - np.exp(-t / 0.006)) * np.exp(-t / tau)
    return (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 2.01 * f * t) * np.exp(-t / 0.2)
            + 0.1 * np.sin(2 * np.pi * 3.99 * f * t) * np.exp(-t / 0.09)) * env

MOTIF = [
    (0.00, 78), (0.50, 81), (1.00, 83), (1.50, 81),
    (2.00, 78), (2.50, 76), (3.00, 74), (3.75, 76),
]
for start in [13.0, 21.0, 25.0, 29.0, 33.0]:
    for off, m in MOTIF:
        tt = start + off + 2.0
        if tt >= 41.5: continue
        place(hook, tt, pan(bell(hz(m), tau=0.5), 0.15), 0.11)
hook = pingpong(hook, delay_s=0.75, fb=0.3, wet=0.35, taps=3)
hook = reverb(hook, wet=0.3, decay=0.5, seed=31)

# ----------------------------------------------------------------------------
# DRUMS / PERCUSSION
# ----------------------------------------------------------------------------
kick_sig = None
kick_events = []

def make_kick():
    t = tgrid(0.42)
    f = 46 + 85 * np.exp(-t / 0.035)
    phase = 2 * np.pi * np.cumsum(f) / SR
    body = np.sin(phase) * np.exp(-t / 0.16) * (1 - np.exp(-t / 0.002))
    click = rng.standard_normal(len(t)) * np.exp(-t / 0.004) * 0.08
    return np.tanh((body + click) * 1.25) * 0.9

KICK = make_kick()
kick_bus = np.zeros(N)
t = 5.0
while t < 41.99:
    if t < 9.5: k_gain = 0.46
    elif t < 13.0: k_gain = 0.58
    elif t < 25.0: k_gain = 0.78
    elif t < 35.0: k_gain = 0.84
    else: k_gain = 0.62
    # skip a few kicks right before transitions for breathing room
    if not (24.5 <= t < 25.0 or 34.5 <= t < 35.0):
        place(kick_bus, t, KICK, k_gain)
        kick_events.append((t, k_gain))
    t += 0.5
# final heartbeat kick
for tt in [42.0]:
    place(kick_bus, tt, KICK, 0.90); kick_events.append((tt, 0.9))

# Sidechain envelope from kicks
duck = np.ones(N)
for (kt, kg) in kick_events:
    i = int(round(kt * SR)); L = int(0.30 * SR)
    j = min(N, i + L)
    tt = np.arange(j - i) / SR
    e = np.exp(-tt / 0.11) * (1 - np.exp(-tt / 0.004))
    duck[i:j] = np.minimum(duck[i:j], 1 - (0.26 if kg < 0.7 else 0.34) * e)
pad *= duck[:, None]
arp *= (1 - 0.12 * (1 - duck))[:, None]
bass *= (1 - 0.22 * (1 - duck))[:, None]
kick_bus = np.tanh(kick_bus * 1.15) * 0.86

clap_bus = np.zeros((N, 2))
def make_clap(seed):
    r = np.random.default_rng(seed)
    n = int(0.26 * SR); t = np.arange(n) / SR
    noise = r.standard_normal(n)
    # crude band-pass by FFT
    spec = np.fft.rfft(noise); fr = np.fft.rfftfreq(n, 1 / SR)
    spec[(fr < 900) | (fr > 3800)] = 0
    noise = np.fft.irfft(spec, n)
    env = np.zeros(n)
    for delay, g in [(0.0, 0.7), (0.012, 0.85), (0.024, 1.0)]:
        d = int(delay * SR)
        env[d:] += g * np.exp(-(t[:n - d]) / 0.055)
    env += 0.35 * np.exp(-t / 0.17)
    return noise * env

claps = [make_clap(100 + i) for i in range(3)]
ci = 0
for k in range(int((41.9 - 13.0) / 0.5)):
    t = 13.0 + k * 0.5
    if k % 2 == 1:  # beats 2 and 4
        g = 0.21 if t < 35.0 else 0.16
        sig = claps[ci % 3]
        place(clap_bus, t, pan(sig, -0.08 if ci % 2 == 0 else 0.08), g)
        ci += 1
# big soft clap at the final impact
place(clap_bus, 42.0, pan(claps[0], 0), 0.25)
clap_bus = reverb(clap_bus, wet=0.25, decay=0.35, seed=41)

hat_bus = np.zeros((N, 2))
def make_hat(open_=False, seed=1):
    r = np.random.default_rng(seed)
    dur = 0.24 if open_ else 0.075
    n = int(dur * SR); t = np.arange(n) / SR
    noise = r.standard_normal(n)
    spec = np.fft.rfft(noise); fr = np.fft.rfftfreq(n, 1 / SR)
    spec[fr < 6500] = 0
    noise = np.fft.irfft(spec, n)
    env = (1 - np.exp(-t / 0.001)) * np.exp(-t / (0.095 if open_ else 0.018))
    return noise * env

hats_closed = [make_hat(False, 200 + i) for i in range(4)]
hats_open = [make_hat(True, 300 + i) for i in range(2)]
rng_h = np.random.default_rng(9)
# 8th-note hats
for k in range(int((41.9 - 5.0) / 0.25)):
    t = 5.0 + k * 0.25
    off = (k % 2 == 1)  # offbeat 8th
    if 5.0 <= t < 9.5:
        g = 0.15 if off else 0.05
    elif 9.5 <= t < 13.0:
        g = 0.19 if off else 0.07
    elif 13.0 <= t < 35.0:
        g = 0.22 if off else 0.085
    else:
        g = 0.18 if off else 0.065
    if off or t >= 9.5:
        sig = hats_closed[int(rng_h.integers(0, 4))]
        place(hat_bus, t, pan(sig, -0.25 if off else 0.2), g * (0.9 + 0.2 * rng_h.random()))
# 16th ghost hats in groovy sections
for tt in np.arange(13.0, 35.0, 0.25):
    for off in (0.0625, 0.1875):
        sig = hats_closed[int(rng_h.integers(0, 4))]
        place(hat_bus, tt + off, pan(sig, 0.3 if off < 0.1 else -0.3), 0.055 * (0.7 + 0.5 * rng_h.random()))
# open hats on offbeat quarters
for tt in np.arange(13.25, 35.0, 1.0):
    sig = hats_open[int(rng_h.integers(0, 2))]
    place(hat_bus, tt, pan(sig, -0.15), 0.11)
# subtle shaker-like noise on the value section
for tt in np.arange(35.0, 42.0, 0.125):
    sig = hats_closed[int(rng_h.integers(0, 4))]
    place(hat_bus, tt, pan(sig, 0.2 if int(tt * 8) % 2 else -0.2), 0.038)
hat_bus = reverb(hat_bus, wet=0.12, decay=0.25, seed=51)

# ----------------------------------------------------------------------------
# TRANSITIONS & FX
# ----------------------------------------------------------------------------
fx = np.zeros((N, 2))

def riser_noise(dur, f_lo, f_hi, seed=1, power=2.0):
    r = np.random.default_rng(seed)
    n = int(dur * SR); t = np.arange(n) / SR
    # create 4 overlapping bandpass noises to imitate a filter sweep
    out = np.zeros(n)
    bands = 5
    for b in range(bands):
        fc = f_lo * (f_hi / f_lo) ** ((b + 0.5) / bands)
        noise = r.standard_normal(n)
        spec = np.fft.rfft(noise); fr = np.fft.rfftfreq(n, 1 / SR)
        bw = fc * 0.45
        mask = np.exp(-0.5 * ((fr - fc) / bw) ** 2)
        w = np.fft.irfft(spec * mask, n)
        center = (b + 0.5) / bands
        pos = (t / dur)
        env_b = np.exp(-0.5 * ((pos - center) / 0.26) ** 2)
        out += w * env_b
    env = (t / dur) ** power
    out *= env
    out /= (np.max(np.abs(out)) + 1e-9)
    return out

def boom(gain=0.6, tau=0.55, f_start=88.0, f_end=36.0):
    t = tgrid(1.8)
    f = f_end + (f_start - f_end) * np.exp(-t / 0.08)
    phase = 2 * np.pi * np.cumsum(f) / SR
    body = np.sin(phase) * np.exp(-t / tau) * (1 - np.exp(-t / 0.004))
    return np.tanh(body * 1.4) * gain

# impacts + pre-whooshes at scene reveals (slightly before the scene boundary)
for idx, (tb, g_imp, g_ris) in enumerate([(5.0, 0.42, 0.10), (13.0, 0.55, 0.13), (25.0, 0.58, 0.14), (35.0, 0.48, 0.12), (42.0, 0.72, 0.20)]):
    pre = 0.75
    rn = riser_noise(pre, 500, 7500, seed=60 + idx, power=2.4)
    env = np.linspace(0, 1, len(rn)) ** 0.6
    stereo = np.column_stack([rn * (1 - 0.35 * env), rn * (0.65 + 0.35 * env)]) * env[:, None] * g_ris
    place(fx, tb - pre, stereo)
    place(fx, tb, boom(1.0, tau=0.6 if idx == 4 else 0.42), g_imp)
    # soft cymbal-ish air burst
    t = tgrid(1.6); r = np.random.default_rng(80 + idx)
    n = len(t); noise = r.standard_normal(n)
    spec = np.fft.rfft(noise); fr = np.fft.rfftfreq(n, 1 / SR)
    spec[(fr < 3200) | (fr > 9000)] = 0
    air = np.fft.irfft(spec, n) * np.exp(-t / 0.42) * (1 - np.exp(-t / 0.004))
    place(fx, tb, pan(air, 0.0), g_imp * 0.15)
# Long riser into the final end card (40.7 -> 42.0)
rn = riser_noise(1.3, 700, 8500, seed=99, power=2.8)
t_r = np.linspace(0, 1, len(rn))
place(fx, 40.7, np.column_stack([rn * (1 - 0.3 * t_r), rn * (0.7 + 0.3 * t_r)]) * t_r[:, None] * 0.17)
# rising tone
t = tgrid(1.3)
f = 180 * (4.2 ** (t / 1.3))
tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * (t / 1.3) ** 2.2
place(fx, 40.7, pan(tone, 0.0), 0.055)
fx = reverb(fx, wet=0.25, decay=0.5, seed=71)

# ----------------------------------------------------------------------------
# EXTRA FINAL SHIMMER
# ----------------------------------------------------------------------------
shimmer = np.zeros((N, 2))
t = tgrid(2.9)
for i, m in enumerate([86, 90, 93, 98]):
    f = hz(m)
    w = np.sin(2 * np.pi * f * t + rng.uniform(0, 6.28)) * (1 - np.exp(-t / 0.08)) * np.exp(-t / (0.9 - i * 0.12))
    w *= 1 + 0.18 * np.sin(2 * np.pi * (3.1 + i * 0.4) * t)
    place(shimmer, 42.02 + i * 0.03, pan(w, -0.5 + i * 0.33), 0.075)
shimmer = reverb(shimmer, wet=0.4, decay=0.6, seed=91)

# ----------------------------------------------------------------------------
# MASTER
# ----------------------------------------------------------------------------
mix = pad * 0.88 + bass * 0.96 + arp * 0.95 + hook * 0.9 + fx * 0.95 + shimmer * 0.9
mix[:, 0] += kick_bus * 0.95 + clap_bus[:, 0] * 0.90 + hat_bus[:, 0] * 0.88
mix[:, 1] += kick_bus * 0.95 + clap_bus[:, 1] * 0.90 + hat_bus[:, 1] * 0.88

# remove DC / sub rumble
for ch in range(2):
    mix[:, ch] -= np.mean(mix[:, ch])
# global fades (smooth opening, elegant tail before 45.000)
tfull = np.arange(N) / SR
fade_in = np.clip(tfull / 0.18, 0, 1) ** 1.5
fade_out = np.clip((44.98 - tfull) / 1.35, 0, 1) ** 1.6
mix *= (fade_in * fade_out)[:, None]
# gentle soft limiter & normalize
peak = np.max(np.abs(mix))
mix = mix / peak * 0.89
mix = np.tanh(mix * 1.25) / np.tanh(1.25) * 0.86

# write 16-bit stereo WAV
out = np.clip(mix, -1, 1)
out16 = (out * 32767.0).astype('<i2')
path = os.path.join(AUDIO, 'music_bed.wav')
with wave.open(path, 'wb') as wf:
    wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(SR)
    wf.writeframes(out16.tobytes())

# quick section RMS report
def db(x): return 20 * math.log10(max(1e-9, x))
for a, b in [(0, 5), (5, 13), (13, 25), (25, 35), (35, 42), (42, 45)]:
    seg = mix[int(a * SR):int(b * SR)]
    print(f'{a:>2}-{b:<2}s RMS {db(np.sqrt(np.mean(seg ** 2))):.1f} dBFS peak {db(np.max(np.abs(seg))):.1f} dBFS')
print('Music written:', path, 'duration', len(mix) / SR, 's peak', db(np.max(np.abs(mix))), 'dBFS')
