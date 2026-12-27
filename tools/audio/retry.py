import sys
from gen import *
part,parts=int(sys.argv[1]),int(sys.argv[2])
if __name__=='__main__':
    v=tts();r=asr(1);bad={}
    for f in glob.glob('res[0-9].jsonl'):
        for l in open(f):
            x=json.loads(l)
            if x[2]>.09:bad[x[0]]=x
    N=set(json.load(open('newids.json')));bad={i:x for i,x in bad.items() if i in N and len(x[1].split())>1}
    out=open(f'fix{part}.jsonl','w');z=np.zeros(2600,'float32');pre=trim(syn(v,'Rafiki yangu anasema,'));post=trim(syn(v,'kila siku nyumbani.'))
    pre*=.13/np.sqrt(np.mean(pre[abs(pre)>.01]**2));post*=.13/np.sqrt(np.mean(post[abs(post)>.01]**2))
    def ctx(w):
        y=key(rec(r,np.concatenate([z,pre,z,w,z,post,z])))
        m=re.search(r'(?:anasema|nasema|sema)(.*?)(?:kila|kilasiku|ilasiku)',y);return m.group(1) if m else y
    for n,(i,x) in enumerate(sorted(bad.items())):
        if n%parts!=part:continue
        k=key(say(x[1]));cur=np.load(f'wav/{i}.npy').astype('float32')/32767;h=ctx(cur);best=(cer(k,h),None,h);first=best[0]
        for j in range(5):
            if best[0]==0:break
            w=trim(syn(v,say(x[1]),ls=[1.2,1.3,1.12,1.4,1.25,1.05,1.35,1.2,1.5][j],ns=[.3,.45,.667,.4,.55,.4,.3,.6,.4][j],nw=[.4,.3,.8,.5,.6,.3,.7,.2,.4][j]));w*=min(.13/np.sqrt(np.mean(w[abs(w)>.01]**2)),.95/abs(w).max())
            h=ctx(w);c=cer(k,h)
            if c<best[0]:best=(c,w,h)
        if best[1] is not None:
            np.save(f'wav/{i}.npy',(best[1]*32767).astype('int16'))
            for q in 'NFM':
                if os.path.exists(f'mp3/{q}_{i}.mp3'):os.remove(f'mp3/{q}_{i}.mp3')
        out.write(json.dumps([i,x[1],round(first,2),round(best[0],2),best[2]])+'\n');out.flush()
