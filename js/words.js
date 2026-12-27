// Word packs. One word a line: Swahili | English | example | example in English | plural | note
const PACKS = `
#character|People and character
mkarimu|generous person|Mama yako ni mkarimu.|Your mother is generous.|wakarimu
mpole|gentle, calm person|Daktari huyu ni mpole.|This doctor is gentle.|wapole
mkali|strict, fierce person|Mwalimu wetu ni mkali.|Our teacher is strict.|wakali
mchangamfu|cheerful, lively person|Mtoto wake ni mchangamfu.|His child is lively.|wachangamfu
mvivu|lazy person|Paka wangu ni mvivu.|My cat is lazy.|wavivu
mwaminifu|honest, trustworthy person|Muuzaji huyu ni mwaminifu.|This seller is honest.|waaminifu
mwerevu|clever person|Wewe ni mwerevu!|You're clever!|werevu
mjinga|fool, ignorant person|Mimi si mjinga.|I'm not a fool.|wajinga|An insult. Know it, don't use it.
mwongo|liar|Usimsikilize, ni mwongo.|Don't listen to him, he's a liar.|waongo
mrembo|beautiful person|Bibi harusi ni mrembo.|The bride is beautiful.|warembo|Mostly said of women.
kijana|young person|Kijana huyu anafanya kazi hapa.|This young man works here.|vijana
mgeni|guest, stranger|Tuna mgeni leo.|We have a guest today.|wageni
mwenyeji|host, local person|Muulize mwenyeji.|Ask a local.|wenyeji
tajiri|rich person|Yeye si tajiri.|She isn't rich.|matajiri
maskini|poor person|Alikuwa maskini, sasa ana duka.|He was poor, now he has a shop.
mwizi|thief|Mwizi amekamatwa.|The thief has been caught.|wezi
tabia|character, behaviour|Ana tabia nzuri.|He has a good character.
nywele|hair|Nataka kukata nywele.|I want to cut my hair.
sura|face, looks|Ninaijua sura yake.|I know her face.
adabu|good manners|Watoto wana adabu.|The children have good manners.

#household|Things around the house
kiti|chair|Kiti hiki ni kidogo.|This chair is small.|viti
meza|table|Weka vitabu juu ya meza.|Put the books on the table.
kabati|cupboard|Sahani ziko kwenye kabati.|The plates are in the cupboard.|makabati
godoro|mattress|Ninatafuta godoro jipya.|I'm looking for a new mattress.|magodoro
mto wa kulalia|pillow|Nina mto wa kulalia mmoja.|I have one pillow.|mito ya kulalia
blanketi|blanket|Kuna baridi, chukua blanketi.|It's cold, take a blanket.|mablanketi
shuka|bed sheet|Shuka hizi ni safi.|These sheets are clean.
pazia|curtain|Fungua pazia.|Open the curtain.|mapazia
dirisha|window|Funga dirisha, tafadhali.|Close the window, please.|madirisha
ukuta|wall|Picha iko kwenye ukuta.|The picture is on the wall.|kuta
sakafu|floor|Sakafu ina maji.|The floor is wet.
kioo|mirror, glass|Kioo kiko bafuni.|The mirror is in the bathroom.|vioo
kikapu|basket|Nipe kikapu kikubwa.|Give me a big basket.|vikapu
ndoo|bucket|Jaza ndoo maji.|Fill the bucket with water.
ufagio|broom|Ufagio uko wapi?|Where's the broom?|fagio
sanduku|box, suitcase|Sanduku langu ni zito.|My suitcase is heavy.|masanduku
kitambaa|cloth|Nipe kitambaa safi.|Give me a clean cloth.|vitambaa
kiberiti|matches|Una kiberiti?|Do you have matches?|viberiti
mshumaa|candle|Washa mshumaa.|Light a candle.|mishumaa
chandarua|mosquito net|Ninalala ndani ya chandarua.|I sleep under a mosquito net.|vyandarua|Kenyans also say net.

#clothes|Clothes and shoes
nguo|clothes|Nguo zako ni nzuri.|Your clothes are nice.
shati|shirt|Shati langu ni chafu.|My shirt is dirty.|mashati
suruali|trousers|Suruali hii ni ndefu.|These trousers are long.
gauni|dress|Alivaa gauni jekundu.|She wore a red dress.|magauni
sketi|skirt|Sketi hii ni pesa ngapi?|How much is this skirt?
kiatu|shoe|Nimepoteza kiatu kimoja.|I've lost one shoe.|viatu
soksi|sock|Soksi zangu zimechanika.|My socks are torn.
kofia|hat|Vaa kofia, jua ni kali.|Wear a hat, the sun is fierce.
sweta|sweater|Jioni utahitaji sweta.|You'll need a sweater in the evening.
koti|coat, jacket|Acha koti hapa.|Leave the jacket here.|makoti
mkanda|belt|Mkanda wangu umekatika.|My belt has snapped.|mikanda|Many Kenyans also say mshipi.
miwani|glasses|Siwezi kusoma bila miwani.|I can't read without glasses.
saa|watch, also hour|Saa yangu imesimama.|My watch has stopped.
mkoba|handbag|Mkoba huu ni wa ngozi.|This bag is leather.|mikoba
leso|printed cloth wrap, kanga|Mama alininunulia leso.|Mum bought me a wrap.||In Tanzania, leso is a handkerchief.
kuvaa|to put on, to wear|Unavaa saizi gani?|What size do you wear?
kuvua|to take off (clothes)|Vua viatu hapa.|Take off your shoes here.
kufua|to wash clothes|Ninafua nguo Jumamosi.|I wash clothes on Saturday.
kushona|to sew|Fundi atashona gauni.|The tailor will sew the dress.
fundi wa nguo|tailor|Ninatafuta fundi wa nguo.|I'm looking for a tailor.|mafundi wa nguo

#colours|Colours and patterns
nyeupe|white|Ninapenda maua meupe.|I like white flowers.
nyeusi|black|Alivaa viatu vyeusi.|He wore black shoes.
nyekundu|red|Nyanya hizi ni nyekundu.|These tomatoes are red.
kijani|green|Mlango wetu ni wa kijani.|Our door is green.||In full: rangi ya kijani.
samawati|blue|Anga ni ya samawati.|The sky is blue.||Kenyans also say blue. In books: buluu.
manjano|yellow|Maembe ya manjano yameiva.|The yellow mangoes are ripe.||Also turmeric.
kahawia|brown|Nataka mkoba wa kahawia.|I want a brown bag.
waridi|pink, also a rose|Gauni la waridi ni langu.|The pink dress is mine.
zambarau|purple|Kitambaa cha zambarau kiko wapi?|Where's the purple cloth?
kijivu|grey|Paka wao ni wa kijivu.|Their cat is grey.
rangi|colour, paint|Unapenda rangi gani?|What colour do you like?
mistari|stripes, lines|Nataka shati la mistari.|I want a striped shirt.
maua|flowers|Kanga hii ina maua.|This wrap has flowers on it.||One is ua.
kali|bright, sharp, strong|Rangi hii ni kali sana.|This colour is very bright.

#position|Where things are
juu|up, above|Paka yuko juu ya meza.|The cat is on the table.
chini|down, below|Viatu viko chini ya kitanda.|The shoes are under the bed.
ndani|inside|Ingia ndani.|Come inside.
nje|outside|Watoto wanacheza nje.|The children are playing outside.
mbele|in front, ahead|Kaa mbele.|Sit in front.
nyuma|behind, back|Kuna mtu nyuma yako.|There's someone behind you.
katikati|in the middle|Mji uko katikati ya nchi.|The town is in the middle of the country.
kando|beside, at the side|Tulikaa kando ya mto.|We sat beside the river.
kati ya|between|Duka liko kati ya benki na shule.|The shop is between the bank and the school.
mwisho|end|Nenda mpaka mwisho wa barabara.|Go to the end of the road.
kona|corner|Pinda kwenye kona.|Turn at the corner.
hapa|here|Hapa ndipo ninapokaa.|This is where I live.
pale|over there|Simama pale.|Stop over there.
huku|this way, around here|Njoo huku.|Come this way.
kila mahali|everywhere|Nilitafuta kila mahali.|I looked everywhere.
kaskazini|north|Turkana iko kaskazini.|Turkana is in the north.
kusini|south|Tulienda kusini.|We went south.
mashariki|east|Jua huchomoza mashariki.|The sun rises in the east.
magharibi|west|Kisumu iko magharibi.|Kisumu is in the west.
mahali|place|Ninapenda mahali hapa.|I like this place.

#verbs_people|Verbs you do to people
kuambia|to tell|Niambie ukweli.|Tell me the truth.
kupa|to give|Nipe dakika moja.|Give me one minute.
kupiga|to hit, to call|Usimpige mbwa.|Don't hit the dog.||kupiga simu: to phone.
kushukuru|to thank|Ninakushukuru sana.|I thank you very much.
kuita|to call|Watoto wanakuita.|The children are calling you.
kungojea|to wait for|Tunakungojea nje.|We're waiting for you outside.
kukumbuka|to remember|Sikumbuki jina lako.|I don't remember your name.
kusahau|to forget|Usisahau mfuko wako.|Don't forget your bag.
kufundisha|to teach|Nani alikufundisha?|Who taught you?
kusikia|to hear|Unanisikia?|Can you hear me?
kusikiliza|to listen to|Nisikilize kidogo.|Listen to me for a moment.
kutembelea|to visit|Tulimtembelea bibi.|We visited grandmother.
kuomba|to ask for, to beg|Alituomba maji.|He asked us for water.
kuamini|to believe, to trust|Ninakuamini.|I trust you.
kufuata|to follow|Nifuate.|Follow me.
kuacha|to leave, to stop|Aliacha kazi.|She left her job.
kuogopa|to fear|Ninaogopa nyoka.|I'm afraid of snakes.
kulinda|to guard, to protect|Mbwa analinda nyumba.|The dog guards the house.
kutuma|to send|Nitakutumia picha.|I'll send you a picture.
kupokea|to receive|Nimepokea ujumbe wako.|I've received your message.

#routine|A normal day
kuamka|to wake up|Uliamka saa ngapi?|What time did you wake up?
kuoga|to bathe, to shower|Ninaoga asubuhi.|I shower in the morning.
kupiga mswaki|to brush your teeth|Piga mswaki kabla ya kulala.|Brush your teeth before bed.
kiamsha kinywa|breakfast|Kiamsha kinywa kiko tayari.|Breakfast is ready.||Also kifungua kinywa.
chakula cha mchana|lunch|Tule chakula cha mchana.|Let's eat lunch.
chakula cha jioni|dinner|Karibu kwa chakula cha jioni.|You're welcome to dinner.
kutoka|to leave, to come from|Ninatoka nyumbani saa mbili.|I leave home at eight.
kuingia|to enter|Ingia, mlango uko wazi.|Come in, the door is open.
kuanza|to begin|Kazi inaanza saa tatu.|Work begins at nine.
kumaliza|to finish|Nimemaliza kazi.|I've finished work.
kupumzika|to rest|Pumzika kidogo.|Rest a little.
kufagia|to sweep|Anafagia kila asubuhi.|He sweeps every morning.
kuosha|to wash (things)|Nitaosha vyombo.|I'll wash the dishes.
kusafisha|to clean|Tunasafisha nyumba leo.|We're cleaning the house today.
kucheza|to play, to dance|Watoto wanacheza mpira.|The children are playing football.
kutazama|to watch, to look at|Tunatazama filamu.|We're watching a film.
kuwasha|to switch on, to light|Washa taa.|Turn on the light.
kuzima|to switch off|Zima taa kabla ya kulala.|Turn off the light before you sleep.
mapema|early|Nilifika mapema.|I arrived early.
kawaida|usual, normal|Hiyo ni kawaida hapa.|That's normal here.

#weather|Weather and seasons
jua|sun|Jua ni kali leo.|The sun is fierce today.
mvua|rain|Mvua ilinyesha usiku.|It rained at night.
upepo|wind|Kuna upepo mkali.|There's a strong wind.
wingu|cloud|Wingu lile ni jeusi.|That cloud is black.|mawingu
joto|heat|Siwezi kulala kwa sababu ya joto.|I can't sleep because of the heat.
radi|thunder, lightning|Mtoto anaogopa radi.|The child is afraid of thunder.
ukungu|fog, mist|Kulikuwa na ukungu asubuhi.|There was fog in the morning.
matope|mud|Viatu vyangu vina matope.|My shoes are muddy.
vumbi|dust|Barabara hii ina vumbi.|This road is dusty.
mafuriko|floods|Mafuriko yaliharibu daraja.|Floods destroyed the bridge.
ukame|drought|Mwaka jana kulikuwa na ukame.|Last year there was a drought.
masika|long rains season|Masika huanza Machi.|The long rains start in March.||Roughly March to May.
vuli|short rains season|Vuli ni mvua fupi.|Vuli is the short rains.||Roughly October to December.
kiangazi|dry, hot season|Kiangazi kimefika.|The dry season has arrived.
mwavuli|umbrella|Beba mwavuli.|Carry an umbrella.|miavuli
kunyesha|to rain|Mvua itanyesha jioni.|It will rain in the evening.
hali ya hewa|weather|Hali ya hewa ni nzuri.|The weather is good.
kuloa|to get wet|Nguo zimeloa.|The clothes have got wet.
kukauka|to dry out|Nguo zimekauka.|The clothes have dried.

#money2|Money matters
mshahara|salary|Mshahara wangu ni mdogo.|My salary is small.|mishahara
deni|debt|Nimelipa deni langu.|I've paid my debt.|madeni
mkopo|loan|Alichukua mkopo wa benki.|She took a bank loan.|mikopo
akiba|savings|Weka akiba kila mwezi.|Save every month.
kiasi|amount|Kiasi gani?|How much?
gharama|cost|Gharama ya maisha imepanda.|The cost of living has gone up.
ushuru|tax|Bei hii ina ushuru?|Does this price include tax?
hela|money|Sina hela leo.|I have no money today.||Informal, like cash.
noti|banknote|Una noti ya mia tano?|Do you have a five hundred note?
sarafu|coin|Nina sarafu tu.|I only have coins.
risiti|receipt|Hifadhi risiti yako.|Keep your receipt.
ada|fee|Ada ya kutuma ni ngapi?|How much is the sending fee?
kukopa|to borrow (money)|Naweza kukopa mia mbili?|Can I borrow two hundred?
kukopesha|to lend|Alinikopesha pesa.|He lent me money.
kudai|to demand, to be owed|Unanidai pesa ngapi?|How much do I owe you?||Literally, how much do you claim from me?
kugharimu|to cost|Itagharimu elfu moja.|It will cost a thousand.
kuhesabu|to count|Hesabu pesa hizi.|Count this money.
kutumia|to use, to spend|Nilitumia pesa nyingi.|I spent a lot of money.
faida|profit, benefit|Tulipata faida.|We made a profit.
hasara|loss|Hiyo ni hasara kwangu.|That's a loss for me.

#kitchen|In the kitchen
sufuria|cooking pot|Sufuria iko motoni.|The pot is on the fire.
sahani|plate|Leta sahani mbili.|Bring two plates.
bakuli|bowl|Weka supu kwenye bakuli.|Put the soup in a bowl.|mabakuli
kikombe|cup|Naomba kikombe cha chai.|May I have a cup of tea.|vikombe
glasi|glass|Glasi imevunjika.|The glass is broken.
kijiko|spoon|Koroga kwa kijiko.|Stir with a spoon.|vijiko
uma|fork|Hatutumii uma kula ugali.|We don't use a fork to eat ugali.
kisu|knife|Kisu hiki hakikati.|This knife doesn't cut.|visu
jiko|stove|Washa jiko.|Light the stove.|majiko
makaa|charcoal|Makaa yameisha.|The charcoal is finished.
kuni|firewood|Tunapika kwa kuni.|We cook with firewood.
viungo|spices|Pilau ina viungo vingi.|Pilau has a lot of spices.||One is kiungo.
kuchemsha|to boil something|Chemsha maziwa.|Boil the milk.
kukaanga|to fry|Kaanga mayai mawili.|Fry two eggs.
kuchoma|to roast, to grill, to burn|Tutachoma nyama.|We'll grill meat.
kumenya|to peel|Menya viazi.|Peel the potatoes.
kukata|to cut|Kata mkate.|Cut the bread.
kuosha vyombo|to wash the dishes|Nani ataosha vyombo?|Who will wash the dishes?
kuonja|to taste|Onja mchuzi.|Taste the sauce.
kiungulia|heartburn|Pilipili inanipa kiungulia.|Chilli gives me heartburn.

#repairs|Repairs and tools
fundi|craftsman, repairman|Mwite fundi.|Call the repairman.|mafundi
fundi wa umeme|electrician|Fundi wa umeme anakuja.|The electrician is coming.
fundi wa bomba|plumber|Ninahitaji fundi wa bomba.|I need a plumber.||Many Kenyans say plumber.
nyundo|hammer|Nipe nyundo.|Give me the hammer.
msumari|nail (metal)|Tunahitaji misumari kumi.|We need ten nails.|misumari
waya|wire|Waya umekatika.|The wire has snapped.|nyaya
kamba|rope|Funga kwa kamba.|Tie it with a rope.
gundi|glue|Gundi haishiki.|The glue isn't sticking.
kifaa|tool, device|Kifaa hiki ni cha nini?|What's this tool for?|vifaa
vipuri|spare parts|Vipuri ni ghali.|Spare parts are expensive.
kufuli|padlock|Kufuli limeharibika.|The padlock is broken.|makufuli
kuharibika|to break down, to spoil|Gari limeharibika.|The car has broken down.
kuvunjika|to get broken|Kiti kimevunjika.|The chair is broken.
kupasuka|to crack, to burst|Bomba limepasuka.|The pipe has burst.
kuvuja|to leak|Paa linavuja.|The roof is leaking.
kutengeneza|to fix, to make|Utatengeneza lini?|When will you fix it?
kubadilisha|to change, to swap|Badilisha betri.|Change the battery.
kufunga|to close, to tie|Funga mlango.|Close the door.
kufungua|to open|Siwezi kufungua dirisha.|I can't open the window.
kurekebisha|to adjust, to put right|Tutarekebisha kosa hilo.|We'll put that mistake right.

#relationships|Between people
mpenzi|lover, darling|Mpenzi wangu yuko Ulaya.|My partner is in Europe.|wapenzi
mchumba|fiancé, fiancée|Huyu ni mchumba wangu.|This is my fiancée.|wachumba
ndoa|marriage|Ndoa yao ni nzuri.|Their marriage is good.
urafiki|friendship|Urafiki wetu ni wa zamani.|Our friendship is an old one.
ndugu|sibling, relative|Nina ndugu watatu.|I have three siblings.
binamu|cousin|Binamu yangu anakuja.|My cousin is coming.||Many Kenyans say cousin.
shangazi|aunt (father's sister)|Shangazi anapika vizuri.|My aunt cooks well.|mashangazi
mjomba|uncle (mother's brother)|Mjomba yuko shambani.|Uncle is at the farm.|wajomba
bibi|grandmother|Bibi yangu ana miaka tisini.|My grandmother is ninety.|mabibi|Also cucu or shosho in Nairobi.
babu|grandfather|Babu alikuwa mvuvi.|Grandfather was a fisherman.|mababu|Also guka in Nairobi.
mjukuu|grandchild|Ana wajukuu kumi.|She has ten grandchildren.|wajukuu
pacha|twin|Wao ni mapacha.|They are twins.|mapacha
kuoa|to marry (said of a man)|Alioa mwaka jana.|He got married last year.
kuolewa|to be married (said of a woman)|Dada yangu ameolewa.|My sister is married.
kugombana|to quarrel|Msigombane.|Don't quarrel, you all.
kusamehe|to forgive|Nisamehe.|Forgive me.
kukutana|to meet|Tulikutana kazini.|We met at work.
kuachana|to break up|Wameachana.|They've broken up.
kuheshimu|to respect|Heshimu wazee.|Respect your elders.
kutania|to tease, to joke|Anapenda kutania.|He likes to joke.

#travel|On the road
safari|journey|Safari ilikuwa ndefu.|The journey was long.
gari|car, vehicle|Gari lao ni jeupe.|Their car is white.|magari
basi|bus|Basi limejaa.|The bus is full.|mabasi
treni|train|Treni inaondoka asubuhi.|The train leaves in the morning.
ndege|aeroplane, also bird|Ndege imechelewa.|The plane is late.
uwanja wa ndege|airport|Nipeleke uwanja wa ndege.|Take me to the airport.|viwanja vya ndege
baiskeli|bicycle|Ninaenda kwa baiskeli.|I go by bicycle.
dereva|driver|Dereva wetu ni mzuri.|Our driver is good.|madereva
abiria|passenger|Abiria wote walishuka.|All the passengers got off.
tiketi|ticket|Nunua tiketi mapema.|Buy the ticket early.
mzigo|luggage, load|Mzigo wako ni mzito.|Your load is heavy.|mizigo
daraja|bridge|Vuka daraja.|Cross the bridge.|madaraja
msongamano|traffic jam, crowding|Kuna msongamano mjini.|There's a traffic jam in town.
ajali|accident|Kulikuwa na ajali.|There was an accident.
kusafiri|to travel|Ninapenda kusafiri.|I love to travel.
kuondoka|to depart|Tutaondoka kesho.|We'll leave tomorrow.
kufika|to arrive|Basi limefika.|The bus has arrived.
kupanda|to board, to climb, to plant|Panda basi hili.|Get on this bus.
kushuka|to get off, to go down|Ninashuka hapa.|I'm getting off here.
kuvuka|to cross|Angalia kabla ya kuvuka.|Look before you cross.

#feelings|How you feel
furaha|happiness|Nina furaha leo.|I'm happy today.
huzuni|sadness|Habari hiyo ilileta huzuni.|That news brought sadness.
hasira|anger|Ana hasira sana.|She's very angry.
wasiwasi|worry|Usiwe na wasiwasi.|Don't worry.
aibu|shame, shyness|Ninaona aibu.|I feel embarrassed.
hofu|fear|Nilikuwa na hofu.|I was afraid.
upweke|loneliness|Mwanzoni nilihisi upweke.|At first I felt lonely.
hamu|longing, appetite|Nina hamu ya kwenda pwani.|I'm longing to go to the coast.
kufurahi|to be glad|Nimefurahi kukuona.|I'm glad to see you.
kusikitika|to be sorry, sad|Ninasikitika kusikia hivyo.|I'm sorry to hear that.
kukasirika|to get angry|Usikasirike.|Don't get angry.
kulia|to cry|Mtoto analia.|The child is crying.
kucheka|to laugh|Tulicheka sana.|We laughed a lot.
kutabasamu|to smile|Alitabasamu aliponiona.|She smiled when she saw me.
kushangaa|to be amazed|Nilishangaa sana.|I was very surprised.
kuchoka|to get tired|Miguu yangu imechoka.|My legs are tired.
kukosa|to miss, to lack|Nilikosa basi.|I missed the bus.
kuhisi|to feel|Ninahisi baridi.|I feel cold.
kutamani|to long for, to wish|Ninatamani kurudi.|I long to go back.
kutulia|to calm down|Tulia kwanza.|Calm down first.

#glue2|Connectors for long sentences
kwamba|that|Najua kwamba utaweza.|I know that you'll manage.
ili|so that|Kula ili upate nguvu.|Eat so that you get strength.
ingawa|although|Ingawa ni ghali, nitanunua.|Although it's expensive, I'll buy it.
hata hivyo|however, even so|Hata hivyo, ninakupenda.|Even so, I love you.
isipokuwa|except|Wote walikuja isipokuwa Juma.|Everyone came except Juma.
badala ya|instead of|Kunywa maji badala ya soda.|Drink water instead of soda.
licha ya|in spite of|Tulienda licha ya mvua.|We went in spite of the rain.
kwa hivyo|therefore, so|Nimechoka, kwa hivyo nitalala.|I'm tired, so I'll sleep.
pamoja na|together with|Nilienda pamoja na Achieng.|I went together with Achieng.
bila|without|Chai bila maziwa.|Tea without milk.
kabla ya|before|Osha mikono kabla ya kula.|Wash your hands before eating.
baada ya|after|Tukutane baada ya kazi.|Let's meet after work.
tangu|since|Yuko hapa tangu jana.|He's been here since yesterday.
mpaka|until, up to|Ngoja mpaka nirudi.|Wait until I come back.
wakati|when, time|Wakati nilikuwa mtoto, tulikaa kijijini.|When I was a child, we lived in the village.
kuhusu|about|Niambie kuhusu familia yako.|Tell me about your family.
kulingana na|according to|Kulingana na Otieno, soko limefungwa.|According to Otieno, the market is closed.
hasa|especially|Ninapenda matunda, hasa maembe.|I like fruit, especially mangoes.
kwanza kabisa|first of all|Kwanza kabisa, asante.|First of all, thank you.
au sivyo|or else|Harakisha, au sivyo tutachelewa.|Hurry, or else we'll be late.

#verbs_talk|Talking and thinking
kuongea|to talk|Tunaongea kwa Kiswahili.|We're talking in Swahili.
kuzungumza|to converse, to speak|Alizungumza na wazazi.|She spoke with the parents.||More formal than kuongea.
kujibu|to answer|Jibu swali langu.|Answer my question.
kueleza|to explain|Eleza tena, tafadhali.|Explain again, please.
kusimulia|to tell a story|Babu alitusimulia hadithi.|Grandfather told us a story.
kuahidi|to promise|Aliahidi kurudi.|He promised to come back.
kukubali|to agree, to accept|Amekubali bei yangu.|She's accepted my price.
kukataa|to refuse|Alikataa kulipa.|He refused to pay.
kulalamika|to complain|Usilalamike kila siku.|Don't complain every day.
kushauri|to advise|Alinishauri ninunue nyumba.|She advised me to buy a house.
kufikiria|to think about|Nitafikiria kuhusu hilo.|I'll think about that.
kuamua|to decide|Tumeamua kubaki.|We've decided to stay.
kuchagua|to choose|Chagua moja.|Choose one.
kupanga|to plan, to arrange, to rent|Tunapanga safari.|We're planning a trip.
kukosea|to make a mistake|Samahani, nimekosea.|Sorry, I made a mistake.
kusahihisha|to correct|Nisahihishe nikikosea.|Correct me if I make a mistake.
kutafsiri|to translate|Unaweza kutafsiri hii?|Can you translate this?
kumaanisha|to mean|Neno hili linamaanisha nini?|What does this word mean?
kuandika|to write|Andika jina lako.|Write your name.
kusoma|to read, to study|Ninasoma kitabu cha Kiswahili.|I'm reading a Swahili book.

#abstract|Ideas for real conversations
maisha|life|Maisha ni mazuri hapa.|Life is good here.
ukweli|truth|Ukweli ni kwamba sijui.|The truth is I don't know.
uongo|lie|Huo ni uongo.|That's a lie.
tatizo|problem|Tatizo liko wapi?|Where's the problem?|matatizo
suluhisho|solution|Tumepata suluhisho.|We've found a solution.|masuluhisho
sababu|reason|Sababu ni nini?|What's the reason?
maoni|opinion, views|Maoni yako ni gani?|What's your opinion?
wazo|idea|Una wazo zuri.|You have a good idea.|mawazo
swali|question|Nina swali moja.|I have one question.|maswali
jibu|answer|Jibu lako ni sahihi.|Your answer is correct.|majibu
bahati|luck|Una bahati leo.|You're lucky today.
nafasi|chance, space|Nipe nafasi nyingine.|Give me another chance.
uwezo|ability|Ana uwezo mkubwa.|She has great ability.
uhuru|freedom, independence|Barabara ya Uhuru iko wapi?|Where is Uhuru Road?
amani|peace|Tunataka amani.|We want peace.
upendo|love|Upendo ni muhimu.|Love is important.
heshima|respect|Ongea kwa heshima.|Speak with respect.
tofauti|difference, different|Tofauti ni nini?|What's the difference?
utamaduni|culture|Ninapenda utamaduni wenu.|I like your culture.|tamaduni
mfano|example|Nipe mfano.|Give me an example.|mifano

#housing|Renting a home
kodi|rent|Kodi hulipwa tarehe tano.|Rent is paid on the fifth.
mwenye nyumba|landlord, landlady|Mwenye nyumba ni mkarimu.|The landlord is kind.|wenye nyumba
mpangaji|tenant|Sisi ni wapangaji wapya.|We're the new tenants.|wapangaji
mkataba|contract|Soma mkataba vizuri.|Read the contract carefully.|mikataba
ghorofa|storey, block of flats|Tunaishi ghorofa ya tatu.|We live on the third floor.
ngazi|stairs, ladder|Panda ngazi.|Go up the stairs.
bafu|bathroom|Bafu ni safi.|The bathroom is clean.|bafu
sebule|living room|Sebule ina madirisha makubwa.|The living room has big windows.
chumba cha kulala|bedroom|Kuna vyumba vitatu vya kulala.|There are three bedrooms.|vyumba vya kulala
paa|roof|Paa ni jipya.|The roof is new.
lango|gate|Lango hufungwa usiku.|The gate is closed at night.|malango|Kenyans mostly say gate.
bustani|garden|Tuna bustani ndogo.|We have a small garden.
tangi|water tank|Tangi limejaa maji.|The tank is full of water.|matangi
usalama|safety, security|Usalama hapa ni mzuri.|Security here is good.
kelele|noise|Kuna kelele nyingi usiku.|There's a lot of noise at night.
jengo|building|Jengo hili ni jipya.|This building is new.|majengo
kuhama|to move out|Tutahama mwezi ujao.|We'll move out next month.
kuhamia|to move to|Alihamia Nakuru.|She moved to Nakuru.
kukodisha|to rent out, to hire out|Wanakodisha nyumba.|They rent out houses.
samani|furniture|Nyumba ina samani.|The house has furniture.||Kenyans mostly say furniture.

#office|Offices and documents
ofisi|office|Ofisi imefungwa.|The office is closed.
kitambulisho|ID card|Nionyeshe kitambulisho chako.|Show me your ID.|vitambulisho
pasipoti|passport|Pasipoti yangu iko hotelini.|My passport is at the hotel.
fomu|form|Jaza fomu hii.|Fill in this form.
sahihi|signature, also correct|Weka sahihi yako hapa.|Put your signature here.
tarehe|date|Leo ni tarehe gani?|What's the date today?
nakala|copy|Tengeneza nakala mbili.|Make two copies.
barua|letter|Nimepokea barua.|I've received a letter.
cheti|certificate|Cheti cha kuzaliwa kiko wapi?|Where's the birth certificate?|vyeti
kibali|permit|Ninaomba kibali cha kazi.|I'm applying for a work permit.|vibali
sheria|law|Sheria ni sheria.|The law is the law.
serikali|government|Hii ni ofisi ya serikali.|This is a government office.
foleni|queue|Foleni ni ndefu leo.|The queue is long today.
huduma|service|Huduma hapa ni nzuri.|The service here is good.
afisa|officer, official|Afisa atakuja sasa hivi.|The officer will come right now.|maafisa
msaada|help|Asante kwa msaada wako.|Thank you for your help.
kujaza|to fill|Nimejaza fomu.|I've filled in the form.
kuthibitisha|to confirm|Thibitisha jina lako.|Confirm your name.
kusubiri|to wait|Tafadhali subiri hapa.|Please wait here.
rasmi|official|Hii ni barua rasmi.|This is an official letter.

#illness|Feeling ill
ugonjwa|illness, disease|Ugonjwa huu unatibika.|This illness can be treated.|magonjwa
homa|fever, flu|Mtoto ana homa.|The child has a fever.
kikohozi|cough|Nina kikohozi.|I have a cough.
mafua|a cold|Nimepata mafua.|I've caught a cold.
maumivu|pain|Maumivu yamepungua.|The pain has eased.
kizunguzungu|dizziness|Nina kizunguzungu.|I feel dizzy.
kidonda|sore, wound|Safisha kidonda.|Clean the wound.|vidonda
jeraha|injury|Jeraha si kubwa.|The injury isn't big.|majeraha
kipimo|test, measurement|Kipimo kinaonyesha nini?|What does the test show?|vipimo
sindano|injection, needle|Sipendi sindano.|I don't like injections.
kidonge|tablet, pill|Meza kidonge kimoja.|Take one tablet.|vidonge
daktari|doctor|Daktari yuko?|Is the doctor in?|madaktari
muuguzi|nurse|Muuguzi alinisaidia.|The nurse helped me.|wauguzi
mjamzito|pregnant woman|Dada yangu ni mjamzito.|My sister is pregnant.|wajawazito
kuumwa|to be ill, to be in pain|Ninaumwa na kichwa.|I have a headache.
kupona|to recover|Umepona?|Have you recovered?
kukohoa|to cough|Anakohoa usiku.|He coughs at night.
kupumua|to breathe|Pumua polepole.|Breathe slowly.
kuvimba|to swell|Mguu umevimba.|The leg is swollen.
kuanguka|to fall|Alianguka njiani.|She fell on the road.

#work|Work and business
kazi|work, job|Ninatafuta kazi.|I'm looking for a job.
biashara|business|Biashara ni nzuri leo.|Business is good today.
mfanyakazi|worker, employee|Tuna wafanyakazi watano.|We have five employees.|wafanyakazi
mfanyabiashara|businessperson, trader|Yeye ni mfanyabiashara.|He's a businessman.|wafanyabiashara
mteja|customer|Mteja anangoja.|A customer is waiting.|wateja
bosi|boss|Bosi wangu yuko safarini.|My boss is travelling.|mabosi
mkutano|meeting|Mkutano umeisha.|The meeting is over.|mikutano
mkulima|farmer|Mkulima anauza mahindi.|The farmer sells maize.|wakulima
mwandishi|writer|Dada yake ni mwandishi.|His sister is a writer.|waandishi
mhandisi|engineer|Kaka yangu ni mhandisi.|My brother is an engineer.|wahandisi
mwanafunzi|student|Bado mimi ni mwanafunzi.|I'm still a student.|wanafunzi
mwanasheria|lawyer|Muulize mwanasheria.|Ask a lawyer.|wanasheria
mpishi|cook, chef|Mpishi ni mzuri.|The cook is good.|wapishi
mvuvi|fisherman|Wavuvi wanarudi asubuhi.|The fishermen return in the morning.|wavuvi
ujuzi|skill, know-how|Kazi hii inahitaji ujuzi.|This job needs skill.
uzoefu|experience|Nina uzoefu wa miaka mitano.|I have five years' experience.
likizo|holiday, leave|Niko likizo.|I'm on leave.
kuajiri|to employ|Wanaajiri watu wapya.|They're hiring new people.
kustaafu|to retire|Baba alistaafu mwaka jana.|Dad retired last year.
kufaulu|to succeed, to pass|Umefaulu mtihani!|You've passed the exam!

#farm|On the farm
shamba|farm, field|Shamba lao ni kubwa.|Their farm is big.|mashamba
mbegu|seed|Tunapanda mbegu leo.|We're planting seeds today.
udongo|soil|Udongo huu ni mzuri.|This soil is good.
jembe|hoe|Lima kwa jembe.|Dig with a hoe.|majembe
mbolea|manure, fertiliser|Mbolea ni ghali.|Fertiliser is expensive.
gunia|sack|Gunia moja la viazi.|One sack of potatoes.|magunia
mavuno|harvest|Mavuno yalikuwa mazuri.|The harvest was good.
ghala|granary, store|Mahindi yako kwenye ghala.|The maize is in the store.|maghala
ng'ombe|cow, cattle|Tuna ng'ombe wawili.|We have two cows.
mbuzi|goat|Mbuzi wanakula majani.|The goats are eating leaves.
kondoo|sheep|Kondoo wamepotea.|The sheep are lost.
nguruwe|pig|Anafuga nguruwe.|He keeps pigs.
jogoo|cockerel|Jogoo aliwika.|The cockerel crowed.
punda|donkey|Punda amebeba maji.|The donkey is carrying water.
nyuki|bee|Nyuki wanatengeneza asali.|Bees make honey.
kulima|to dig, to farm|Wanalima chai.|They grow tea.
kuvuna|to harvest|Tutavuna Agosti.|We'll harvest in August.
kufuga|to keep animals|Wanafuga kuku.|They keep chickens.
kumwagilia|to water, to irrigate|Mwagilia mimea jioni.|Water the plants in the evening.
mmea|plant|Mmea huu unakua haraka.|This plant grows fast.|mimea

#animals|Wild animals
mnyama|animal|Yule ni mnyama gani?|What's that animal?|wanyama
simba|lion|Simba wamelala.|The lions are asleep.
tembo|elephant|Tembo ni mkubwa.|An elephant is big.||Also ndovu.
twiga|giraffe|Twiga ana shingo ndefu.|A giraffe has a long neck.
punda milia|zebra|Punda milia wanakimbia.|The zebras are running.
chui|leopard|Chui huwinda usiku.|Leopards hunt at night.
duma|cheetah|Duma hukimbia haraka sana.|A cheetah is very fast.
nyati|buffalo|Nyati ni hatari.|Buffalo are dangerous.
kifaru|rhino|Vifaru ni wachache.|There are few rhinos.|vifaru
kiboko|hippo|Viboko wako majini.|The hippos are in the water.|viboko
mamba|crocodile|Kuna mamba mtoni.|There are crocodiles in the river.
fisi|hyena|Nilisikia fisi usiku.|I heard a hyena at night.
nyani|baboon|Nyani waliiba chakula.|Baboons stole the food.
tumbili|vervet monkey|Tumbili ameingia jikoni.|A monkey has got into the kitchen.
swala|gazelle, antelope|Swala wanakula nyasi.|The gazelles are eating grass.
nyoka|snake|Nyoka yuko wapi?|Where's the snake?
mbuni|ostrich|Mbuni haruki.|An ostrich doesn't fly.
mbwa|dog|Mbwa wako ni mkali?|Is your dog fierce?
paka|cat|Paka anakunywa maziwa.|The cat is drinking milk.
mdudu|insect|Wadudu ni wengi hapa.|There are a lot of insects here.|wadudu

#news|News and society
habari|news|Habari hizi ni za kweli?|Is this news true?
gazeti|newspaper|Ninasoma gazeti.|I'm reading a newspaper.|magazeti
redio|radio|Washa redio.|Turn on the radio.
rais|president|Rais atahutubia leo.|The president will give a speech today.|marais
waziri|minister|Waziri alitembelea shule.|The minister visited a school.|mawaziri
mbunge|member of parliament|Mbunge wetu ni nani?|Who's our MP?|wabunge
uchaguzi|election|Uchaguzi utakuwa lini?|When will the election be?|chaguzi
kura|vote|Nilipiga kura.|I voted.
maandamano|protest march|Kuna maandamano mjini.|There's a protest in town.
polisi|police|Polisi wamefika.|The police have arrived.
mahakama|court|Kesi iko mahakamani.|The case is in court.
ufisadi|corruption|Watu wamechoka na ufisadi.|People are tired of corruption.
haki|rights, justice|Hiyo ni haki yako.|That's your right.
umaskini|poverty|Umaskini umepungua.|Poverty has gone down.
uchumi|economy|Uchumi unakua.|The economy is growing.
mwananchi|citizen|Wananchi wanalalamika.|Citizens are complaining.|wananchi
nchi|country|Nchi yetu ni nzuri.|Our country is beautiful.
jamii|community, society|Jamii yetu inasaidiana.|Our community helps each other.
kutangaza|to announce|Walitangaza habari jana.|They announced the news yesterday.
kutokea|to happen|Nini kilitokea?|What happened?

#events|Ceremonies and holidays
harusi|wedding|Harusi ni Jumamosi.|The wedding is on Saturday.
bibi harusi|bride|Bibi harusi amefika.|The bride has arrived.
bwana harusi|groom|Bwana harusi amechelewa.|The groom is late.
sherehe|celebration, party|Karibu kwenye sherehe.|Welcome to the party.
zawadi|present, gift|Nimekuletea zawadi.|I've brought you a present.
siku ya kuzaliwa|birthday|Leo ni siku yangu ya kuzaliwa.|Today is my birthday.
mazishi|funeral, burial|Mazishi yalikuwa jana.|The funeral was yesterday.
msiba|bereavement, tragedy|Wana msiba nyumbani.|They've had a death in the family.|misiba
marehemu|the late, deceased person|Marehemu alikuwa mwalimu.|The deceased was a teacher.
mchango|contribution|Huu ni mchango wangu.|This is my contribution.|michango
harambee|community fundraiser|Kuna harambee kesho.|There's a fundraiser tomorrow.||Literally, all pull together.
sikukuu|public holiday, festival|Kesho ni sikukuu.|Tomorrow is a holiday.
Krismasi|Christmas|Tutaenda kijijini Krismasi.|We'll go to the village at Christmas.
ngoma|drum, traditional dance|Walicheza ngoma.|They danced a traditional dance.
wimbo|song|Ninapenda wimbo huu.|I love this song.|nyimbo
muziki|music|Muziki ni mzuri.|The music is good.
kuimba|to sing|Wanaimba vizuri.|They sing well.
kusherehekea|to celebrate|Tutasherehekea pamoja.|We'll celebrate together.
kualika|to invite|Walitualika kwenye harusi.|They invited us to the wedding.
baraka|blessing|Watoto ni baraka.|Children are a blessing.

#idioms|Idioms: not what they seem
kupiga picha|to take a photo|Naweza kupiga picha?|May I take a photo?||Literally, to hit a picture.
kupiga simu|to phone|Nitapiga simu baadaye.|I'll phone later.||To hit a phone.
kupiga pasi|to iron|Piga pasi shati hili.|Iron this shirt.
kupiga kelele|to make noise, to shout|Usipige kelele.|Don't make noise.
kupiga hatua|to make progress|Umepiga hatua kubwa.|You've made great progress.||To hit a step.
kukata tamaa|to give up hope|Usikate tamaa.|Don't give up.||To cut desire.
kushika mkono|to support, to shake hands|Marafiki walinishika mkono.|My friends supported me.||To hold the hand.
kula rushwa|to take bribes|Alikula rushwa.|He took a bribe.||To eat a bribe.
kufa moyo|to lose heart|Usife moyo.|Don't lose heart.||To die at heart.
kutia moyo|to encourage|Maneno yako yalinitia moyo.|Your words encouraged me.||To put in heart.
kuona haya|to feel shy, ashamed|Anaona haya kuongea.|She's shy about speaking.||To see shame.
kujikaza|to pull yourself together|Jikaze, utaweza.|Be strong, you'll manage.
kichwa kigumu|stubborn person|Ana kichwa kigumu.|He's stubborn.||Literally, he has a hard head.
moyo mweupe|a pure heart|Ana moyo mweupe.|She's kind-hearted.||Literally, a white heart.
kwenda haja|to go to the toilet|Naomba kwenda haja.|May I go to the toilet.||Polite. Literally, to go for a need.

#verbs_move|Moving things and yourself
kukimbia|to run|Usikimbie barabarani.|Don't run in the road.
kusimama|to stand, to stop|Simama kidogo.|Stop for a moment.
kukaa|to sit, to stay|Kaa hapa karibu nami.|Sit here next to me.
kuketi|to sit down|Tafadhali keti.|Please sit down.
kuinua|to lift|Nisaidie kuinua meza.|Help me lift the table.
kubeba|to carry|Naweza kubeba mfuko wako.|I can carry your bag.
kuweka|to put, to keep|Weka funguo mezani.|Put the keys on the table.
kuchukua|to take|Chukua yote.|Take all of it.
kupeleka|to take (to a place)|Mpeleke hospitali.|Take him to hospital.
kurudisha|to return something|Rudisha kitabu changu.|Return my book.
kushika|to hold, to catch|Shika mkono wangu.|Hold my hand.
kutupa|to throw away|Usitupe chakula.|Don't throw food away.
kuvuta|to pull, also to smoke|Vuta mlango.|Pull the door.
kusukuma|to push|Tulisukuma gari.|We pushed the car.
kugeuka|to turn round|Geuka, yuko nyuma yako.|Turn round, she's behind you.
kupita|to pass|Tupite njia hii.|Let's go this way.
kufuatana|to go together|Tulifuatana mpaka sokoni.|We went together to the market.
kuruka|to jump, to fly|Ndege wanaruka juu.|The birds are flying high.
kuogelea|to swim|Unajua kuogelea?|Can you swim?
kuharakisha|to hurry|Harakisha, basi linaondoka!|Hurry, the bus is leaving!

#verbs_life|Verbs that turn up everywhere
kuwa|to be, to become|Nataka kuwa daktari.|I want to be a doctor.
kuwa na|to have|Ningependa kuwa na nyumba.|I'd like to have a house.
kuweza|to be able|Unaweza kuja leo?|Can you come today?
kubaki|to remain|Baki nyumbani.|Stay at home.
kuonekana|to appear, to seem|Unaonekana umechoka.|You look tired.
kuonyesha|to show|Nionyeshe njia.|Show me the way.
kuishi|to live|Tunaishi mjini.|We live in town.
kuzaliwa|to be born|Alizaliwa Kisumu.|She was born in Kisumu.
kukua|to grow|Watoto wanakua haraka.|Children grow fast.
kufa|to die|Mti huu umekufa.|This tree has died.
kushinda|to win, to spend the day|Timu yetu ilishinda.|Our team won.
kushindwa|to fail, to lose|Nilishindwa kufungua.|I failed to open it.
kuendelea|to continue|Endelea hivyo hivyo.|Carry on just like that.
kuongeza|to add, to increase|Ongeza maji kidogo.|Add a little water.
kupungua|to decrease|Bei imepungua.|The price has gone down.
kujenga|to build|Wanajenga shule mpya.|They're building a new school.
kuharibu|to spoil, to destroy|Mvua iliharibu barabara.|The rain ruined the road.
kuzuia|to prevent, to block|Gari linazuia mlango.|A car is blocking the entrance.
kuhitaji|to need|Tunahitaji muda zaidi.|We need more time.
kubadilika|to change|Nairobi imebadilika sana.|Nairobi has changed a lot.

#qualities|More describing words
nzito|heavy|Mifuko hii ni mizito.|These bags are heavy.
nyepesi|light, easy|Sanduku hili ni jepesi.|This suitcase is light.
nene|thick, fat|Nataka kitambaa kinene.|I want thick cloth.
nyembamba|thin, narrow|Barabara ni nyembamba.|The road is narrow.
fupi|short|Hadithi hii ni fupi.|This story is short.
pana|wide|Mto huu ni mpana.|This river is wide.
kavu|dry|Nipe taulo kavu.|Give me a dry towel.
laini|soft, smooth|Mkate huu ni laini.|This bread is soft.
chafu|dirty|Vyombo ni vichafu.|The dishes are dirty.
tupu|empty|Chupa ni tupu.|The bottle is empty.
wazi|open|Dirisha liko wazi.|The window is open.
bovu|rotten, broken|Mayai mawili ni mabovu.|Two eggs are bad.
kali|fierce, sharp, sour|Kisu hiki ni kikali.|This knife is sharp.
chungu|bitter|Dawa hii ni chungu.|This medicine is bitter.
kamili|complete, exact|Ni saa tatu kamili.|It's exactly nine o'clock.
sahihi|correct|Jibu hilo ni sahihi.|That answer is correct.
muhimu|important|Hii ni siku muhimu.|This is an important day.
hatari|dangerous|Njia hii ni hatari usiku.|This path is dangerous at night.
maalum|special|Leo ni siku maalum.|Today is a special day.
maarufu|famous|Yeye ni mwimbaji maarufu.|She's a famous singer.
tayari|ready, already|Uko tayari?|Are you ready?
chache|few|Watu wachache walikuja.|A few people came.

#time2|Time, months and dates
wiki|week|Nitakaa wiki mbili.|I'll stay two weeks.
mwezi|month, also moon|Mwezi huu nina kazi nyingi.|I have a lot of work this month.|miezi
mwaka|year|Nimekaa hapa mwaka mmoja.|I've been here one year.|miaka
dakika|minute|Subiri dakika tano.|Wait five minutes.
muda|period of time|Sina muda leo.|I have no time today.
juzi|the day before yesterday|Alifika juzi.|He arrived the day before yesterday.
kesho kutwa|the day after tomorrow|Tutaonana kesho kutwa.|See you the day after tomorrow.
alfajiri|dawn|Tuliondoka alfajiri.|We left at dawn.
adhuhuri|noon|Jua ni kali adhuhuri.|The sun is fierce at noon.
usiku wa manane|the dead of night|Aliniamsha usiku wa manane.|She woke me in the dead of night.
zamani|long ago|Zamani hapa palikuwa msitu.|Long ago there was a forest here.
hivi karibuni|recently, soon|Nilihamia hivi karibuni.|I moved in recently.
sasa hivi|right now|Njoo sasa hivi.|Come right now.
bado kidogo|not quite yet, soon|Chakula? Bado kidogo.|The food? Almost.
mara moja|once, at once|Nimefika Lamu mara moja.|I've been to Lamu once.
kila wakati|all the time|Anacheka kila wakati.|She laughs all the time.
kamwe|never|Sitasahau kamwe.|I'll never forget.
Januari|January|Nitafika Januari.|I'll arrive in January.||The rest are close to English: Februari, Machi, Aprili, Mei, Juni, Julai, Agosti, Septemba, Oktoba, Novemba, Desemba.
wiki ijayo|next week|Tukutane wiki ijayo.|Let's meet next week.
mwaka ujao|next year|Watarudi mwaka ujao.|They'll come back next year.

#quantity|How much, how many
kila|every|Kila mtu anajua hilo.|Everyone knows that.
baadhi ya|some of|Baadhi ya watu walikataa.|Some of the people refused.
wengi|many (people)|Watu wengi wanakaa hapa.|Many people live here.
wengine|others|Wengine walienda nyumbani.|Others went home.
kidogo|a little|Ongeza sukari kidogo.|Add a little sugar.
kutosha|to be enough|Maji hayatoshi.|There isn't enough water.
zaidi|more|Nataka zaidi.|I want more.
mno|too, far too|Ni moto mno.|It's far too hot.
karibu|nearly, near|Karibu watu mia moja walikuja.|Nearly a hundred people came.
angalau|at least|Kaa angalau siku mbili.|Stay at least two days.
hata|even|Hata mimi sijui.|Even I don't know.
wote|all (people)|Karibuni wote!|Welcome, all of you!
robo|quarter|Nipe robo ya nyama.|Give me a quarter of meat.
theluthi|third|Theluthi moja imebaki.|One third is left.
asilimia|per cent|Asilimia hamsini wanakubali.|Fifty per cent agree.
jozi|pair|Nataka jozi moja ya viatu.|I want one pair of shoes.
kipande|piece|Naomba kipande cha keki.|May I have a piece of cake.|vipande
kikundi|small group|Kikundi chetu kina watu kumi.|Our group has ten people.|vikundi
nambari|number|Nambari ya nyumba ni gani?|What's the house number?||Also namba.
milioni|million|Nyumba hii ni milioni tano.|This house is five million.

#body2|The rest of the body
uso|face|Osha uso wako.|Wash your face.|nyuso
mdomo|mouth, lip|Fungua mdomo.|Open your mouth.|midomo
pua|nose|Pua yangu imeziba.|My nose is blocked.
shingo|neck|Shingo inaniuma.|My neck hurts.
bega|shoulder|Bega langu limevimba.|My shoulder is swollen.|mabega
kifua|chest|Kifua kinaniuma.|My chest hurts.|vifua
kidole|finger, toe|Nimekata kidole.|I've cut my finger.|vidole
ukucha|fingernail|Kata kucha zako.|Cut your nails.|kucha
goti|knee|Alianguka, akaumia goti.|He fell and hurt his knee.|magoti
ngozi|skin, leather|Ngozi yangu ni kavu.|My skin is dry.
mfupa|bone|Mfupa umevunjika.|The bone is broken.|mifupa
moyo|heart|Moyo wangu unapiga haraka.|My heart is beating fast.|mioyo
ubongo|brain|Ubongo unahitaji usingizi.|The brain needs sleep.
ulimi|tongue|Nimeuma ulimi.|I've bitten my tongue.|ndimi
mwili|body|Mwili wote unaniuma.|My whole body aches.|miili
jasho|sweat|Nilitoka jasho.|I sweated.
usingizi|sleep|Nina usingizi.|I'm sleepy.
afya|health|Afya yako ni muhimu.|Your health is important.
mapafu|lungs|Sigara huharibu mapafu.|Cigarettes damage the lungs.
nguvu|strength|Sina nguvu leo.|I have no strength today.

#market2|Selling, buying, bargaining
muuzaji|seller|Muuzaji alinipunguzia.|The seller gave me a discount.|wauzaji
mnunuzi|buyer|Wanunuzi ni wengi leo.|There are a lot of buyers today.|wanunuzi
kibanda|stall, hut|Kibanda chake kiko mbele.|Her stall is up ahead.|vibanda
mizani|weighing scale|Weka kwenye mizani.|Put it on the scale.
kupima|to weigh, to measure, to test|Pima tena, tafadhali.|Weigh it again, please.
bidhaa|goods|Bidhaa hizi zinatoka wapi?|Where do these goods come from?
jumla|total, wholesale|Bei ya jumla ni ngapi?|What's the wholesale price?
rejareja|retail|Tunauza rejareja tu.|We only sell retail.
punguzo|discount|Kuna punguzo leo?|Is there a discount today?
bei nafuu|affordable price|Hapa kuna bei nafuu.|Prices are affordable here.
debe|large tin (a market measure)|Debe la viazi ni pesa ngapi?|How much is a tin of potatoes?|madebe
fungu|heap, small pile|Nipe mafungu mawili.|Give me two heaps.|mafungu
pasheni|passion fruit|Ninapenda juisi ya pasheni.|I like passion fruit juice.||Everyone in Kenya says passion.
stafeli|soursop|Stafeli ni tamu sana.|Soursop is very sweet.
zabibu|grapes, raisins|Zabibu ni ghali hapa.|Grapes are expensive here.
muhogo|cassava|Tunakaanga muhogo.|We fry cassava.|mihogo
kunde|cowpeas, cowpea leaves|Kunde ziko?|Do you have cowpea leaves?
uyoga|mushrooms|Uyoga unapatikana wapi?|Where can I get mushrooms?
mboga za majani|leafy greens|Kula mboga za majani.|Eat your greens.
mbichi|raw, unripe, fresh|Ndizi hizi ni mbichi.|These bananas are unripe.
mbivu|ripe|Nataka ndizi mbivu.|I want ripe bananas.
kuoza|to rot|Nyanya hizi zimeoza.|These tomatoes have gone bad.

#town|Around town
jiji|city|Nairobi ni jiji kubwa.|Nairobi is a big city.|majiji
kijiji|village|Kijiji chao kiko mbali.|Their village is far.|vijiji
mtaa|street, neighbourhood|Mtaa wetu ni mtulivu.|Our neighbourhood is quiet.|mitaa
kituo cha basi|bus station|Kituo cha basi kiko wapi?|Where's the bus station?|vituo vya basi
taa za barabarani|traffic lights|Pinda kwenye taa za barabarani.|Turn at the traffic lights.
njia panda|junction|Shukia njia panda.|Get off at the junction.
kinyozi|barber|Kinyozi amefungua?|Is the barber open?|vinyozi
saluni|hair salon|Ninaenda saluni.|I'm going to the salon.
mkahawa|café, restaurant|Tukutane kwenye mkahawa.|Let's meet at the café.|mikahawa
maktaba|library|Maktaba inafungwa saa kumi na moja.|The library closes at five.
uwanja|field, stadium, ground|Uwanja umejaa watu.|The stadium is full of people.|viwanja
bwawa|dam, pool|Bwawa la kuogelea ni safi.|The swimming pool is clean.|mabwawa
chuo kikuu|university|Anasoma chuo kikuu.|She studies at university.|vyuo vikuu
kiwanda|factory|Anafanya kazi kiwandani.|He works in a factory.|viwanda
kaunti|county|Tuko kaunti gani?|Which county are we in?
mtaro|ditch, drain|Mtaro umejaa maji.|The ditch is full of water.|mitaro
kivuko|crossing, ferry|Kivuko kiko pale.|The crossing is over there.|vivuko
petroli|petrol|Petroli imeisha.|We've run out of petrol.
kuegesha|to park|Naweza kuegesha hapa?|Can I park here?
ramani|map|Tazama ramani.|Look at the map.

#phone|Phones and the internet
simu|phone|Simu yangu imezima.|My phone has gone off.
chaji|charge, battery power|Simu haina chaji.|The phone has no charge.
kuchaji|to charge|Naweza kuchaji simu hapa?|Can I charge my phone here?
muda wa maongezi|airtime|Nimenunua muda wa maongezi.|I've bought airtime.||In Kenya nearly always credit or airtime.
mtandao|network, internet|Mtandao uko chini.|The network is down.|mitandao
ujumbe|message|Nimekutumia ujumbe.|I've sent you a message.|jumbe
picha|picture|Nitumie picha.|Send me the picture.
nenosiri|password|Nenosiri la wifi ni gani?|What's the wifi password?||Kenyans mostly say password.
tovuti|website|Tovuti haifunguki.|The website won't open.
programu|app, program|Pakua programu hii.|Download this app.
kupakua|to download|Ninapakua video.|I'm downloading a video.
kompyuta|computer|Kompyuta yangu ni ya zamani.|My computer is old.
barua pepe|email|Nitumie barua pepe.|Send me an email.
kubonyeza|to press|Bonyeza hapa.|Press here.
kufuta|to delete, to wipe|Futa ujumbe huo.|Delete that message.
kutafuta mtandaoni|to search online|Tafuta mtandaoni.|Search online.
skrini|screen|Skrini imepasuka.|The screen has cracked.
kukatika|to be cut off|Simu imekatika.|The call was cut off.

#school|School and learning
kitabu|book|Kitabu hiki ni changu.|This book is mine.|vitabu
kalamu|pen|Una kalamu?|Do you have a pen?
karatasi|paper|Andika kwenye karatasi.|Write on paper.
darasa|class, classroom|Darasa lina watoto arobaini.|The class has forty children.|madarasa
somo|lesson, subject|Somo la leo ni rahisi.|Today's lesson is easy.|masomo
mtihani|exam|Mtihani ulikuwa mgumu.|The exam was hard.|mitihani
neno|word|Neno hili ni gumu.|This word is difficult.|maneno
sentensi|sentence|Tunga sentensi moja.|Make one sentence.
sarufi|grammar|Sarufi ya Kiswahili ni ya kupendeza.|Swahili grammar is pleasing.
lugha|language|Unajua lugha ngapi?|How many languages do you know?
lafudhi|accent|Lafudhi yako ni nzuri.|Your accent is good.
kosa|mistake|Kila kosa ni somo.|Every mistake is a lesson.|makosa
kamusi|dictionary|Tafuta kwenye kamusi.|Look in the dictionary.
maana|meaning|Neno hili lina maana gani?|What does this word mean?
kufanya mazoezi|to practise, to exercise|Ninafanya mazoezi kila siku.|I practise every day.
kurudia|to repeat|Rudia baada yangu.|Repeat after me.
kuuliza|to ask|Uliza swali lolote.|Ask any question.
kujaribu|to try|Jaribu tena.|Try again.
karo|school fees|Karo imepanda mwaka huu.|School fees have gone up this year.
hadithi|story|Hadithi hiyo ni ya kweli?|Is that story true?

#nature|Land, water and sky
mlima|mountain|Mlima Kenya una theluji.|Mount Kenya has snow.|milima
mto|river, also pillow|Mto umejaa maji.|The river is full of water.|mito
ziwa|lake|Ziwa Victoria ni kubwa.|Lake Victoria is big.|maziwa
bahari|ocean, sea|Bahari ni tulivu leo.|The sea is calm today.
ufuo|beach|Ufuo wa Diani ni mzuri.|Diani beach is beautiful.|fuo
msitu|forest|Msitu wa Karura uko karibu.|Karura forest is nearby.|misitu
mti|tree|Tukae chini ya mti.|Let's sit under the tree.|miti
ua|flower|Nilimpa ua moja.|I gave her one flower.|maua
jani|leaf|Majani yameanguka.|The leaves have fallen.|majani
nyasi|grass|Ng'ombe wanakula nyasi.|The cows are eating grass.
jiwe|stone|Kuna mawe barabarani.|There are stones on the road.|mawe
mchanga|sand|Mchanga ni moto.|The sand is hot.
nyota|star|Nyota ni nyingi hapa.|There are a lot of stars here.
mbingu|heaven, sky|Tazama mbinguni.|Look up at the sky.
hewa|air|Hewa ni safi hapa.|The air is clean here.
moto|fire|Washa moto.|Light the fire.|mioto
kisiwa|island|Lamu ni kisiwa.|Lamu is an island.|visiwa
bonde|valley|Bonde la Ufa ni pana.|The Rift Valley is wide.|mabonde
jangwa|desert|Turkana kuna jangwa.|There's desert in Turkana.|majangwa
mazingira|environment|Tulinde mazingira.|Let's protect the environment.

#leisure|Free time and sport
mpira|ball, football|Unacheza mpira?|Do you play football?|mipira
timu|team|Timu yako ni gani?|What's your team?
mchezo|game, sport|Mchezo ulikuwa mzuri.|The game was good.|michezo
mbio|race, running|Wakenya hushinda mbio.|Kenyans win races.
mchezaji|player|Mchezaji huyu ni hodari.|This player is skilled.|wachezaji
bao|goal, also a board game|Tulifunga bao moja.|We scored one goal.|mabao
filamu|film|Filamu inaanza lini?|When does the film start?
kitabu cha hadithi|storybook|Nisomee kitabu cha hadithi.|Read me a storybook.|vitabu vya hadithi
karata|playing cards|Tucheze karata.|Let's play cards.
mapumziko|break, rest|Tuchukue mapumziko.|Let's take a break.
kucheza ngoma|to dance|Wanajua kucheza ngoma.|They know how to dance.
kupiga gitaa|to play guitar|Anapiga gitaa vizuri.|He plays guitar well.
kuchora|to draw|Mtoto anachora nyumba.|The child is drawing a house.
kupanda mlima|to climb a mountain|Tulipanda mlima Longonot.|We climbed Mount Longonot.
kutalii|to go sightseeing|Tunatalii Mombasa.|We're sightseeing in Mombasa.
kufurahia|to enjoy|Nilifurahia chakula.|I enjoyed the food.
mshindi|winner|Mshindi ni nani?|Who's the winner?|washindi
burudani|entertainment|Kuna burudani usiku.|There's entertainment at night.

#safety|Staying safe
dharura|emergency|Hii ni dharura.|This is an emergency.
gari la wagonjwa|ambulance|Ita gari la wagonjwa!|Call an ambulance!||Kenyans also say ambulance.
zimamoto|fire brigade|Ita zimamoto!|Call the fire brigade!
wizi|theft|Ninataka kuripoti wizi.|I want to report a theft.
kuiba|to steal|Mtu aliiba simu yangu.|Someone stole my phone.
kupoteza|to lose something|Nimepoteza pasipoti yangu.|I've lost my passport.
kupotea|to get lost|Tumepotea.|We're lost.
kuripoti|to report|Ripoti kwa polisi.|Report it to the police.
shahidi|witness|Kuna shahidi?|Is there a witness?|mashahidi
kukamata|to arrest, to catch|Polisi walimkamata.|The police arrested him.
kujificha|to hide|Mtoto amejificha.|The child is hiding.
kuokoa|to rescue, to save|Aliniokoa.|She saved me.
kuwa mwangalifu|to be careful|Kuwa mwangalifu!|Be careful!
onyo|warning|Hilo ni onyo.|That's a warning.|maonyo
ubalozi|embassy|Ubalozi wetu uko wapi?|Where's our embassy?
tishio|threat|Si tishio kubwa.|It isn't a big threat.|matishio
salama salimini|safe and sound|Tumefika salama salimini.|We've arrived safe and sound.
kushtuka|to be startled|Nilishtuka sana.|I got a real shock.

#world|Countries, people and languages
dunia|world|Dunia ni kubwa.|The world is big.
Mkenya|Kenyan|Mke wangu ni Mkenya.|My wife is Kenyan.|Wakenya
Mzungu|white person, foreigner|Watoto waliita, Mzungu!|The children called out, Mzungu!|Wazungu|Heard daily. Usually friendly.
Mwafrika|African|Wao ni Waafrika.|They're Africans.|Waafrika
Mtanzania|Tanzanian|Jirani yangu ni Mtanzania.|My neighbour is Tanzanian.|Watanzania
Afrika Mashariki|East Africa|Kiswahili ni lugha ya Afrika Mashariki.|Swahili is a language of East Africa.
Uganda|Uganda|Basi hili linaenda Uganda.|This bus goes to Uganda.
Ulaya|Europe|Familia yangu iko Ulaya.|My family is in Europe.
Marekani|USA|Aliishi Marekani.|She lived in the USA.
Kiingereza|English language|Tusiongee Kiingereza.|Let's not speak English.
Kifaransa|French language|Unajua Kifaransa?|Do you know French?
Kijerumani|German language|Ninajua Kijerumani kidogo.|I know a little German.
Kiarabu|Arabic language|Maneno mengi yametoka Kiarabu.|Many words come from Arabic.
Kikuyu|Kikuyu language|Mama anaongea Kikuyu.|Mum speaks Kikuyu.
Kijaluo|Luo language|Unaelewa Kijaluo?|Do you understand Luo?||Also Dholuo.
kabila|ethnic group|Kenya ina makabila mengi.|Kenya has many ethnic groups.|makabila|Asking someone's kabila can be sensitive.
mpaka wa nchi|border|Tulifika mpaka wa nchi.|We reached the border.|mipaka ya nchi
mtalii|tourist|Watalii wanapenda Mombasa.|Tourists love Mombasa.|watalii
raia|a citizen of a country|Yeye ni raia wa Kenya.|He's a citizen of Kenya.
bendera|flag|Bendera ya Kenya ina rangi nne.|Kenya's flag has four colours.

#faith|Faith and respect
Mungu|God|Mungu ni mwema.|God is good.
sala|prayer|Sala huanza saa nne.|Prayers start at ten.
kuomba Mungu|to pray|Wanaomba Mungu kila siku.|They pray every day.
Mkristo|Christian|Familia yao ni Wakristo.|Their family are Christians.|Wakristo
Mwislamu|Muslim|Rafiki yangu ni Mwislamu.|My friend is a Muslim.|Waislamu
mchungaji|pastor, also herder|Mchungaji anahubiri.|The pastor is preaching.|wachungaji
padri|priest|Padri aliwabariki.|The priest blessed them.|mapadri
imamu|imam|Imamu yuko msikitini.|The imam is at the mosque.|maimamu
Biblia|Bible|Anasoma Biblia.|She's reading the Bible.
Kurani|Quran|Anajifunza Kurani.|He's learning the Quran.
Pasaka|Easter|Tutasafiri Pasaka.|We'll travel at Easter.
Ramadhani|Ramadan|Wakati wa Ramadhani, watu hufunga.|During Ramadan people fast.
Idi|Eid|Idi njema!|Happy Eid!
imani|faith|Ana imani kubwa.|She has great faith.
dini|religion|Dini yako ni gani?|What's your religion?
kubariki|to bless|Mungu akubariki.|God bless you.
roho|spirit, soul|Ana roho nzuri.|He has a good soul.
shukrani|gratitude|Pokea shukrani zangu.|Accept my thanks.

#fillers|Little words that make you sound natural
yaani|I mean, that is|Yaani, sielewi kabisa.|I mean, I don't understand at all.
kwani|so, is it that|Kwani hujui?|What, you don't know?||In Kenya it often opens a surprised question.
hebu|come on, let's|Hebu tuone.|Let's see.
basi|so, enough, then|Basi, twende.|Right then, let's go.
haya|OK, alright|Haya, tuanze.|OK, let's start.
eti|supposedly, hey|Eti amehama.|Apparently he's moved out.
kwa kweli|honestly|Kwa kweli, sijui.|Honestly, I don't know.
kweli kabisa|absolutely true|Kweli kabisa!|Absolutely!
bila shaka|of course|Bila shaka nitakuja.|Of course I'll come.
sijui kama|I don't know if|Sijui kama atakubali.|I don't know if he'll agree.
unajua|you know|Unajua, nilisahau.|You know, I forgot.
unaona|you see|Unaona, si ngumu.|You see, it's not hard.
kumbe|so it turns out|Kumbe ulikuwa hapa!|So you were here all along!
afadhali|better, thank goodness|Afadhali umekuja!|Thank goodness you've come!
ole wako|woe to you|Ole wako ukichelewa!|You'll be in trouble if you're late!
jamani|oh dear, folks|Jamani, nisaidieni!|Folks, help me!
labda|maybe|Labda mvua itanyesha.|Maybe it will rain.
hasha|certainly not|Hasha! Sijasema hivyo.|Certainly not! I didn't say that.||Formal or playful.

#family2|Family, near and far
mzazi|parent|Kila mzazi anajua hilo.|Every parent knows that.|wazazi
mlezi|guardian, the person who raises you|Shangazi ni mlezi wangu.|My aunt is my guardian.|walezi
mtoto mchanga|baby|Mtoto mchanga amelala.|The baby is asleep.|watoto wachanga
kifungua mimba|firstborn|Dada yangu ndiye kifungua mimba.|My sister is the firstborn.|vifungua mimba
kitinda mimba|lastborn|Kitinda mimba hupendwa sana.|The lastborn is much loved.|vitinda mimba
mapacha|twins|Wana mapacha wawili.|They have a pair of twins.
shemeji|brother-in-law or sister-in-law|Shemeji yangu anatoka Meru.|My brother-in-law comes from Meru.|mashemeji
mama mkwe|mother-in-law|Mama mkwe wangu ni mpole.|My mother-in-law is gentle.
baba mkwe|father-in-law|Baba mkwe alinikaribisha vizuri.|My father-in-law welcomed me well.
ukoo|clan, wider family|Ukoo wetu ni mkubwa.|Our clan is big.|koo
jamaa|relative; guy|Jamaa zangu wanakaa Nakuru.|My relatives live in Nakuru.||In casual talk it also just means guy.
yatima|orphan|Walimlea mtoto yatima.|They raised an orphan.|mayatima
mjane|widow|Mjane huyo ana duka.|That widow has a shop.|wajane
utoto|childhood|Nakumbuka utoto wangu.|I remember my childhood.
ujana|youth|Alisafiri sana katika ujana wake.|He travelled a lot in his youth.
uzee|old age|Uzee una hekima yake.|Old age has its wisdom.
mtundu|naughty, mischievous person|Mtoto huyu ni mtundu.|This child is naughty.|watundu
kulea|to raise a child|Ni kazi kubwa kulea watoto.|It's a big job to raise children.
kufanana|to look alike|Wewe na dada yako mnafanana.|You and your sister look alike.

#adverbs|How, how often, luckily
haraka|fast, quickly|Unaongea haraka sana.|You speak very fast.
taratibu|gently, without rushing|Funga mlango taratibu.|Close the door gently.
vizuri|well|Nimelala vizuri.|I slept well.
vibaya|badly|Aliandika vibaya.|He wrote badly.
ghafla|suddenly|Gari lilisimama ghafla.|The car stopped suddenly.
kwa makini|carefully, attentively|Soma mkataba kwa makini.|Read the contract carefully.
kwa sauti|aloud|Alisoma barua kwa sauti.|She read the letter aloud.
mara nyingi|often|Mara nyingi tunakula pamoja.|We often eat together.
mara chache|rarely|Mimi hula nyama mara chache.|I rarely eat meat.
wakati mwingine|sometimes|Wakati mwingine stima hupotea.|Sometimes the power goes out.
hatimaye|finally, at last|Hatimaye mvua imeanza.|At last the rain has started.
mwanzoni|at first|Mwanzoni sikuelewa.|At first I didn't understand.
mwishowe|in the end|Mwishowe tulikubaliana.|In the end we agreed.
kwa bahati nzuri|luckily|Kwa bahati nzuri, nina mwavuli.|Luckily, I have an umbrella.
kwa bahati mbaya|unfortunately|Kwa bahati mbaya, siwezi kuja.|Unfortunately, I can't come.
kwa kawaida|normally|Kwa kawaida ninaamka saa kumi na mbili.|Normally I wake up at six.||Saa kumi na mbili is six o'clock.
karibu kila siku|almost every day|Tunaongea karibu kila siku.|We talk almost every day.
moja kwa moja|straight, directly|Nenda moja kwa moja.|Go straight on.
kimya kimya|quietly, without a word|Aliondoka kimya kimya.|He left without a word.

#people2|What people are like
mcheshi|funny person|Kaka yako ni mcheshi.|Your brother is funny.|wacheshi
mkimya|quiet person|Mbona wewe ni mkimya leo?|Why are you so quiet today?|wakimya
mchapakazi|hard worker|Mama Achieng ni mchapakazi.|Mama Achieng is a hard worker.|wachapakazi
mnyenyekevu|humble person|Ni tajiri lakini ni mnyenyekevu.|He's rich but humble.|wanyenyekevu
mbinafsi|selfish person|Usiwe mbinafsi.|Don't be selfish.|wabinafsi
mwoga|timid person, coward|Mimi ni mwoga wa nyoka.|I'm scared of snakes.|waoga
jasiri|brave|Wewe ni jasiri!|You're brave!
msahaulifu|forgetful person|Babu amekuwa msahaulifu.|Grandfather has become forgetful.|wasahaulifu
mdadisi|curious person|Mtoto mdadisi hujifunza haraka.|A curious child learns fast.|wadadisi
mwenye busara|wise person|Muulize mtu mwenye busara.|Ask a wise person.|wenye busara
mwenye subira|patient person|Mwalimu wangu ni mwenye subira.|My teacher is patient.|wenye subira
mwenye kiburi|proud, arrogant person|Hakuna anayependa mtu mwenye kiburi.|Nobody likes an arrogant person.|wenye kiburi
mwenye furaha|happy person|Leo mimi ni mtu mwenye furaha.|Today I'm a happy person.|wenye furaha
mpweke|lonely person|Alijisikia mpweke mjini.|She felt lonely in the city.|wapweke
busara|wisdom, good sense|Maneno yake yana busara.|There's wisdom in his words.
kiburi|pride, arrogance|Kiburi si uungwana.|Pride isn't good manners.
ukarimu|generosity, hospitality|Asante kwa ukarimu wako.|Thank you for your hospitality.
ucheshi|sense of humour|Napenda ucheshi wake.|I like his sense of humour.
kujiamini|to be confident|Jiamini, unaweza!|Be confident, you can do it!

#think|Thinking it through
kudhani|to suppose, to think|Nilidhani umelala.|I thought you were asleep.
kuelewa|to understand|Sasa ninaelewa.|Now I understand.
kugundua|to discover, to realise|Tuligundua njia mpya.|We discovered a new way.
kutambua|to recognise|Sikukutambua!|I didn't recognise you!
kutarajia|to expect|Ninatarajia wageni leo.|I'm expecting guests today.
kutegemea|to depend on, to rely on|Unaweza kunitegemea.|You can rely on me.
kupendelea|to prefer|Unapendelea rangi gani?|Which colour do you prefer?
kupendekeza|to suggest, to recommend|Daktari alipendekeza kupumzika.|The doctor recommended resting.
kulinganisha|to compare|Linganisha bei kwanza.|Compare the prices first.
kujadili|to discuss|Tulijadili bei.|We discussed the price.
kubishana|to argue|Hatutaki kubishana.|We don't want to argue.
kuthamini|to value|Ninathamini urafiki wetu.|I value our friendship.
kuchukia|to hate|Ninachukia kuchelewa.|I hate being late.
kukiri|to admit|Alikiri kosa lake.|He admitted his mistake.
kushuku|to suspect|Ninashuku kuna tatizo.|I suspect there's a problem.
kukisia|to guess|Kisia umri wangu!|Guess my age!
kusisitiza|to insist, to stress|Alisisitiza kulipa.|She insisted on paying.
kuzingatia|to pay attention to, to keep in mind|Zingatia afya yako.|Pay attention to your health.
shaka|doubt|Sina shaka.|I have no doubt.
akili|mind, intelligence|Tumia akili yako.|Use your head.

#dishes|Dishes and drinks
pilau|spiced rice with meat|Pilau hupikwa kwa viungo vingi.|Pilau is cooked with many spices.
biriani|biryani|Biriani ni maarufu Mombasa.|Biryani is popular in Mombasa.
wali wa nazi|coconut rice|Wali wa nazi una harufu nzuri.|Coconut rice smells good.
mukimo|mashed potato, maize and greens|Mukimo ni chakula cha Wakikuyu.|Mukimo is a Kikuyu dish.
matoke|cooked green bananas|Tulikula matoke na nyama.|We ate matoke with meat.
omena|small dried lake fish|Omena hutoka Ziwa Victoria.|Omena comes from Lake Victoria.
samosa|samosa|Nipe samosa mbili za nyama.|Give me two meat samosas.|samosa|Standard Swahili says sambusa.
supu|soup|Supu hii ni moto.|This soup is hot.
saladi|salad|Nitaanza na saladi.|I'll start with a salad.
soseji|sausage|Watoto wanapenda soseji.|The children like sausages.
siagi|butter|Paka siagi kwenye mkate.|Spread butter on the bread.
jibini|cheese|Jibini ni ghali hapa.|Cheese is expensive here.
maziwa ya mgando|curdled milk|Maziwa ya mgando ni mazuri kwa ugali.|Curdled milk is good with ugali.||In Kenyan shops look for the English label "mala".
uji|thin porridge|Uji wa asubuhi una sukari.|The morning porridge has sugar in it.
keki|cake|Nani alioka keki hii?|Who baked this cake?
soda|soft drink|Nipe soda baridi.|Give me a cold soda.
tambi|spaghetti, noodles|Leo tunapika tambi.|Today we're cooking spaghetti.
kitoweo|what you eat with ugali or rice|Kitoweo cha leo ni samaki.|Today it's fish with the ugali.|vitoweo
kitafunio|snack, a bite with tea|Kuna kitafunio chochote?|Is there anything to snack on?|vitafunio
kushiba|to be full, to have eaten enough|Kula mpaka ushibe.|Eat until you're full.

#jobs2|Jobs people do
seremala|carpenter|Seremala anatengeneza meza.|The carpenter is making a table.|maseremala
mwashi|mason, bricklayer|Mwashi anajenga ukuta.|The mason is building a wall.|waashi
mshonaji|tailor|Mshonaji alipunguza suruali yangu.|The tailor took in my trousers.|washonaji
mfamasia|pharmacist|Muulize mfamasia kuhusu dawa.|Ask the pharmacist about the medicine.|wafamasia
mhudumu|waiter, attendant|Mhudumu, tuletee maji.|Waiter, bring us water.|wahudumu
mwanahabari|journalist|Mwanahabari aliuliza maswali magumu.|The journalist asked hard questions.|wanahabari
mwanamuziki|musician|Yeye ni mwanamuziki maarufu.|He's a famous musician.|wanamuziki
msanii|artist|Msanii alichora ukutani.|The artist painted on the wall.|wasanii
mwanasayansi|scientist|Mwanasayansi huyu ni Mkenya.|This scientist is Kenyan.|wanasayansi
mwanasiasa|politician|Mwanasiasa aliahidi barabara mpya.|The politician promised a new road.|wanasiasa
mwanajeshi|soldier|Kaka yake ni mwanajeshi.|Her brother is a soldier.|wanajeshi
rubani|pilot|Rubani alitusalimia.|The pilot greeted us.|marubani
mhasibu|accountant|Tunatafuta mhasibu mzuri.|We're looking for a good accountant.|wahasibu
mkurugenzi|director|Mkurugenzi yuko kwenye mkutano.|The director is in a meeting.|wakurugenzi
katibu|secretary|Mpe katibu barua hii.|Give the secretary this letter.|makatibu
yaya|nanny, house help|Yaya anacheza na mtoto.|The nanny is playing with the child.|yaya|Say it with respect. Many people prefer "dada wa kazi" or "house manager".
mwalimu mkuu|head teacher|Mwalimu mkuu anajua kila mtoto.|The head teacher knows every child.|walimu wakuu
mchuuzi|street seller, hawker|Mchuuzi anauza soksi.|The hawker is selling socks.|wachuuzi
taaluma|profession|Taaluma yako ni ipi?|What's your profession?
kazi ya mikono|manual work|Napenda kazi ya mikono.|I like working with my hands.

#measure|Size, distance and shape
urefu|length, height|Urefu wa kamba ni mita tatu.|The rope is three metres long.
upana|width|Pima upana wa mlango.|Measure the width of the door.
uzito|weight|Uzito wangu umepungua.|My weight has gone down.
umbali|distance|Umbali si tatizo.|The distance isn't a problem.
kina|depth|Kina cha maji ni mita mbili.|The water is two metres deep.
kasi|speed|Punguza kasi!|Slow down!
ukubwa|size|Viatu vya ukubwa gani?|What size shoes?
mita|metre|Ni mita mia moja kutoka hapa.|It's a hundred metres from here.
kilomita|kilometre|Tulitembea kilomita kumi.|We walked ten kilometres.
sentimita|centimetre|Kata sentimita mbili tu.|Cut just two centimetres.
lita|litre|Nipe lita moja ya maziwa.|Give me a litre of milk.
duara|circle|Chora duara.|Draw a circle.|duara
mraba|square|Chumba ni cha mraba.|The room is square.|miraba
pembetatu|triangle|Samosa ina umbo la pembetatu.|A samosa has the shape of a triangle.|pembetatu
umbo|shape|Umbo lake ni la ajabu.|It has a strange shape.|maumbo
mstari|line|Simama kwenye mstari.|Stand in line.|mistari
nusu saa|half an hour|Nitafika baada ya nusu saa.|I'll arrive in half an hour.
mara mbili|twice, two times|Soma mara mbili.|Read it twice.
kuzidi|to exceed, to be more than|Bei haizidi mia tano.|The price isn't more than five hundred.
kupungua uzito|to lose weight|Nataka kupungua uzito kidogo.|I want to lose a little weight.

#care|Bathroom, salon and barber
mswaki|toothbrush|Nimesahau mswaki wangu.|I've forgotten my toothbrush.|miswaki
dawa ya meno|toothpaste|Dawa ya meno imeisha.|The toothpaste is finished.||Literally medicine for teeth.
taulo|towel|Taulo hii ni safi.|This towel is clean.|taulo
karatasi ya choo|toilet paper|Hakuna karatasi ya choo.|There's no toilet paper.
wembe|razor blade|Wembe huu ni mkali.|This razor is sharp.|nyembe
kitana|comb|Niazime kitana chako.|Lend me your comb.|vitana
marashi|perfume|Marashi yako yananukia vizuri.|Your perfume smells nice.
mafuta ya kujipaka|body lotion, body oil|Ninahitaji mafuta ya kujipaka.|I need body lotion.
pedi|sanitary pads|Pedi ziko wapi?|Where are the pads?
nepi|nappy, diaper|Mtoto anahitaji nepi mpya.|The baby needs a new nappy.
ndevu|beard|Ndevu zako ni ndefu.|Your beard is long.
mtindo|style|Mtindo huu ni mpya.|This style is new.|mitindo
kunyoa|to shave|Baba ananyoa ndevu.|Dad is shaving his beard.
kusuka|to braid, to weave|Dada yangu anajua kusuka nywele.|My sister knows how to braid hair.
kuchana|to comb|Chana nywele zako.|Comb your hair.
kunawa|to wash your hands or face|Nawa mikono kabla ya kula.|Wash your hands before eating.
kujipaka|to put on your skin, to apply|Jipaka mafuta baada ya kuoga.|Put lotion on after bathing.
kupendeza|to look nice|Nguo hii inapendeza.|This dress looks nice.
kunukia|to smell good|Chakula kinanukia!|The food smells good!
kunuka|to smell bad|Samaki huyu ananuka.|This fish smells bad.||One letter from kunukia, and the opposite.

#goals|Plans, goals and getting there
lengo|goal|Tuna lengo moja.|We have one goal.|malengo
mpango|plan|Mpango wetu umebadilika.|Our plan has changed.|mipango
ndoto|dream|Nilikuwa na ndoto ya ajabu.|I had a strange dream.
tumaini|hope|Bado kuna tumaini.|There's still hope.|matumaini
changamoto|challenge|Kila kazi ina changamoto.|Every job has challenges.
ratiba|timetable, schedule|Ratiba ya leo imejaa.|Today's schedule is full.
miadi|appointment|Nina miadi na daktari.|I have an appointment with the doctor.
jukumu|responsibility|Ni jukumu langu.|It's my responsibility.|majukumu
hatua|step|Chukua hatua ya kwanza.|Take the first step.
juhudi|effort|Juhudi zako zinaonekana.|Your effort shows.
matokeo|results|Matokeo yatatoka kesho.|The results will be out tomorrow.
mafanikio|success|Ninakutakia mafanikio.|I wish you success.
maendeleo|progress, development|Kijiji chetu kina maendeleo.|Our village is making progress.
uamuzi|decision|Ulikuwa uamuzi mgumu.|It was a hard decision.|maamuzi
kufanikiwa|to succeed|Utafanikiwa ukijaribu tena.|You'll succeed if you try again.
kujitahidi|to try hard|Alijitahidi sana.|She tried very hard.
kutumaini|to hope|Ninatumaini mvua haitanyesha.|I hope it won't rain.
kuanzisha|to start, to set up|Walianzisha shule ndogo.|They started a small school.
kutimiza|to fulfil, to achieve|Ametimiza ahadi yake.|He's kept his promise.
kuahirisha|to postpone|Tuahirishe safari.|Let's postpone the trip.

#talkabout|Things people talk about
mada|topic|Tubadilishe mada.|Let's change the subject.|mada
gumzo|chat|Tulikuwa na gumzo zuri.|We had a good chat.|magumzo
uvumi|rumour|Huo ni uvumi tu.|That's just a rumour.
siri|secret|Usimwambie mtu, ni siri.|Don't tell anyone, it's a secret.
utani|joking, teasing|Huo ulikuwa utani tu.|That was only a joke.
mandhari|scenery|Mandhari hapa ni ya kuvutia.|The scenery here is attractive.
kumbukumbu|memory|Nina kumbukumbu nzuri za Lamu.|I have good memories of Lamu.
tukio|event, incident|Tukio hilo lilinishangaza.|That event surprised me.|matukio
sifa|praise; quality|Uvumilivu ni sifa nzuri.|Patience is a good quality.
kizazi|generation|Kizazi kipya kinapenda simu.|The new generation loves phones.|vizazi
mila|traditions, customs|Kila kabila lina mila zake.|Every tribe has its customs.
desturi|custom, habit|Ni desturi yetu kusalimiana.|It's our custom to greet each other.
mtazamo|point of view|Nina mtazamo tofauti.|I have a different point of view.|mitazamo
ndoto za utotoni|childhood dreams|Bado nina ndoto za utotoni.|I still have my childhood dreams.
kuvutia|to attract, to be interesting|Hadithi yako inavutia.|Your story is interesting.
kuchosha|to be tiring, to be boring|Filamu hiyo inachosha.|That film is boring.
kusengenya|to gossip about someone|Si vizuri kusengenya watu.|It isn't good to gossip about people.
kukumbusha|to remind|Nikumbushe kesho.|Remind me tomorrow.
kunyamaza|to go quiet|Watoto walinyamaza.|The children went quiet.
`;
// Turn the text into SETS rows: [Swahili, English, note, plural, example, example in English]
const LESSON_SETS = Object.keys(SETS);
PACKS.trim().split("\n\n").forEach(b => { const [h, ...rows] = b.split("\n"), [k, title] = h.slice(1).split("|"); SETS[k] = [title, rows.map(r => { const [sw, en, ex, exEn, pl, note] = r.split("|"); return [sw, en, note || "", pl || "", ex, exEn]; })]; });
