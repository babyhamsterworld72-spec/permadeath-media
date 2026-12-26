# ship.py NN..: copy finished videos + covers to the project folder
import re,glob,shutil,sys,os
T={}
for f in glob.glob('/home/user/permadeath-media/qararak/plan30/eps/*.js'):
    for n,d,t in re.findall(r"^EPS\[(\d+)\]=\{date:'([^']*)',title:'([^']*)'",open(f).read(),re.M):T[int(n)]=(d,t)
for n in map(int,sys.argv[1:]):
    d,t=T[n];o=f'/mnt/project-files/plan30/week{(n-1)//7+1 if n<29 else 5}';os.makedirs(o,exist_ok=True)
    name=f"{n:02d} - "+re.sub(r'[…؟!:/«»]+',' ',t).replace('  ',' ').strip()
    shutil.copyfile(f'/tmp/p30/{n:02d}/novoice.mp4',f'{o}/{name}.mp4');shutil.copyfile(f'/tmp/p30/{n:02d}/cover.jpg',f'{o}/{name} - غلاف.jpg')
    print(f'{o}/{name}.mp4',os.path.getsize(f'{o}/{name}.mp4')==os.path.getsize(f'/tmp/p30/{n:02d}/novoice.mp4'))
