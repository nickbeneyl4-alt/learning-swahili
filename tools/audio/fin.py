# after short.py: finish the leftovers (short sentences that scored badly), install wav2, drop stale mp3s
import sys;sys.argv=['x','0','1']
from cut import *
import shutil
v=tts();r=asr(1);S={i for i,t in json.load(open('short.json'))};g=np.zeros(4400,'float32')
X=[x for f in sorted(glob.glob('fix?.jsonl')) for l in open(f) for x in [json.loads(l)] if x[3]>.12 and x[0] not in S]
def ch(i):
    for q in 'NFM':
        if os.path.exists(f'mp3/{q}_{i}.mp3'):os.remove(f'mp3/{q}_{i}.mp3')
for x in X:
    k=key(say(x[1]));best=(cer(k,key(rec(r,np.concatenate([g,np.load(f'wav/{x[0]}.npy').astype('float32')/32767,g])))),None,'old');f=best[0]
    for ls,ns in [(1.2,.35),(1.3,.3),(1.15,.5),(1.25,.45)]:
        if best[0]<=.03:break
        w=nz(trim(syn(v,say(x[1]),ls=ls,ns=ns,nw=.4)));h=key(rec(r,np.concatenate([g,w,g])));c=cer(k,h)
        if c<best[0]:best=(c,w,h)
    if best[1] is not None:np.save(f'wav/{x[0]}.npy',(best[1]*32767).astype('int16'));ch(x[0])
    print('SENT',x[1],round(f,2),round(best[0],2),best[2],flush=True)
R=[json.loads(l) for f in sorted(glob.glob('short?.jsonl')) for l in open(f)];n=0
for x in R:
    if x[2]<=.34 and os.path.exists(f'wav2/{x[0]}.npy'):shutil.copy(f'wav2/{x[0]}.npy',f'wav/{x[0]}.npy');ch(x[0]);n+=1
print(len(R),'short',sum(x[2]==0 for x in R),'exact',n,'installed; left:',[x[1:] for x in R if x[2]>.2])
