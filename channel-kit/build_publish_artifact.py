"""Builds publish/index.html: the 12 finished videos packaged for the Psychology of Power channel,
plus the channel audit and the not-yet-made videos. Data comes from Unchased_12_Videos_Publish_Kit.html."""
import json, os, re, datetime

H = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(H, 'Unchased_12_Videos_Publish_Kit.html'), encoding='utf-8').read()
D = json.loads(re.search(r'id="data">(.*?)</script>', src, re.S).group(1))

# Final English title per video: short enough to read on a phone, built on the forms that already win on this channel.
TITLE = {
 '01': 'The Psychology of Men Who Let Her Go (And Never Look Back)',
 '02': 'Why She Notices You the Moment You Stop Chasing',
 '03': 'Why More Men Are Quietly Choosing to Stay Single',
 '04': 'The Psychology of Men Who Never Beg for Love',
 '05': '7 Signs Someone No Longer Wants You in Their Life',
 '06': '6 Signs You\'re More Attractive Than You Think',
 '07': '5 Silent Behaviors That Make People Regret Hurting You',
 '08': 'Why Women Act Weird Around You (But Never Approach)',
 '09': '7 Traits of a Rare Man (Most Men Never Build Them)',
 '10': 'When Someone Hurts You and Acts Like Nothing Happened',
 '11': '8 Small Habits That Quietly Cost You Respect',
 '12': '7 Signs Someone Is Testing How Weak You Are',
}
WHY = {
 '01': 'نفس صيغة أفضل شورت عندك في هذا الموضوع (The Psychology of Men Who Let Women Go، أداء 7.4 أضعاف المعتاد)، وصيغة فيديو حقق 629 ألف مشاهدة عند قناة صغيرة.',
 '02': 'وعد بتفسير تجربة عاشها كل رجل. يرتبط بشورت عندك (Why Being Too Available Kills Attraction).',
 '03': 'ظاهرة يعيشها ملايين الرجال، والتعليقات فيها كثيرة لأن لكل واحد قصته.',
 '04': 'يكمل خط "الهدوء قوة" الذي نجح عندك: Calm People Run The Room حقق 8.8 أضعاف المعتاد.',
 '05': 'اختصرت العنوان الأصلي الطويل حتى لا يُقطع على الهاتف، وأبقيت الرقم 7 في البداية.',
 '06': 'حذفت كلمة (Men) لأن قناتك ليست موجهة للرجال وحدهم في الشورتس، والعنوان يعمل للجميع.',
 '07': 'صيغة فيديو حقق 469 ألف مشاهدة، وموضوع قريب من شورتس الاحترام الناجحة عندك.',
 '08': 'صيغة فيديو حقق 381 ألف مشاهدة. القوسان يضيفان فضولًا بدون كذب.',
 '09': 'فيديو أصلي بهذه الفكرة حقق 208 آلاف مشاهدة.',
 '10': 'اختصرت العنوان الأصلي (كان أطول من 70 حرفًا) ليظهر كاملًا.',
 '11': 'صيغة "عادات صغيرة تكلفك" ناجحة جدًا في مجال الاحترام والقوة.',
 '12': 'موضوع الضعف والاحترام هو أقوى موضوع عندك: Disrespects You in Public حقق 12 ضعفًا.',
}

def fix_desc(t, vid):
    t = t.replace(t.split('\n', 1)[0], TITLE[vid], 1)
    t = t.replace('🔔 Subscribe to Unchased for the psychology of men who stopped chasing.',
                  '🔔 Subscribe to Psychology of Power for calm, research-based psychology: respect, attraction, boundaries and the quiet kind of strength.')
    t = t.replace('#Unchased', '#PsychologyOfPower')
    return t

def fix_tags(t):
    t = re.sub(r',\s*unchased\b', '', t)
    return t + ', psychology of power'

# publish order: strongest match to what already works on the channel first
ORDER = ['04', '01', '12', '07', '11', '02', '09', '05', '10', '08', '06', '03']
start = datetime.date(2026, 12, 22)  # Tuesday
slots = []
d = start
while len(slots) < 12:
    if d.weekday() in (1, 3, 5): slots.append(d)
    d += datetime.timedelta(days=1)
AR_DAYS = ['الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت', 'الأحد']
AR_MON = {12: 'ديسمبر', 1: 'يناير', 2: 'فبراير'}

vids = []
for v in D['v']:
    vid = v['id']
    sc = v['scenes']
    pin = sc[-2]['vo'] if len(sc) > 1 else ''
    i = ORDER.index(vid); day = slots[i]
    best = [t for t in v['thumbs'] if t.get('url')]
    vids.append({
        'id': vid, 'title': TITLE[vid], 'why': WHY[vid],
        'alts': [t for t in v['titles'] if t != TITLE[vid]][:2],
        'dur': f"{int(v['dur'] // 60)}:{int(v['dur'] % 60):02d}",
        'desc': fix_desc(v['desc'], vid), 'tags': fix_tags(v['tags']),
        'pin': pin + ' 👇',
        'thumbs': [{'k': t['k'], 'overlay': t['overlay'], 'accent': t['accent'], 'url': t.get('url', ''), 'ar': t['ar']} for t in v['thumbs']],
        'es_title': v['es_title'], 'es_desc': v['es_desc'].replace('Suscríbete a Unchased: psicología para hombres que dejaron de perseguir.', 'Suscríbete a Psychology of Power: psicología con calma, basada en estudios.').replace('#Unchased', '#PsychologyOfPower'),
        'file': v['files']['video'], 'dub': v['files']['dub'],
        'order': i + 1, 'date': f"{AR_DAYS[day.weekday()]} {day.day} {AR_MON[day.month]}",
    })
vids.sort(key=lambda x: x['order'])

NEXT = [
 ('Why the Person Who Cares Less Always Has the Power', 'The Person Who Cares Less Has the Power', '1.2 ألف', '15×'),
 ('How Calm People Handle Disrespect in Public', 'When Someone Disrespects You in Public', '1.2 ألف', '12×'),
 ('Why Calm People Win Arguments Without Raising Their Voice', 'Do This When Someone Raises Their Voice', '964', '10×'),
 ('The Psychology of Quiet Confidence: Why Calm People Are Feared', 'Psychology of Dominance: Why Calm People Run The Room', '1.8 ألف', '8.8×'),
 ('Why You Can\'t Stop Thinking About Someone (Psychology Explained)', 'Why You Can\'t Stop Thinking About Them', '562', '5.1×'),
 ('The Psychology of Mysterious People', 'Why Mystery Is So Attractive', '1 ألف', '3.5×'),
 ('7 Calm Conversation Tricks Psychologists Use', 'The Mirror Technique: Win Any Conversation', '406', '3×'),
 ('The Childhood of People Who Became Too Independent', 'Why People Who Prefer Being Alone Often Had This Childhood', '1 ألف', '2.6×'),
]

tpl = open(os.path.join(H, 'publish_template.html'), encoding='utf-8').read()
html = tpl.replace('/*DATA*/', 'const V=' + json.dumps(vids, ensure_ascii=False) + ';const N=' + json.dumps(NEXT, ensure_ascii=False) + ';')
os.makedirs(os.path.join(H, 'publish'), exist_ok=True)
open(os.path.join(H, 'publish', 'index.html'), 'w', encoding='utf-8').write(html)
print('ok', len(html) // 1024, 'KB')
