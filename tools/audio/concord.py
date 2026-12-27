# independent agreement check: noun -> class, then neighbours must carry that class's badge
import json,re
T=json.load(open('texts.json'))
sg={1:'mtu mwanamke mwanamume mgeni mwalimu mzee mtoto mteja mwenyeji mwizi mkulima mwandishi mfanyakazi mwanafunzi mchumba mpenzi mjomba mtalii mnyama mdudu muuzaji mnunuzi mchezaji jirani rafiki daktari fundi dereva simba tembo ndovu ndege mbwa paka nyoka twiga punda kuku samaki dada kaka mama baba bibi babu kijana shangazi binamu mbuni swala nyati afisa',
2:'watu wanawake wanaume wageni walimu wazee watoto wateja wenyeji wezi wakulima waandishi wafanyakazi wanafunzi wanyama wadudu wauzaji wanunuzi majirani marafiki madaktari vijana wananchi watalii wajukuu wapangaji',
3:'mlango mti mkono mguu mfuko mji mkutano mkataba mshahara mkopo mzigo msumari mkanda mkoba mto mlima msitu mchezo mpira mwezi mwaka mtihani mkate mwili moyo mgongo mfupa muda mwisho wimbo mpango mchango mfano mtaa mtandao moto msimu mwavuli',
4:'milango miti mikono miguu mifuko miji mikutano misumari mizigo milima miezi miaka mimea mikate',
5:'shati gauni embe tunda yai jino jicho sikio gari basi duka soko shamba dirisha godoro kabati sanduku wingu jiko deni tatizo swali jibu wazo jina jambo daraja paa lango tangi bomba gurudumu koti kosa neno darasa somo jiwe ziwa jiji bega goti sufuria_ kufuli blanketi pazia gunia debe fungu jengo bao',
6:'mashati maembe matunda mayai macho magari maduka masoko mashamba madirisha maswali majibu mawazo majina maji mafuta maziwa maisha maua majani mawingu matokeo makosa maneno masomo mawe magunia maoni maumivu mavuno makubaliano mafuriko mabao',
7:'kiti kikapu kitabu kitu kisu kikombe kijiko chumba choo chakula kichwa kifua kidole kitanda kioo kiatu kitambaa kijiji kikundi kibanda kiwanda kisiwa kituo kitambulisho cheti kibali kipimo kidonge kidonda kiswahili kiingereza kifaa kiamsha kinyozi_ kivuko',
8:'viti vikapu vitabu vitu visu vikombe vijiko vyumba vyoo vyakula viatu vitambaa vijiji vidole vitunguu viazi vipuri viungo vyombo',
9:'nguo simu nyumba meza bei kazi habari pesa barabara njia nyama ndizi nyanya chai kahawa dawa siku saa suruali sketi kofia sweta soksi picha taa sahani glasi hadithi safari shule benki ofisi fomu barua rangi treni tiketi foleni huduma serikali nchi dunia bahari hewa lugha sarufi lafudhi timu filamu ramani afya ngozi pua shingo homa sindano biashara familia harusi sherehe zawadi ndoa sababu bahati nafasi tofauti heshima sheria chaji programu skrini risiti kodi gharama faida hasara akiba stima mvua radi redio chupa njoo_ methali ajali mbegu mbolea ndoo',
11:'ukuta ufunguo ukweli urafiki uzuri upepo uhuru upendo utamaduni ugonjwa uchumi umaskini udongo ujumbe ukungu usingizi uso ulimi ubongo wimbo_ uwanja uwezo usalama uchaguzi umbali',
10:'kuta funguo nyimbo nywele'}
sub={1:'a|yu',2:'wa',3:'u',4:'i',5:'li',6:'ya',7:'ki',8:'vi',9:'i|zi',10:'zi',11:'u'}
neg={1:'ha',2:'hawa',3:'hau',4:'hai',5:'hali',6:'haya',7:'haki',8:'havi',9:'hai|hazi',10:'hazi',11:'hau'}
dem={1:'huyu yule huyo',2:'hawa wale hao',3:'huu ule huo',4:'hii ile hiyo',5:'hili lile hilo',6:'haya yale hayo',7:'hiki kile hicho',8:'hivi vile hivyo',9:'hii ile hiyo hizi zile hizo',10:'hizi zile hizo',11:'huu ule huo'}
pc={1:'w y z',2:'w z',3:'w',4:'y',5:'l',6:'y',7:'ch',8:'vy',9:'y z',10:'z',11:'w'}
adj={1:'m|mw',2:'w|wa|we',3:'m|mw',4:'mi|my',5:'ji|je|',6:'ma|me',7:'ki|ch',8:'vi|vy',9:'n|ny|m|',10:'n|ny|m|',11:'m|mw'}
roots='kubwa dogo zuri baya refu fupi zito epesi pya chafu gumu kali kavu embamba nene pana eupe eusi ekundu ingi ingine chache wili tatu nne tano bovu bichi bivu geni kuu tulivu'.split()
C={}
for c,w in sg.items():
    for x in w.split():C.setdefault(x.strip('_'),set()).add(c)
allw=lambda c,t:{p+t for p in pc[c].split()}
special={'pya':{1:'mpya',2:'wapya',3:'mpya',4:'mipya',5:'jipya',6:'mapya',7:'kipya',8:'vipya',9:'mpya',10:'mpya',11:'mpya'}}
def adjok(c,w):
    for r in roots:
        if w.endswith(r) and len(w)-len(r)<=3 and w not in('yule','kidogo') :
            p=w[:-len(r)]
            if r in special:return w==special[r][c]
            ok={5:{'','ji','j','l','li'},9:{'n','ny','m',''},10:{'n','ny','m',''}}.get(c)
            if ok is None:
                b={1:{'m','mw','mu'},2:{'wa','w','we'},3:{'m','mw'},4:{'mi','my'},6:{'ma','m','me'},7:{'ki','ch'},8:{'vi','vy'},11:{'m','mw'}}[c];ok=b
            return p in ok
    return None
bad=[]
for k,s,e in T:
    t=re.findall(r"[a-z'-]+|[.,!?:;…]",s.lower())
    for i,w in enumerate(t):
        cs=C.get(w)
        if not cs:continue
        errs=[]
        for c in cs:
            er=None;j=i+1;n=0
            while j<len(t) and n<4:
                x=t[j]
                if not x[0].isalpha():break
                alld=' '.join(dem.values()).split()
                if x in alld:
                    if x not in dem[c].split() and x not in('haya','hivi','hivyo','hiyo'):er=x
                elif re.fullmatch(r'(w|y|l|ch|vy|z|kw|mw|p)(angu|ako|ake|etu|enu|ao)',x):
                    if x[:-len(re.search(r'(angu|ako|ake|etu|enu|ao)$',x)[0])] not in pc[c].split():er=x
                elif re.fullmatch(r'(w|y|l|ch|vy|z)a',x):
                    if x[:-1] not in pc[c].split() and not(c==1 and x in('ya','za')):er=x;
                    break
                elif adjok(c,x) is not None:
                    if not adjok(c,x):er=x
                elif x=='ni':
                    n+=1;j+=1;continue
                else:
                    m=re.match(r'^(ha)?(a|wa|u|i|li|ya|ki|vi|zi|yu)(na|li|ta|me|ja|nge|ku)([a-z]{2,})$',x)
                    if m:
                        g=x[2:] if x.startswith('ha') and len(x)>5 else x
                        if not re.match('^(%s)(na|li|ta|me|ja|nge|ku|si)'%sub[c],x) and not re.match('^(%s)(ku|ta|ja)'%neg[c],x):er=x
                    break
                if er:break
                n+=1;j+=1
            errs.append(er)
        if all(errs):bad.append((k,w,errs[0],s))
for b in bad:print(*b,sep=' | ')
print(len(bad))
