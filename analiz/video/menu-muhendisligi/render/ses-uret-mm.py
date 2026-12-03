#!/usr/bin/env python3
"""QR Masa Reels sesi — yalnız numpy sentezi (telifsiz). Çıktı: ham wav'lar (bed.wav, sfx.wav). Anlatım/telaffuz YOK."""
import numpy as np, json, subprocess, sys, os, wave
SR = 48000; DUR = 40.5; N = int(SR * DUR)
out = sys.argv[1] if len(sys.argv) > 1 else '.'
TL = json.loads(subprocess.check_output(['node', '-e', "console.log(JSON.stringify(require('../timeline-mm.js')))"], cwd=os.path.dirname(os.path.abspath(__file__))))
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
bed += pad([110, 164.8], 0, 3.9, 0.024, 0.001, 0.25)
bed += pad([110, 116.5, 164.8], sc[2]['t0'], sc[2]['t1'] + 0.4, 0.045, 0.002, 0.3)       # merak/gerilim
bed += pad([146.8, 220, 293.7], sc[3]['t0'], sc[3]['t1'] + 0.3, 0.04, 0.001, 0.2)         # çözüm başlıyor
bed += pad([196, 246.9, 293.7, 392], sc[4]['t0'], sc[4]['t1'] + 0.4, 0.04, 0.0005, 0.12)  # dört grup: açık
bed += pad([220, 277.2, 329.6], sc[6]['t0'], sc[6]['t1'] + 0.4, 0.04, 0.0003, 0.08)       # sakin
bed += pad([196, 293.7, 392], sc[7]['t0'], DUR - 0.1, 0.05, 0.0, 0.05) * np.where(t > DUR - 1.0, np.clip((DUR - t) / 0.9, 0, 1), 1)
for k in np.arange(8.2, 15.6, 0.5): bed += noise_burst(k, 0.05, 0.5, 70, 0.010)
sfx = np.zeros(N)
sfx += tone(95, 0.0, 0.45, 9, 0.8, ((1, 1), (2, 0.25))) + noise_burst(0.0, 0.08, 0.4, 40, 0.12)   # zam vuruşu
for a_ in (3.95, 5.8): sfx += np.sin(2*np.pi*np.cumsum(np.interp(t, [a_, a_+0.9], [260, 520]))/SR) * ((t >= a_) & (t <= a_+0.9)) * 0.08   # çubuk dolumu
sfx += tone(740, 9.5, 0.4, 7, 0.25, ((1, 1), (2, .3)))                                         # yeni fiyat
for a_ in (12.1, 12.55, 13.0): sfx += tone(1200, a_, 0.08, 60, 0.18) + tone(1800, a_ + 0.05, 0.08, 60, 0.12)   # yeniden hesap
for k, b_ in enumerate(TL['boxes']): sfx += tone([523.3, 587.3, 659.3, 392.0][k], b_['a'], 0.5, 6, 0.26, ((1, 1), (2, .2), (3, .08)))  # 4 kutu: ayırt edilebilir
for tp in TL['tips']: sfx += tone(1400, tp['a'], 0.05, 90, 0.2) + noise_burst(tp['a'], 0.006, 0.7, 400, 0.04)
for s_ in TL['seg']: sfx += tone(900, s_['a'], 0.05, 90, 0.2)
sfx += tone(659.3, 37.4, 0.4, 7, 0.22, ((1, 1), (2, .2))) + tone(880, 37.5, 0.5, 6, 0.2, ((1, 1), (2, .2)))          # sütlaç öne çıkar
sfx += tone(392, sc[7]['t0'] + 0.1, 0.8, 5, 0.12) + tone(587, sc[7]['t0'] + 0.1, 0.8, 5, 0.08)
def stereo(x, pan=0.0, wide=0.0):
    d = np.roll(x, int(wide * SR)); L = x * (1 - pan) * .5 + d * .1; R = x * (1 + pan) * .5 + np.roll(x, 0) * .1; return np.stack([L, R], 1)
def lowpass(x, fc):
    a = np.exp(-2 * np.pi * fc / SR); y = np.zeros_like(x); s = 0.0
    for i in range(len(x)): s = (1 - a) * x[i] + a * s; y[i] = s
    return y
bed = lowpass(bed, 2200)
def write(path, x):
    x = np.clip(x, -1, 1); w = wave.open(path, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype('<i2').tobytes()); w.close()
os.makedirs(out, exist_ok=True)
VOX = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'ses', 'anlatim-gozde.mp3')
raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', VOX, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'])
vox = np.frombuffer(raw, dtype='<f4').astype(np.float64); vox = np.pad(vox[:N], (0, max(0, N - len(vox))))
ve = np.convolve(np.abs(vox), np.ones(int(0.12 * SR)) / int(0.12 * SR), 'same'); sp = (ve > 0.02).astype(float)
sp = np.convolve(sp, np.ones(int(0.25 * SR)) / int(0.25 * SR), 'same').clip(0, 1)   # konuşma maskesi (yumuşak)
vox *= 0.8 / max(1e-6, np.abs(vox).max())
duck_bed = 1 - 0.75 * sp; duck_sfx = 1 - 0.55 * sp
write(f'{out}/sfx.wav', stereo(sfx * 0.8 * duck_sfx, 0.0, 0.012) + np.stack([vox, vox], 1))
write(f'{out}/mix.wav', stereo(bed * 0.9 * duck_bed + sfx * 0.8 * duck_sfx, 0.0, 0.012) + np.stack([vox, vox], 1))
print('ses üretildi')
