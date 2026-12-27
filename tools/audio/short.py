import sys
from cut import *
part,parts=int(sys.argv[1]),int(sys.argv[2])
v=tts();d3=glob.glob('asr3/*')[0];r3=__import__('sherpa_onnx').OfflineRecognizer.from_omnilingual_asr_ctc(model=d3+'/model.int8.onnx',tokens=d3+'/tokens.txt',num_threads=1);r=None
g=np.zeros(4400,'float32');a=nz(trim(syn(v,'Neno la kwanza ni')));b=nz(trim(syn(v,'na neno la pili ni kitabu.')))
def hear(m,w,k):
    y=key(rec(m,np.concatenate([g,a,g,w,g,b,g])));q=re.search(r'kwanzan?i(.*)na(?:neno|n?eno)',y);h=q.group(1) if q else y
    return min((cer(k,x),x) for x in {h,h.removeprefix('m'),h.removeprefix('n')})
J=json.load(open('short.json'));fn=f'short{part}.jsonl';seen={json.loads(l)[0] for l in open(fn)} if os.path.exists(fn) else set();out=open(fn,'a');os.makedirs('wav2',exist_ok=True)
for n,(i,t) in enumerate(J):
    if n%parts!=part or i in seen:continue
    k=key(say(t));best=None
    for c,ls,ns in [('Sema tena:',1.2,.35),('Neno hili ni,',1.2,.35),('Sema tena:',1.3,.25),('Neno hili ni,',1.3,.45),('Sema tena:',1.15,.5),('Rudia neno hili:',1.25,.35)]:
        w=frag(v,t,c,ls,ns,.35)
        if w is None or len(w)/22050>.45+.16*len(t) or len(w)/22050<.055*len(t):continue
        s=hear(r3,w,k)
        if best is None or s[0]<best[0]:best=(s[0],w,s[1])
        if s[0]==0:break
    if best and best[0]>0:
        r=r or asr(1);s=hear(r,best[1],k)
        if s[0]<best[0]:best=(s[0],best[1],s[1])
    if best:np.save(f'wav2/{i}.npy',(best[1]*32767).astype('int16'))
    out.write(json.dumps([i,t]+([round(best[0],2),best[2],round(len(best[1])/22050,2)] if best else [9,'',0]))+'\n');out.flush()
