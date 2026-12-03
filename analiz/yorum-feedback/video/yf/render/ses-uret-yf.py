#!/usr/bin/env python3
"""QR Masa Reels sesi — yalnız numpy sentezi (telifsiz). Çıktı: ham wav'lar (bed.wav, sfx.wav). Anlatım/telaffuz YOK."""
import numpy as np, json, subprocess, sys, os, wave
SR = 48000; DUR = 50.7; N = int(SR * DUR)
out = sys.argv[1] if len(sys.argv) > 1 else '.'
TL = json.loads(subprocess.check_output(['node', '-e', "console.log(JSON.stringify(require('../timeline-yf.js')))"], cwd=os.path.dirname(os.path.abspath(__file__))))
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
sc = {s['id']: s for s in TL['scenes']}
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
sfx += tone(110, 0.05, 0.5, 8, 0.5, ((1, 1), (2, 0.2)))                                     # kanca: yumuşak alçak vuruş
sfx += np.sin(2*np.pi*np.cumsum(np.interp(t, [0.2, 1.2], [260, 520]))/SR) * ((t >= 0.2) & (t <= 1.2)) * 0.07   # çubuklar dolar
sfx += tone(660, 6.0, 0.35, 8, 0.2, ((1, 1), (2, .2)))                                       # halka: eski puanlar
sfx += tone(880, 11.5, 0.3, 9, 0.2, ((1, 1), (2, .3))) + tone(1175, 12.4, 0.3, 9, 0.2, ((1, 1), (2, .3)))   # yemek / hizmet onayı
sfx += tone(330, 16.15, 0.5, 6, 0.22, ((1, 1), (2, .25)))                                    # soru
sfx += tone(784, 17.5, 0.5, 6, 0.2, ((1, 1), (2, .2), (3, .08)))                              # form belirir
sfx += np.sin(2*np.pi*np.cumsum(np.interp(t, [20.45, 20.75], [180, 360]))/SR) * ((t >= 20.45) & (t <= 20.75)) * 0.07   # perde
for k, a_ in enumerate(TL['rings']): sfx += tone([523.3, 587.3, 659.3, 698.5, 784.0][k], a_, 0.4, 7, 0.22, ((1, 1), (2, .2), (3, .06)))   # kriterler
for k in range(4): sfx += tone(1400, 31.6 + k * 0.15, 0.05, 90, 0.2) + noise_burst(31.6 + k * 0.15, 0.006, 0.7, 400, 0.04)  # istatistik kartları
sfx += tone(1000, 33.55, 0.08, 70, 0.22) + tone(740, 34.05, 0.4, 7, 0.2, ((1, 1), (2, .25)))   # dokunuş, kart açılır
sfx += tone(900, 34.85, 0.05, 90, 0.12) + tone(1000, 35.45, 0.05, 90, 0.12) + tone(880, 36.2, 0.3, 8, 0.2, ((1, 1), (2, .3))) + tone(1175, 36.35, 0.3, 8, 0.16, ((1, 1), (2, .3)))  # durum adımları, çözüldü
for k in range(5): sfx += tone(900 + 60 * k, 38.1 + k * 0.3, 0.05, 90, 0.12)                    # analiz satırları
sfx += tone(294, 41.0, 0.6, 5, 0.2, ((1, 1), (2, .25)))                                       # uyarı (yumuşak)
sfx += np.sin(2*np.pi*np.cumsum(np.interp(t, [45.4, 50.0], [260, 700]))/SR) * ((t >= 45.4) & (t <= 50.0)) * 0.04   # puan yükselir
sfx += tone(392, 48.2, 1.2, 4, 0.14) + tone(587, 48.2, 1.2, 4, 0.1) + tone(784, 49.5, 1.0, 4, 0.1)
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
VOX = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'ses', 'anlatim-yorum-v7.mp3')
raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', VOX, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'])
vox = np.frombuffer(raw, dtype='<f4').astype(np.float64)
segs = []; prev = 0
for g, d in TL['gaps']:
    i = int(g * SR); segs.append(vox[prev:i]); segs.append(np.zeros(int(d * SR))); prev = i
segs.append(vox[prev:]); vox = np.concatenate(segs); vox = np.pad(vox[:N], (0, max(0, N - len(vox))))
ve = np.convolve(np.abs(vox), np.ones(int(0.12 * SR)) / int(0.12 * SR), 'same'); sp = (ve > 0.02).astype(float)
sp = np.convolve(sp, np.ones(int(0.25 * SR)) / int(0.25 * SR), 'same').clip(0, 1)   # konuşma maskesi (yumuşak)
vox *= 0.8 / max(1e-6, np.abs(vox).max())
duck_bed = 1 - 0.5 * sp; duck_sfx = 1 - 0.55 * sp
write(f'{out}/sfx.wav', stereo(sfx * 0.8 * duck_sfx, 0.0, 0.012) + np.stack([vox, vox], 1))
write(f'{out}/mix.wav', stereo(bed * 1.8 * duck_bed + sfx * 0.8 * duck_sfx, 0.0, 0.012) + np.stack([vox, vox], 1))
print('ses üretildi')
