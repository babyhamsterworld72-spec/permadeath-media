(async()=>{
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const [,, v, mode, ...rest] = process.argv;
const dir = __dirname + '/';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('console', m => console.log('PAGE:', m.text())); p.on('pageerror', e => console.log('ERR:', e.message));
await p.goto('file://' + dir + 'page.html?v=' + v); await p.evaluate(() => window.ready);
if (mode === 'stills') {
  fs.mkdirSync(dir + 'stills', { recursive: true });
  for (const t of rest) { const d = await p.evaluate(t => grab(+t, .9), t); fs.writeFileSync(`${dir}stills/${v}_${t}.jpg`, Buffer.from(d.split(',')[1], 'base64')); }
} else {
  const dur = await p.evaluate(() => DUR), fps = 30, n = Math.round(dur * fps);
  fs.mkdirSync(dir + 'out', { recursive: true });
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', `${dir}out/${v}_video.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < n; i++) { const d = await p.evaluate(t => grab(t), i / fps); if (!ff.stdin.write(Buffer.from(d.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r)); if (i % 90 == 0) console.log(v, i, '/', n); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  fs.writeFileSync(`${dir}out/${v}_sfx.json`, JSON.stringify(await p.evaluate(() => ({ dur: DUR, sfx: SFX, mood: window.MOOD || 'a', end: window.END }))));
}
await b.close();
})();
