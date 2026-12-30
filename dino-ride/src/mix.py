# 공개 자료(PD/CC0) 동물 녹음을 늦추고 겹쳐 공룡 울음을 만든다
import numpy as np,subprocess,os,sys
SR=44100; C={}
def ld(f):
    if f not in C: C[f]=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
    return C[f]
def env(x,w=.03):
    n=int(w*SR); return np.sqrt(np.convolve(x*x,np.ones(n)/n,'same'))
def seg(f,n=6,mn=.4,gap=.18,th=.16):
    x=ld(f); e=env(x)[::441]; on=e>th*np.percentile(e,99); out=[]; i=0; g=int(gap*100)
    while i<len(on):
        if on[i]:
            j=i; z=0
            while j<len(on) and z<g: z=0 if on[j] else z+1; j+=1
            a,b=max(0,i-3),j-z+8
            if (b-a)/100>=mn: out.append((e[a:b].mean(),a/100,b/100))
            i=j
        else: i+=1
    out.sort(reverse=True); return [(a,b) for _,a,b in out[:n]]
def cut(f,a,b,rate=1,lo=30,hi=9000,mx=3):
    x=ld(f)[int(a*SR):int(b*SR)]; n=int(len(x)/rate); y=np.interp(np.arange(n)*rate,np.arange(len(x)),x)[:int(mx*SR)]
    S=np.fft.rfft(y,len(y)+SR); q=np.fft.rfftfreq(len(y)+SR,1/SR); S*=1/np.sqrt(1+(lo/np.maximum(q,1))**6)/np.sqrt(1+(q/hi)**6); y=np.fft.irfft(S)[:len(y)]
    k=int(.012*SR); r=min(int(.18*SR),len(y)//3); y[:k]*=np.linspace(0,1,k); y[-r:]*=np.linspace(1,0,r)**1.5; return y/(np.abs(y).max()+1e-9)
def mix(*L):
    n=max(int(o*SR)+len(x) for x,g,o in L); y=np.zeros(n)
    for x,g,o in L: y[int(o*SR):int(o*SR)+len(x)]+=x*g
    return y
def room(y,w=.18,d=.9): # 넓은 골짜기 울림
    n=int(d*SR); r=np.random.default_rng(3).standard_normal(n)*np.exp(-np.arange(n)/SR*6); r=np.convolve(r,np.ones(9)/9,'same'); r/=np.sqrt((r*r).sum()); m=len(y)+n; z=np.fft.irfft(np.fft.rfft(y,m)*np.fft.rfft(r,m),m); o=np.concatenate([y,np.zeros(n)]); return o+z[:len(o)]*w
def drive(y,k): return np.tanh(y*k)/np.tanh(k)
def save(n,y,lv=.13):
    y=y/np.abs(y).max(); e=env(y,.05); y=y*(lv/np.percentile(e[e>.02],75)); y=np.tanh(y*1.1); y*=min(1,.95/np.abs(y).max()); y=y.astype(np.float32); k=int(.1*SR); y[-k:]*=np.linspace(1,0,k)
    subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','96k',f'out/{n}.mp3'],input=y.tobytes()); print(n,round(len(y)/SR,2))
AL,A2,EL,LI,BI,CO,HE,PE,GO,CR,GU,WH='Alligatorbellow1.ogg','27alligator2bellow.ogg','Elephant_voice_-_trumpeting.ogg','Lion_raring-sound1TamilNadu178.ogg','Bison.wav','Cow_in_Antefasy.wav','Great_Blue_Heron.ogg','Pavo_cristatus_(call).ogg','Gobbler.ogg','Yellowstone_sound_library_-_Sandhill_Crane_-_001.mp3','Gull_2.ogg','Humpback_whale_wheezeblow.ogg'
if __name__=='__main__':
    os.makedirs('out',exist_ok=True)
    for f in [AL,A2,EL,LI,BI,CO,HE,PE,GO,CR,GU,WH]: print(f[:24],[(round(a,1),round(b,1)) for a,b in seg(f)])
    s={f:seg(f) for f in [AL,A2,EL,LI,BI,CO,HE,PE,GO,CR,GU,WH]}; g=lambda f,i:s[f][i%len(s[f])]
    for i in range(3): # 티라노·스피노: 악어 저음 + 사자 + 늦춘 코끼리
        save(f'rex{i+1}',room(drive(mix((cut(AL,*g(AL,i),.7,28,1500,2.4),.9,0),(cut(LI,*g(LI,i),.72,40,3000,2.4),.8,.05),(cut(EL,*g(EL,0),[.55,.62,.5][i],90,4200,2.3),.55,.12)),1.8),.25),.2)
    # 티라노(왕): 낮게 으르렁거리다 숨을 모아 터뜨리고, 골짜기에 메아리가 돌아온다
    for i in range(3):
        G,Rr,E0=[(14.2,17.3),(1.2,4.3),(7.3,11.4)][i],[.5,.46,.54][i],g(EL,0); T0=[1.15,1.35,1.0][i]
        lo=cut(AL,*G,Rr,24,900,T0+.9); lo*=np.linspace(.25,1,len(lo))**1.4
        gr=cut(LI,*g(LI,0),[.5,.46,.55][i],35,2200,T0+.4); gr*=np.linspace(.1,1,len(gr))**1.6
        a1=cut(AL,*[(1.2,4.3),(14.2,17.3),(1.2,4.3)][i],.62,28,1800,3.4); l1=cut(LI,*g(LI,1),.6,40,4200,3.2); l2=cut(LI,*g(LI,0),.78,60,5200,2.2); e1=cut(EL,*E0,[.42,.38,.46][i],80,5200,2.8); e2=cut(EL,*E0,[.63,.57,.7][i],140,6500,1.7)
        n=int(3.3*SR); t=np.arange(n)/SR; f0=[52,47,56][i]*(1+.5*np.exp(-((t-.45)/.5)**2)-.22*t/3.3); ph=2*np.pi*np.cumsum(f0)/SR; fl=.62+.38*np.sin(2*np.pi*23*t+1.5*np.sin(2*np.pi*3.1*t)); sub=(np.sin(ph)+.8*np.sin(2*ph)+.55*np.sin(3*ph)+.4*np.sin(4*ph))*fl*np.clip(t/.12,0,1)*np.clip((3.3-t)/1.5,0,1)**1.3/2
        body=drive(mix((lo,.42,0),(gr,.3,.1),(a1,.95,T0),(l1,.8,T0+.02),(l2,.5,T0+.1),(e1,.85,T0+.06),(e2,.75,T0+.22),(sub,.75,T0)),2.6)
        y=room(body,.34,2.2); far=np.interp(np.arange(len(body)),np.arange(len(body)),body); k=np.ones(60)/60; far=np.convolve(far,k,'same')
        save(f'king{i+1}',mix((y,1,0),(far,.16,.85),(far,.08,1.6)),.27)
    for i in range(3): save(f'trike{i+1}',room(mix((cut(BI,*g(BI,i),.78,35,2600,1.8),1,0),(cut(CO,*g(CO,0),[.62,.7,.56][i],50,2200,1.8),.4,.05)),.12))
    for i in range(3): save(f'long{i+1}',room(mix((cut(EL,*g(EL,0),[.36,.42,.32][i],40,1500,3.4),.8,0),(cut(A2,*g(A2,i),.6,28,700,3),.5,.1)),.3))
    # 파라사우롤로푸스: 긴 볏이 울리는 나팔. 두루미 소리를 낮추고 관 울림을 더한다
    for i in range(3):
        x=cut(CR,*g(CR,i),[.42,.38,.46][i],60,1500,2.2); d=int(SR/[92,84,100][i]); y=np.concatenate([x,np.zeros(SR//3)]); 
        for n in range(d,len(y)): y[n]+=y[n-d]*.0
        n=len(y); t=np.arange(n)/SR; e=env(np.concatenate([x,np.zeros(SR//3)]),.06); e/=e.max(); f0=[123,110,139][i]*(1+.05*np.sin(np.pi*np.clip(t/1.6,0,1))+.006*np.sin(2*np.pi*5.2*t)); ph=2*np.pi*np.cumsum(f0)/SR; h=sum(np.sin(ph*k)*a for k,a in((1,1),(2,.7),(3,.75),(4,.35),(5,.3),(6,.12),(7,.1)))/2.6; swell=np.clip(t/.18,0,1)*np.clip((1.75-t)/.5,0,1)**1.2; L=int(1.8*SR); save(f'horn{i+1}',room(mix((x,.55,0),((h*swell)[:L],.75,0)),.3))
    for i in range(3): save(f'raptor{i+1}',room(mix((cut(HE,*g(HE,i),.85,150,7000,1.2),.9,0),(cut(PE,*g(PE,i),.75,200,6000,1.2),.45,.05)),.1),.1)
    for i in range(3): save(f'chirp{i+1}',room(cut(GO if i else GU,*(g(GO,i) if i else g(GU,0)),[1.5,1.35,1.6][i],200,8000,.9),.08),.08)
    for i in range(3): save(f'ptero{i+1}',room(mix((cut(CR,*g(CR,i),.8,120,6000,1.6),.8,0),(cut(GU,*g(GU,i),.6,150,5000,1.4),.6,.08)),.22),.1)
    for i in range(3): save(f'sea{i+1}',room(cut(WH,*g(WH,i),1,60,3500,2.6),.45),.1)
    for i in range(2): save(f'mosa{i+1}',room(drive(mix((cut(AL,*g(AL,i+1),.55,25,900,2.6),1,0),(cut(WH,*g(WH,i+2),.6,50,1500,2.6),.6,.1)),1.5),.45),.16)
    for i in range(2): save(f'me{i+1}',room(drive(mix((cut(LI,*g(LI,i),1.15,70,5000,1.1),.8,0),(cut(EL,*g(EL,0),[.95,.85][i],150,6000,1.1),.6,.04)),1.6),.2),.16)
