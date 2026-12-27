# make clips: synth candidates -> ASR check -> keep best
import json,re,sys,os,subprocess,numpy as np,hashlib,random
from vt import *
part,parts=int(sys.argv[1]),int(sys.argv[2])
R=[("ng'ombe","[[ŋˈombe]]"),("Ng'ombe","[[ŋˈombe]]"),("Till number","Til namba"),("customer","kastoma"),("fresh","freshi"),("cash","keshi"),("location","lokesheni"),("avocado","avokado"),("boss","bosi"),("M-Pesa","empesa"),("Aii","Ai"),("Haha","Ha ha"),("Mmm, ",""),("Alex","Aleksi"),("Deposit","Dipositi"),("deposit","dipositi"),("Victoria","Viktoria"),("Longonot","Longonoti"),("Eldoret","Eldoreti"),("Nobel","Nobeli"),("Purr! Purr! Purr!","Puu! Puu! Puu!"),("Oh,","O,"),("Ma-na-gu","Ma, na, gu"),("…","."),("helmet","helmeti"),("jam.","jam.")]
def say(t):
    for a,b in R:t=t.replace(a,b)
    return t
def key(s):
    s=re.sub(r"\[\[.*?\]\]","ngombe",s).lower();s=re.sub(r"[^a-z]","",s)
    return re.sub(r"(.)\1",r"\1",s.replace('dh','z').replace('gh','g'))
def cer(a,b):
    p=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        c=[i]
        for j,y in enumerate(b,1):c.append(min(p[j]+1,c[-1]+1,p[j-1]+(x!=y)))
        p=c
    return p[-1]/max(1,len(a))
def trim(w):
    e=np.convolve(np.abs(w),np.ones(220)/220,'same');i=np.where(e>.008)[0]
    if not len(i):return w
    w=w[max(0,i[0]-900):i[-1]+1600].copy();n=300;w[:n]*=np.linspace(0,1,n);w[-n:]*=np.linspace(1,0,n);return w
if __name__=='__main__':
    v=tts();d3=glob.glob('asr3/*')[0];r3=__import__('sherpa_onnx').OfflineRecognizer.from_omnilingual_asr_ctc(model=d3+'/model.int8.onnx',tokens=d3+'/tokens.txt',num_threads=1);jobs=json.load(open('jobs.json'));os.makedirs('wav',exist_ok=True)
    out=open(f'res{part}.jsonl','a')
    for n,(id,t) in enumerate(jobs):
        if n%parts!=part or os.path.exists(f'wav/{id}.npy'):continue
        s=say(t);best=None
        for k in range(4 if len(t)<90 else 2):
            w=trim(syn(v,s,ls=[1.12,1.12,1.18,1.25,1.12,1.3,1.2][k],ns=[.45,.6,.4,.5,.33,.45,.667][k],nw=[.5,.7,.4,.5,.3,.4,.8][k]))
            # single short words are hard for the recogniser: pad with silence
            pw=np.concatenate([np.zeros(3000,'float32'),w,np.zeros(3000,'float32')]);y=rec(r3,pw);c=cer(key(s),key(y))
            if False:
                y2=rec(r,pw);c2=cer(key(s),key(y2));
                if c2<c:y,c=y2,c2
            if best is None or c<best[0]-1e-9:best=(c,w,y,k)
            if c<=.05:break
        w=best[1];rms=np.sqrt(np.mean(w[np.abs(w)>.01]**2));w=w*min(.13/rms,.95/np.abs(w).max())
        np.save(f'wav/{id}.npy',(w*32767).astype('int16'));out.write(json.dumps([id,t,round(best[0],3),best[2],best[3]])+'\n');out.flush()
