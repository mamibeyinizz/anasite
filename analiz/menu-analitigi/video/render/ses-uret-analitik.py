#!/usr/bin/env python3
"""QR Masa Reels sesi — yalnız numpy sentezi (telifsiz). Çıktı: ham wav'lar (bed.wav, sfx.wav). Anlatım/telaffuz YOK."""
import numpy as np, json, subprocess, sys, os, wave
SR = 48000
CUE = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'cue.json')))
DUR = CUE['DUR']; N = int(SR * DUR)
out = sys.argv[1] if len(sys.argv) > 1 else '.'
P = lambda i: CUE['phrases'][i-1]
TL = CUE
rng = np.random.default_rng(7)
t = np.arange(N) / SR
def env(a, b, fi=0.05, fo=0.2):
    return np.clip(np.minimum((t - a) / fi, (b - t) / fo), 0, 1)
def tone(f, a, d, dec=6.0, amp=1.0, harm=((1, 1.0),), atk=0.004):
    n = int(d * SR); x = np.arange(n) / SR
    s = sum(h * np.sin(2 * np.pi * f * k * x) for k, h in harm)
    e = np.minimum(x / atk, 1) * np.exp(-dec * x)
    y = np.zeros(N); i = int(a * SR); y[i:i + n] = (s * e * amp)[: N - i]; return y
def noise_burst(a, d, lp=0.2, dec=30, amp=1.0):
    n = int(d * SR); x = np.arange(n) / SR; w = rng.standard_normal(n)
    for _ in range(3): w = np.convolve(w, np.ones(int(1 / lp) if lp < 1 else 1) / (1 / lp if lp < 1 else 1), 'same')
    y = np.zeros(N); i = int(a * SR); y[i:i + n] = (w * np.exp(-dec * x) * amp)[: N - i]; return y
bed = np.zeros(N)
def pad(freqs, a, b, amp, detune=0.0, lfo=0.15):
    y = np.zeros(N)
    for k, f in enumerate(freqs):
        ph = rng.uniform(0, 6.28)
        y += np.sin(2 * np.pi * (f * (1 + detune * (k % 2 * 2 - 1))) * t + ph) * (0.7 + 0.3 * np.sin(2 * np.pi * lfo * t + ph))
    return y * env(a, b, 0.8, 0.8) * amp
# --- yumuşak müzik yatağı: 72 bpm, Cmaj7 - Am7 - Fmaj7 - G6, yumuşak pad + hafif arpej + sade bas ---
BPM = 72; BEAT = 60 / BPM; BAR = 4 * BEAT
CH = [([130.81, 164.81, 196.00, 246.94], 65.41), ([110.00, 164.81, 196.00, 261.63], 55.00),
      ([130.81, 174.61, 220.00, 329.63], 43.65), ([98.00, 146.83, 164.81, 246.94], 49.00)]
def soft(f, a, d, amp, atk=0.9, rel=1.1):
    n = int(d * SR); x = np.arange(n) / SR
    s = sum(np.sin(2 * np.pi * f * (1 + dt) * x + ph) * g for dt, ph, g in ((0, 0, 1.0), (0.0016, 1.3, 0.6), (-0.0016, 2.1, 0.6)))
    e = np.minimum(1, x / atk) * np.minimum(1, np.maximum(0, (d - x)) / rel)
    y = np.zeros(N); i = int(a * SR); y[i:i + n] = (s * e * amp)[: N - i]; return y
def pluck(f, a, amp):
    return tone(f, a, 1.6, 3.2, amp, ((1, 1.0), (2, 0.25), (3, 0.06)), 0.012)
nb = int(np.ceil(DUR / BAR)) + 1
for b in range(nb):
    notes, bass = CH[b % 4]; a = b * BAR
    if a >= DUR: break
    last = a + BAR >= DUR - 0.5
    for f in notes: bed += soft(f, a, BAR + 0.6, 0.011)
    bed += soft(bass, a, BAR + 0.5, 0.030, 0.25, 0.9)
    up = [notes[0] * 2, notes[2] * 2, notes[1] * 2, notes[3] * 2]
    pat = [0, 1, 2, 3, 2, 1, 0, 1]
    for k, pi in enumerate(pat):
        ta = a + k * BEAT / 2
        if ta < 1.0 or ta >= DUR - 1.2: continue
        bed += pluck(up[pi], ta, 0.020 if k % 4 == 0 else 0.013)
bed *= np.clip(t / 1.2, 0, 1) * np.where(t > DUR - 1.8, np.clip((DUR - t) / 1.6, 0, 1), 1)
sfx = np.zeros(N)
sfx += tone(110, 0.15, 0.5, 8, 0.45, ((1, 1), (2, 0.2)))
for k in range(2, 6): sfx += tone(880 if k % 2 else 660, P(k)['s'] - 0.05, 0.3, 9, 0.12, ((1, 1), (2, .25)))
sfx += tone(392, P(5)['s'] + 0.2, 0.9, 5, 0.12, ((1, 1), (2, .25)))
sfx += np.sin(2*np.pi*np.cumsum(np.interp(t, [P(6)['s']-0.1, P(6)['s']+0.4], [260, 560]))/SR) * ((t >= P(6)['s']-0.1) & (t <= P(6)['s']+0.4)) * 0.06
for k in range(7, 13): sfx += tone(1175, P(k)['s'] - 0.08, 0.22, 11, 0.13, ((1, 1), (2, .3)))
for k in range(6): sfx += tone(1400, P(7)['s'] + 0.1 + k * 0.28, 0.05, 90, 0.10)
sfx += tone(740, P(9)['words'][5][1], 0.35, 8, 0.14, ((1, 1), (2, .25)))
sfx += tone(1000, P(12)['words'][5][1] - 0.1, 0.08, 70, 0.18) + tone(784, P(12)['words'][6][1], 0.35, 7, 0.15, ((1, 1), (2, .25)))
sfx += tone(523, P(13)['s'], 0.4, 7, 0.16, ((1, 1), (2, .2))) + tone(659, P(13)['words'][5][1], 0.5, 5, 0.16, ((1, 1), (2, .2))) + tone(392, P(13)['words'][5][1], 1.2, 4, 0.12) + tone(587, P(13)['words'][7][1], 1.0, 4, 0.10)

def stereo(x, pan=0.0, wide=0.0):
    d = np.roll(x, int(wide * SR)); L = x * (1 - pan) * .5 + d * .1; R = x * (1 + pan) * .5 + np.roll(x, 0) * .1; return np.stack([L, R], 1)
def lowpass(x, fc):
    a = np.exp(-2 * np.pi * fc / SR); y = np.zeros_like(x); s = 0.0
    for i in range(len(x)): s = (1 - a) * x[i] + a * s; y[i] = s
    return y
bed = lowpass(bed, 3200)
def write(path, x):
    x = np.clip(x, -1, 1); w = wave.open(path, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype('<i2').tobytes()); w.close()
os.makedirs(out, exist_ok=True)
VOX = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'ses', 'anlatim-analitik-duzeltilmis.wav')
raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', VOX, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'])
vox = np.frombuffer(raw, dtype='<f4').astype(np.float64)
vox = np.pad(vox[:N], (0, max(0, N - len(vox))))
ve = np.convolve(np.abs(vox), np.ones(int(0.12 * SR)) / int(0.12 * SR), 'same'); sp = (ve > 0.02).astype(float)
sp = np.convolve(sp, np.ones(int(0.25 * SR)) / int(0.25 * SR), 'same').clip(0, 1)   # konuşma maskesi (yumuşak)
vox *= 0.8 / max(1e-6, np.abs(vox).max())
duck_bed = 1 - 0.5 * sp; duck_sfx = 1 - 0.55 * sp
write(f'{out}/sfx.wav', stereo(sfx * 0.8 * duck_sfx, 0.0, 0.012) + np.stack([vox, vox], 1))
write(f'{out}/mix.wav', stereo(bed * 1.8 * duck_bed + sfx * 0.8 * duck_sfx, 0.0, 0.012) + np.stack([vox, vox], 1))
print('ses üretildi')
