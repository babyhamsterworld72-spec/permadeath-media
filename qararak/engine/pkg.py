# usage: python3 pkg.py NN  (reads ../epNN/pkg.json) -> ../epNN/PACKAGE.md
import json,sys,subprocess
N=sys.argv[1];D=f'../ep{N}';J=json.load(open(f'{D}/pkg.json'))
dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{D}/ep{N}_final.mp4'],capture_output=True,text=True).stdout or 0)
md=f"""# قرارك · «{J['title']}» (قصة كاملة لحالها)

## الفكرة
{J['idea']}
- **A:** {J['A']}
- **B:** {J['B']}
- **المدة:** {dur:.0f} ثانية. أول فريم: {J['frame0']}
- **قانون المحفظة:** {J['law']}

## الملفات
- `ep{N}_final.mp4`: يوتيوب وتيك توك (1080×1920)
- `ep{N}_ig_cover.mp4`: نسخة إنستغرام، الغلاف أول فريم
- `cover.png`: الغلاف
- `ep{N}_replies_100.html` / `.txt`: 100 رد جاهز للنسخ
- الصوت: ElevenLabs · Tareq Alharbi · eleven_v4 (مسرّع 1.05)، الصوت واضح فوق الخلفية

## يوتيوب شورتس
**العنوان:** {J['yt_title']}
**الوصف:** {J['yt_desc']}

## إنستغرام (الكابشن)
{J['ig']}

**تعليق مثبّت (أول 5 دقائق):** {J.get('pin','جماعة A لايك هنا ❤️ وجماعة B ردّوا تحت 👇')}

## تيك توك
{J['tt']}

## وقت النشر
{J['when']}

## Cover prompt (English)
{J['cover']}
Negative prompt: photorealistic, 3D render, realistic human faces, brand logos, extra fingers, misspelled or broken Arabic letters, Latin text other than A and B, watermark, blurry, low contrast, cluttered background, gore.
"""
open(f'{D}/PACKAGE.md','w').write(md);print('pkg ok',N,round(dur,1))
