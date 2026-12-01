"""Procedural music + SFX for مَفرَق videos. usage: python3 audio.py out/v1_sfx.json out/v1_audio.wav"""
import json, sys, wave
import numpy as np
SR = 44100
rng = np.random.default_rng(7)
spec = json.load(open(sys.argv[1])); dur = spec['dur']; N = int(dur * SR) + SR
t_all = np.arange(N) / SR

def env(n, a=.01, r=.3):
    e = np.ones(n); na = max(1, int(a * SR)); e[:na] = np.linspace(0, 1, na)
    e *= np.exp(-np.arange(n) / SR / r); return e
def lp(x, k):  # one-pole lowpass
    y = np.empty_like(x); acc = 0.
    for i in range(len(x)): acc += k * (x[i] - acc); y[i] = acc
    return y
def lp_fast(x, k):
    from itertools import accumulate
    return np.array(list(accumulate(x, lambda acc, v: acc + k * (v - acc))))
def noise(n): return rng.standard_normal(n)
def nf(m): return 440 * 2 ** ((m - 69) / 12)

out = np.zeros((N, 2))
def add(sig, t0, gain=1., pan=0.):
    i = int(t0 * SR); j = min(N, i + len(sig))
    if j <= i: return
    s = sig[:j - i] * gain
    out[i:j, 0] += s * (1 - pan) ** .5 * 1.0; out[i:j, 1] += s * (1 + pan) ** .5 * 1.0

# ---------------- music ----------------
bpm = 88; beat = 60 / bpm
mood = spec.get('mood', 'a')
prog = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]  # Am F C G
end_t = spec.get('end', dur - 6)
bar = beat * 4
nb = int(dur / bar) + 1
for b in range(nb):
    t0 = b * bar
    ch = prog[b % 4]
    if t0 >= end_t: ch = [[53, 57, 60, 64], [48, 52, 55, 59]][b % 2]  # warm resolve Fmaj7/Cmaj7
    n = int(bar * SR * 1.1); tt = np.arange(n) / SR
    pad = np.zeros(n)
    for m in ch:
        f = nf(m)
        for det in (-.12, .1):
            pad += np.sin(2 * np.pi * f * (1 + det / 100) * tt) * .5 + .18 * np.sin(2 * np.pi * 2 * f * tt)
    e = np.minimum(1, tt / .6) * np.minimum(1, (bar * 1.1 - tt) / .5).clip(0)
    add(pad * e * .045, t0, pan=0)
    # bass
    bn = int(bar * SR); bt = np.arange(bn) / SR
    add(np.sin(2 * np.pi * nf(ch[0] - 12) * bt) * np.minimum(1, bt / .05) * np.exp(-bt / 1.6) * .16, t0)
    # pluck arpeggio
    for k in range(8):
        m = ch[k % len(ch)] + (12 if k % 3 == 2 else 0)
        pn = int(.5 * SR); pt = np.arange(pn) / SR
        pl = (np.sin(2 * np.pi * nf(m + 12) * pt) + .3 * np.sin(2 * np.pi * nf(m + 24) * pt)) * np.exp(-pt / .18)
        add(pl * .05, t0 + k * beat / 2, pan=(-.4 if k % 2 else .4))
# drums (enter after 0.8s, stop at end hit)
nbeats = int(dur / beat)
for k in range(nbeats):
    tb = k * beat
    if tb < .8 or (end_t - .1 < tb < end_t + bar): continue
    kn = int(.35 * SR); kt = np.arange(kn) / SR
    kick = np.sin(2 * np.pi * (50 + 90 * np.exp(-kt / .03)) * kt) * np.exp(-kt / .16)
    if k % 2 == 0: add(kick * .5, tb)
    else:
        sn = noise(int(.2 * SR)) * env(int(.2 * SR), .001, .06); add(lp_fast(sn, .35) * .16, tb)
    hn = int(.06 * SR); hh = noise(hn) * env(hn, .001, .015); hh = hh - lp_fast(hh, .5)
    add(hh * .12, tb + beat / 2, pan=.3)

# ---------------- sfx ----------------
def sfx(k):
    if k == 'whoosh':
        n = int(.7 * SR); x = noise(n); tt = np.arange(n) / SR
        e = np.sin(np.pi * tt / .7) ** 2; return lp_fast(x, .08) * e * 1.4
    if k == 'swell':
        n = int(1.6 * SR); x = noise(n); tt = np.arange(n) / SR
        return lp_fast(x, .03) * (tt / 1.6) ** 2 * 2
    if k == 'pop':
        n = int(.12 * SR); tt = np.arange(n) / SR
        return np.sin(2 * np.pi * (300 + 500 * np.exp(-tt / .02)) * tt) * np.exp(-tt / .04) * .8
    if k == 'coin':
        n = int(.5 * SR); tt = np.arange(n) / SR
        return (np.sin(2 * np.pi * 1975 * tt) * np.exp(-tt / .12) * (tt > .05) + np.sin(2 * np.pi * 1318 * tt) * np.exp(-tt / .06) * (tt < .05)) * .35
    if k == 'ding' or k == 'chime':
        n = int(1.4 * SR); tt = np.arange(n) / SR
        fs = [1046, 1318, 1568] if k == 'chime' else [880, 1320]
        return sum(np.sin(2 * np.pi * f * tt) * np.exp(-tt / .5) for f in fs) * .22
    if k == 'tick':
        n = int(.08 * SR); x = noise(n) * np.exp(-np.arange(n) / SR / .01); return (x - lp_fast(x, .3)) * .9
    if k == 'thud':
        n = int(.5 * SR); tt = np.arange(n) / SR
        return np.sin(2 * np.pi * (45 + 60 * np.exp(-tt / .04)) * tt) * np.exp(-tt / .18) * .9
    if k == 'hit':
        n = int(2.5 * SR); tt = np.arange(n) / SR
        b = np.sin(2 * np.pi * (40 + 70 * np.exp(-tt / .05)) * tt) * np.exp(-tt / .5)
        return b * .9 + lp_fast(noise(n), .05) * np.exp(-tt / .4) * .5
    if k == 'paper':
        n = int(.25 * SR); x = noise(n) * env(n, .01, .06); return (x - lp_fast(x, .2)) * .25
    if k == 'alarm':
        n = int(1.2 * SR); tt = np.arange(n) / SR
        return np.sign(np.sin(2 * np.pi * 1200 * tt)) * (np.sin(2 * np.pi * 8 * tt) > 0) * .08
    if k == 'thunk':
        n = int(.3 * SR); tt = np.arange(n) / SR
        return (np.sin(2 * np.pi * 140 * tt) * np.exp(-tt / .05) + lp_fast(noise(n), .2) * np.exp(-tt / .03)) * .7
    if k == 'glitch':
        n = int(.3 * SR); return np.sign(noise(n)) * (np.arange(n) % 900 < 400) * .05
    return np.zeros(10)
for s in spec['sfx']: add(sfx(s['k']), s['t'], gain=s.get('g', 1.), pan=s.get('p', 0.))

out = out[:int(dur * SR)]
fo = int(.5 * SR); out[-fo:] *= np.linspace(1, 0, fo)[:, None]
fi = int(.05 * SR); out[:fi] *= np.linspace(0, 1, fi)[:, None]
out = np.tanh(out * 1.2)
out /= np.abs(out).max() / .89
with wave.open(sys.argv[2], 'w') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((out * 32767).astype('<i2').tobytes())
print('audio ok', dur)
