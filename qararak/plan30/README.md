# plan30: 30 Shorts (Dec 27 – Jan 25) in the wallet-reel style

- `eps/w1..w4.js`: scripts + scenes per episode (`EPS[n]`). `W.js`: scene library. `engine.js`: stick-man engine.
- `python3 build.py sheet NN` (contact sheet), `shots NN 1.2,cover`, `render NN` → `/tmp/p30/NN/novoice.mp4` + `cover.jpg`. `./q.sh 1 2 3 …` renders 3 at a time. `python3 ship.py NN…` copies to the project folder.
- Voice: record `lines` (without `*`), save word timings as `vo/NN.json` (`{lines:[{id,text,start,end,words:[{w,s,e}]}],duration}`, one entry per script line, same words split on spaces), then render again. Scenes re-time themselves. Mux the voice with the chain in `qararak/engine/finish.sh`.
- Needs `pip install scipy numpy`, ffmpeg, Playwright.

## Pages (pub/)
`node pub/lines.js && python3 pub/mk.py` builds out/pub (videos + publishing packages) and out/voice (ElevenLabs scripts). Text sources: pub/p1-p3.txt, pub/pools.json.
