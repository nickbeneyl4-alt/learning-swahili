# Rebuilds audio/*.mp3 and audio/index.js. A clip comes from wav/<id>.npy if it was just made, or else from the packs already here.
import json,subprocess,os,numpy as np
from concurrent.futures import ThreadPoolExecutor
os.chdir(os.path.dirname(os.path.abspath(__file__)));A='../../audio/';os.makedirs('mp3',exist_ok=True)
P=json.loads(subprocess.check_output(['node','all.js']));OLD=json.loads(open(A+'index.js').read().split('const CLIPS = ')[1].rstrip().rstrip(';'))
packs={f[:-4]:open(A+f,'rb').read() for f in os.listdir(A) if f.endswith('.mp3')}
F={'':'anull','F':'asetrate=22050*1.17,aresample=22050,atempo=0.855','M':'asetrate=22050*0.9,aresample=22050,atempo=1.11'}
def enc(j):
    k,v,i=j;o=f'mp3/{v or "N"}_{i}.mp3'
    if not os.path.exists(o):
        if not os.path.exists(f'wav/{i}.npy'):
            if k not in OLD:return None
            p,a,n=OLD[k];return packs[p][a:a+n]
        subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar','22050','-ac','1','-i','-','-af',F[v],'-c:a','libmp3lame','-b:a','32k','-write_xing','0','-id3v2_version','0',o],input=np.load(f'wav/{i}.npy').tobytes(),check=True)
    return open(o,'rb').read()
C={};miss=[];new={}
with ThreadPoolExecutor(4) as ex:
    for p,js in P.items():
        b=b''
        for (k,v,i),d in zip(js,ex.map(enc,js)):
            if d is None:miss.append(k);continue
            C[k]=[p,len(b),len(d)];b+=d
        new[p]=b
for p,b in new.items():open(A+p+'.mp3','wb').write(b)
open(A+'index.js','w').write('// text (with F| or M| for a pitched voice) -> [pack, byte offset, byte length]\nconst CLIPS = '+json.dumps(C,ensure_ascii=False).replace('], "','],\n"')+';\n')
print(len(C),'clips',round(sum(map(len,new.values()))/1e6,1),'MB missing',len(miss),miss[:20])
