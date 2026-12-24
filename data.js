const SOUND = true; // audio/<id>.mp3 bestaat voor elke regel
// Lesstof: elke stad heeft twee lessen. [Fries, Nederlands, {alt: andere goede Friese volgorde, altNl: andere goede vertaling}]
const COURSE = [
 {city:"Ljouwert", nlCity:"Leeuwarden", title:"Groeten", art:"tower",
  tip:"Met “Goeie!” groet je iedereen, de hele dag door. Het past bij een vriend en ook bij een onbekende op straat.",
  lessons:[
   [["Goeie!","Hallo!"],["goemoarn","goedemorgen"],["goemiddei","goedemiddag"],["goejûn","goedenavond"],["Oant sjen!","Tot ziens!"],["ja","ja"],["nee","nee"]],
   [["Hoe giet it?","Hoe gaat het?"],["Goed, tankjewol.","Goed, dank je wel."],["En mei dy?","En met jou?"],["It giet goed.","Het gaat goed."],["goenacht","goedenacht"],["Oant moarn!","Tot morgen!"],["Wolkom!","Welkom!"]]]},
 {city:"Snits", nlCity:"Sneek", title:"Kennismaken", art:"gate",
  tip:"In een vraag plakt “do” (jij) aan het werkwoord vast als “-sto”. Zo wordt “do bist” in een vraag “bisto?”, en “do hjitst” wordt “hjitsto?”.",
  lessons:[
   [["ik","ik"],["do","jij"],["Hoe hjitsto?","Hoe heet je?"],["Ik hjit Femke.","Ik heet Femke."],["Wa bisto?","Wie ben jij?"],["Ik bin Jelle.","Ik ben Jelle."],["Ik bin Femke, en do?","Ik ben Femke, en jij?"]],
   [["Wêr komsto wei?","Waar kom je vandaan?"],["Ik kom út Ljouwert.","Ik kom uit Leeuwarden."],["Wêr wennesto?","Waar woon je?"],["Ik wenje yn Snits.","Ik woon in Sneek."],["Ik lear Frysk.","Ik leer Fries."],["Ik praat in bytsje Frysk.","Ik spreek een beetje Fries.",{altNl:["Ik praat een beetje Fries."]}],["Fryslân","Friesland"]]]},
 {city:"Drylts", nlCity:"IJlst", title:"Beleefd zijn", art:"mill",
  tip:"“Do” is jij en “jo” is u. Tegen onbekenden en ouderen zeg je “jo”. “Kinsto my helpe?” wordt dan “Kinne jo my helpe?”",
  lessons:[
   [["asjebleaft","alsjeblieft"],["tankjewol","dank je wel"],["Tige tank!","Hartelijk dank!"],["It spyt my.","Het spijt me."],["Gjin probleem.","Geen probleem."],["graach","graag"],["Kinsto my helpe?","Kun je mij helpen?"]],
   [["Ik begryp it net.","Ik begrijp het niet."],["Kinsto dat nochris sizze?","Kun je dat nog eens zeggen?"],["Wat betsjut dat?","Wat betekent dat?"],["Wat seisto?","Wat zeg je?"],["Praat wat stadiger, asjebleaft.","Praat wat langzamer, alsjeblieft."],["Ik wit it net.","Ik weet het niet."],["Kinne jo my helpe?","Kunt u mij helpen?"]]]},
 {city:"Sleat", nlCity:"Sloten", title:"Familie", art:"farm",
  tip:"“Bern” betekent zowel kind als kinderen. Het lidwoord maakt het verschil: “it bern” is het kind, “de bern” zijn de kinderen.",
  lessons:[
   [["heit","vader"],["mem","moeder"],["broer","broer"],["suster","zus"],["pake","opa"],["beppe","oma"],["it bern","het kind"]],
   [["Dit is myn mem.","Dit is mijn moeder."],["Wa is dat?","Wie is dat?"],["Dat is myn broer.","Dat is mijn broer."],["Hasto bern?","Heb je kinderen?"],["Ik haw twa bern.","Ik heb twee kinderen."],["Myn heit hjit Piter.","Mijn vader heet Piter."],["Myn beppe wennet yn Sleat.","Mijn oma woont in Sloten."]]]},
 {city:"Starum", nlCity:"Stavoren", title:"Tellen", art:"ship",
  tip:"Veel Friese woorden hebben “tsj” of “ts” waar het Nederlands een “k” of “t” heeft: tsien is tien, tsiis is kaas en tsjerke is kerk.",
  lessons:[
   [["ien","één"],["twa","twee"],["trije","drie"],["fjouwer","vier"],["fiif","vijf"],["Hoe âld bisto?","Hoe oud ben je?"],["Myn bern is fiif jier.","Mijn kind is vijf jaar."]],
   [["seis","zes"],["sân","zeven"],["acht","acht"],["njoggen","negen"],["tsien","tien"],["Hoefolle kostet dat?","Hoeveel kost dat?"],["It kostet seis euro.","Het kost zes euro."]]]},
 {city:"Hylpen", nlCity:"Hindeloopen", title:"Eten en drinken", art:"tower",
  tip:"“Bôle” is brood. Hoor je “brea”, dan gaat het vaak over roggebrood.",
  lessons:[
   [["de bôle","het brood"],["de bûter","de boter"],["de tsiis","de kaas"],["de molke","de melk"],["it wetter","het water"],["de kofje","de koffie"],["de tee","de thee"]],
   [["it aai","het ei"],["de apel","de appel"],["de fisk","de vis"],["it fleis","het vlees"],["Ik haw honger.","Ik heb honger."],["Ik haw toarst.","Ik heb dorst."],["Lekker ite!","Eet smakelijk!"]]]},
 {city:"Warkum", nlCity:"Workum", title:"In het café", art:"gate",
  tip:"“Ik wol graach …” is een handige zin om te bestellen. Zet er gewoon achter wat je wilt: “Ik wol graach tee.”",
  lessons:[
   [["Wat wolsto drinke?","Wat wil je drinken?"],["Ik wol graach kofje.","Ik wil graag koffie."],["Wolsto kofje of tee?","Wil je koffie of thee?",{alt:["Wolsto tee of kofje?"]}],["Mei molke, asjebleaft.","Met melk, alsjeblieft."],["sûnder sûker","zonder suiker"],["In bier, asjebleaft.","Een bier, alsjeblieft."],["Tsjoch!","Proost!"]],
   [["It is lekker.","Het is lekker."],["Ik yt gjin fleis.","Ik eet geen vlees."],["Mei ik de rekken?","Mag ik de rekening?"],["Wêr is it húske?","Waar is het toilet?"],["Ik wol graach betelje.","Ik wil graag betalen."],["Wolsto noch wat drinke?","Wil je nog wat drinken?"],["Noflike jûn!","Fijne avond!"]]]},
 {city:"Boalsert", nlCity:"Bolsward", title:"Dagen en tijd", art:"farm",
  tip:"“Moarn” is morgen, de dag na vandaag. De ochtend heet ook “de moarn”. Uit de zin blijkt welke van de twee het is.",
  lessons:[
   [["moandei","maandag"],["tiisdei","dinsdag"],["woansdei","woensdag"],["tongersdei","donderdag"],["freed","vrijdag"],["sneon","zaterdag"],["snein","zondag"]],
   [["hjoed","vandaag"],["moarn","morgen"],["juster","gisteren"],["Hoe let is it?","Hoe laat is het?"],["It is trije oere.","Het is drie uur."],["Hjoed is it freed.","Vandaag is het vrijdag.",{alt:["It is hjoed freed."],altNl:["Het is vandaag vrijdag."]}],["Oant sneon!","Tot zaterdag!"]]]},
 {city:"Harns", nlCity:"Harlingen", title:"Onderweg", art:"ship",
  tip:"Links is in het Fries “lofts” en rechts is “rjochts”. Je hoort ook wel eens “links”.",
  lessons:[
   [["de trein","de trein"],["de bus","de bus"],["de fyts","de fiets"],["de auto","de auto"],["de boat","de boot"],["it stasjon","het station"],["de strjitte","de straat"]],
   [["Wêr is it stasjon?","Waar is het station?"],["lofts","links"],["rjochts","rechts"],["Hoe let giet de bus?","Hoe laat gaat de bus?"],["Ik gean mei de trein.","Ik ga met de trein."],["Is it fier?","Is het ver?"],["It is tichteby.","Het is dichtbij."]]]},
 {city:"Frjentsjer", nlCity:"Franeker", title:"Het weer", art:"mill",
  tip:"“Wyn” kan wind én wijn zijn. In een praatje over het weer weet je wel welke wordt bedoeld.",
  lessons:[
   [["it waar","het weer"],["de sinne","de zon"],["de rein","de regen"],["de wyn","de wind"],["de snie","de sneeuw"],["it iis","het ijs"],["kâld","koud"]],
   [["It is moai waar.","Het is mooi weer."],["It reint.","Het regent."],["De sinne skynt.","De zon schijnt."],["It is hjoed kâld.","Het is vandaag koud.",{alt:["Hjoed is it kâld.","It is kâld hjoed."],altNl:["Vandaag is het koud.","Het is koud vandaag."]}],["Moarn wurdt it waarm.","Morgen wordt het warm.",{alt:["It wurdt moarn waarm."],altNl:["Het wordt morgen warm."]}],["It waait hurd.","Het waait hard."],["Wat in waar!","Wat een weer!"]]]},
 {city:"Dokkum", nlCity:"Dokkum", title:"Een praatje maken", art:"tower",
  tip:"Met “Bûter, brea en griene tsiis; wa’t dat net sizze kin, is gjin oprjochte Fries” testte Grutte Pier volgens de overlevering wie een echte Fries was.",
  lessons:[
   [["Wat dochsto?","Wat doe je?"],["Ik wurkje yn Dokkum.","Ik werk in Dokkum."],["Hasto tiid?","Heb je tijd?"],["Giesto mei?","Ga je mee?"],["Ik haw it drok.","Ik heb het druk."],["Dat is moai!","Dat is mooi!"],["Ik hâld fan lêzen.","Ik hou van lezen."]],
   [["Ik fyn it hjir moai.","Ik vind het hier mooi."],["It wie gesellich.","Het was gezellig."],["Oant de oare kear!","Tot de volgende keer!"],["Doch de groetnis thús.","Doe de groeten thuis."],["Ik hâld fan dy.","Ik hou van je."],["Praat mar Frysk!","Praat maar Fries!"],["bûter, brea en griene tsiis","boter, roggebrood en groene kaas",{alt:["brea, bûter en griene tsiis"]}]]]}
];
const slug = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z]+/g,"-").replace(/^-|-$/g,"");
const ITEMS = {};
COURSE.forEach((u,ui)=>u.lessons=u.lessons.map((l,li)=>l.map(([fy,nl,x={}])=>{
  const id=slug(fy); ITEMS[id]={id,fy,nl,alt:x.alt||[],altNl:x.altNl||[],unit:ui,lesson:li}; return id;})));
