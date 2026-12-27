# Compiles src/*.txt (easy to edit) into js/basics.js: 24 more lessons, the deep part of every lesson, and the order of the course.
import json,re,os,subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__)))
old=json.loads(subprocess.check_output(['node','-e','const v=require("vm"),f=require("fs");process.stdout.write(JSON.stringify(v.runInNewContext(["content.js","level2a.js","level2b.js"].map(x=>f.readFileSync("../js/"+x,"utf8").replace(/^if \\(typeof module.*$/m,"")).join("\\n")+";DAYS")))']))
P={p[0]:p for d in old[:60] for p in d['p']}
two=lambda s:[x.strip() for x in s.split(' = ',1)]
new,deep=[],{}
for f in ['new.txt','new2.txt','deep1.txt','deep2.txt']:
    D=X=None;conv=False
    for ln in open(f).read().split('\n'):
        ln=ln.strip()
        if not ln:continue
        if ln[0]=='#':
            n,*t=ln[1:].split('|');n=int(n);X=deep[n-1]={'i':'','e':[],'z':'','s':'','l':[],'q':[],'y':[]};conv=False
            D={'t':t[0],'p':[],'d':[],'l':[]} if t else None
            if D:new.append(D)
            if D and t[0].startswith('Checkpoint'):D['cp']=1
            continue
        if ln.startswith('- '):
            w,r=ln[2:].split(': ',1);(X if conv else D)['l'].append([w,*two(r)]);continue
        if ln.startswith('? '):X['q'].append([x.strip() for x in ln[2:].split('|')]);assert len(X['q'][-1])==4,ln;continue
        k,r=ln.split(': ',1)
        if k=='i':X['i']=r
        elif k=='z':X['z']=r
        elif k=='e':X['e'].append(two(r))
        elif k=='c':X['s']=r;conv=True
        elif k=='y':a,b=r.split(' > ');X['y'].append([*two(a),*two(b)])
        elif k=='g' or k=='h' or k=='b' or k=='s':D[k]=r
        elif k=='w':D['w']=r.split(',')
        elif k=='k':D['k']=two(r)
        elif k=='m':D['m']=[x.strip() for x in r.split(' :: ')]
        elif k=='p':
            if ' = ' not in r:D['p'].append(P[r]);continue
            a,b=two(r);b=[x.strip() for x in b.split(' | ')];D['p'].append([a,b[0],b[1] if len(b)>1 else '']+([b[2].split('/')] if len(b)>2 else []))
        elif k=='d':
            a,b=two(r);b=[x.strip() for x in b.split(' | ')];D['d'].append([b[0],a]+([b[1].split('/')] if len(b)>1 else []))
        else:raise SystemExit('?? '+ln)
assert len(new)==24 and sorted(deep)==list(range(84)),(len(new),len(deep))
for n,x in deep.items():assert x['i'] and len(x['e'])>=5 and x['z'] and x['s'] and len(x['l'])>=8 and len(x['q'])==3 and len(x['y'])>=2,(n+1,{k:len(v) for k,v in x.items()})
ORDER=[60,0,61,1,2,62,63, 64,3,12,21,65,67,16,66,71, 4,5,9,14,15,17,19, 22,68,69,24,70,23,28,72,26,73, 6,7,8,10,11,13,18,20,25,27,29, *range(30,60), *range(74,84)]
assert sorted(ORDER)==list(range(84))
ST=[["First words and sentences",7,"Say hello, say who you are, and build your own short sentences with want, like and have."],
["Simple conversations",9,"Ask and answer questions about family, work, free time and your day, and keep a chat going."],
["Getting around and getting things",7,"Understand prices, buy food, find your way, order a meal and get help."],
["Real conversation",10,"Tell your story, talk about yesterday and tomorrow, share feelings and opinions, and make friends."],
["Settling in",11,"Shop like a local, pay by phone, sort out your home, handle calls and follow Nairobi street talk."],
["Sounding right",10,"Make your words agree, and use him, her, who and which without stopping to think."],
["Saying anything",10,"Tell layered stories, imagine, advise, report what people said and disagree politely."],
["A full life in Swahili",10,"Rent, work, see a doctor, follow the news, joke, comfort and give a speech."],
["Deeper conversations",10,"Talk about childhood, people, doubts, choices and dreams, for a whole evening."]]
assert sum(s[1] for s in ST)==84
J=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
open('../js/basics.js','w').write('// Made by src/build.py from src/*.txt. Edit those, then run it again.\nDAYS.push(\n'+',\n'.join(J(d) for d in new)+');\n// The deep part of each lesson: i intro, e examples, z watch out, s scene, l longer conversation, q questions, y your turn\nconst DEEP = [\n'+',\n'.join(J(deep[i]) for i in range(84))+'];\n// The course is walked in this order. The numbers are positions in DAYS, which never change, so saved progress stays valid.\nconst ORDER = '+J(ORDER)+';\nconst STAGES = '+J(ST)+', BEFORE = 4; // the first four stages come before you travel\n')
print('ok',os.path.getsize('../js/basics.js'),sum(len(x['l']) for x in deep.values()),'lines')
