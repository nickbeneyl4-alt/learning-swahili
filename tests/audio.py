# Every clip in audio/index.js must start on an MP3 frame, and the packs must be exactly as long as the index says.
import json,os,sys
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/../audio')
C=json.loads(open('index.js').read().split('const CLIPS = ')[1].rstrip().rstrip(';'));end={};bad=[]
B={f[:-4]:open(f,'rb').read() for f in os.listdir('.') if f.endswith('.mp3')}
for k,(p,a,n) in C.items():
    end[p]=max(end.get(p,0),a+n);h=B[p][a:a+2]
    if len(h)<2 or h[0]!=255 or h[1]&0xE0!=0xE0:bad.append(k)
size=[p for p in B if len(B[p])!=end.get(p,0)]
print(len(C),'clips,',len(B),'packs; bad starts',len(bad),bad[:5],'; wrong size',size);sys.exit(bool(bad or size))
