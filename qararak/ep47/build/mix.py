import numpy as np,wave,json
SR=44100;T=json.load(open('tl.json'));IN=T['IN'];D=T['DUR'];ws=T['ws']
exec(open('/home/user/intro/sfx.py').read().split("V=sys.argv")[0].replace('import numpy as np,wave,sys',''))
def buzz(d=.6):n=int(d*SR);t=np.arange(n)/SR;return np.sin(2*np.pi*180*t)*(np.sin(2*np.pi*25*t)>0)*env(n,.01,.3)*.4
def clock(d):n=int(d*SR);o=np.zeros(n);[o.__setitem__(slice(int(i*SR),int(i*SR)+int(.06*SR)),tick(2200 if int(i*2)%2 else 1600)[:int(.06*SR)]) for i in np.arange(0,d-.1,.5)];return o
out=np.zeros(int((D+1)*SR))
def at(t,s,g=1):i=int(t*SR);out[i:i+len(s)]+=s[:len(out)-i]*g
dr=drone(D);
# duck drone during silence
a,b=int((IN+ws[23])*SR),int((IN+ws[26])*SR);dr[a:b]*=.15
at(0,dr,1.2)
for c in [.10,.28,.44,.61,.75,1.21,1.36]:at(c-.06,whoosh(.12,True),.45);at(c,tick(900),.5)
at(.75,whoosh(.2),.5);at(2.3,whoosh(.25),.7);at(2.4,boom(.6,70),.6);at(2.75,ding(),.6)
for k in T['KN']:at(IN+k,knock(),1.3)
for s in T['SC'][2:]:at(IN+s-.2,whoosh(.25),.45)
for hb in np.arange(IN+ws[23],IN+ws[33],.85):at(hb,heart(),.7)
at(IN+ws[32],boom(.8,55),.6)
at(IN+T['SC'][5],buzz(),.8);at(IN+T['SC'][5]+.7,buzz(),.8)
at(IN+ws[47]-.05,ding(),.8);at(IN+ws[55],boom(1.0,45),1.1)
at(IN+T['CARD0']-.8,riser(.8),.8);at(IN+T['CARD0'],boom(.8,60),.9);at(IN+T['CARD0'],clock(T['END']-T['CARD0']),.7)
out=out[:int(D*SR)];out=out/np.max(np.abs(out))*.8
w=wave.open('sfx.wav','w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype(np.int16).tobytes());w.close()
