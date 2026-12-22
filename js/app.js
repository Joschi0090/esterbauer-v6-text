
(function(){
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* Auf der echten Website (Netlify bzw. später esterbauer-haus.com) echte Pfade und echter Formularversand, im Prototyp Hash-Navigation */
const LIVE=/(^|\.)netlify\.app$|esterbauer-haus\.com$/.test(location.hostname);
const go=path=>{const clean=path.replace(/^#?\/?/,'');if(LIVE){try{history.replaceState(Object.assign({},history.state,{y:scrollY}),'')}catch(e){}history.pushState({},'','/'+clean);route()}else{const target='#/'+clean;if(location.hash===target){route()}else{location.hash=target}}};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const IMGK=new Set(["w_rahmen", "w_daemm", "w_elektro", "w_fenster", "w_putz", "w_lkw", "w_halle", "w_halle2", "w_halle3", "w_wand", "w_putz2", "w_stapler", "w_stapel", "block", "block2", "block3", "block4", "block5", "bslide1", "bung2", "bung3", "bung5", "bung6", "bungalow", "dop2", "dop3", "dop4", "dop5", "dop6", "firm2", "firm3", "firm4", "firma", "furkern", "gu3", "gu_plan", "h40_2", "h40_3", "h40_4", "h40_5", "hero_poster", "indi2", "indi3", "indi4", "indi5", "kh", "kh_talk", "logn", "mat1", "mat2", "mh_bath", "mh_bath_d", "mh_bed", "mh_bed_d", "mh_dining", "mh_dining_d", "mh_ext_day", "mh_ext_day_d", "mh_ext_flag", "mh_ext_flag_d", "mh_ext_night", "mh_ext_night_d", "mh_flag", "mh_gallery", "mh_gallery_d", "mh_gallery_top", "mh_gallery_top_d", "mh_kitchen", "mh_kitchen_d", "mh_night", "mh_plan_eg", "mh_plan_og", "modern", "modern2", "modern3", "modern4", "modern5", "oposter", "p_da", "p_kh", "p_ve", "pv", "r_bergheim1", "r_bergheim2", "r_duelger1", "r_duelger2", "r_duelger3", "r_heus", "r_mangl1", "r_mangl2", "r_palting1", "r_palting2", "r_rusch1", "r_rusch2", "r_rusch3", "r_schally1", "r_schally2", "r_schally3", "r_see1", "r_see2", "r_werni", "rd_bung_walm", "rd_efh_flach", "rd_efh_pult", "rd_efh_sattel", "rd_efh_walm", "sattel", "truss", "vital179"]);
const IMW={"w_rahmen":[960,1280,1920],"w_daemm":[960,1280,1920],"w_elektro":[960,1280,2560],"w_fenster":[960,1280,1920],"w_putz":[960,1280,1600],"w_lkw":[960,1280,1920],"w_halle":[960,1280,1920],"w_halle2":[960,1280,2560],"w_halle3":[960,1280,1920],"w_wand":[960,1280,2560],"w_putz2":[960,1280,1920],"w_stapler":[960,1280,1920],"w_stapel":[960,1280,1920],"block":[960,1280,1920],"block4":[960,1280,1600],"block5":[960,1280,1920],"bslide1":[960,1280,1920],"bung2":[960,1280,1872],"bung3":[960,1280,1920],"bung5":[960,1280,1920],"bung6":[960,1280,2560],"bungalow":[960,1280,2560],"dop2":[960,1280,1920],"dop3":[960,1280,2560],"dop4":[960,1280,1600],"dop5":[960,1280,1765],"dop6":[960,1280,1920],"firm2":[960,1280,1920],"firma":[960,1280,1920],"furkern":[960,1280,2560],"gu3":[960,1280,1920],"gu_plan":[960,1280,1920],"indi2":[960,1280,2560],"indi3":[960,1280,1920],"indi4":[960,1280,1920],"indi5":[960,1280,1920],"logn":[960,1280,2560],"mat1":[960,1280,1920],"mat2":[960,1280,1920],"mh_flag":[960,1280,2560],"mh_night":[960,1280,2560],"modern":[960,1280,2560],"modern2":[960,1280,1920],"modern3":[960,1280,1920],"modern4":[960,1280,1440],"modern5":[960,1280,1920],"pv":[960,1280,1920],"r_bergheim1":[960,1280,1560],"r_bergheim2":[960,1280,1600],"r_duelger1":[960,1280,1600],"r_duelger2":[960,1280,1920],"r_heus":[960,1280,1561],"r_mangl1":[960,1280,1600],"r_mangl2":[960,1280,1600],"r_palting1":[960,1280,1600],"r_palting2":[960,1280,1600],"r_rusch1":[960,1280,1920],"r_rusch2":[960,1280,1920],"r_rusch3":[960,1280,1920],"r_schally2":[960,1280,2560],"r_see1":[960,1280,1560],"r_see2":[960,1280,1600],"r_werni":[960,1280,1600],"rd_bung_walm":[960,1280,1920],"rd_efh_flach":[960,1280,1920],"rd_efh_pult":[960,1280,1920],"rd_efh_sattel":[960,1280,2560],"rd_efh_walm":[960,1280,1920],"sattel":[960,1280,1920],"truss":[960,1280,1920],"vital179":[960,1280,1920],"mh_dining":[960,1280,1920],"mh_ext_night":[960,1280,1920],"mh_ext_day":[960,1280,1920],"mh_ext_flag":[960,1280,1920],"mh_kitchen":[960,1280,1910],"mh_gallery":[960,1280,1910],"mh_gallery_top":[960,1280,1912],"mh_bath":[960,1280,1920],"mh_bed":[960,1280,1920],"kh":[960,1280,1440],"kh_talk":[960,1280,1920],"p_kh":[960,1280,1920],"p_ve":[960,1280,1920],"p_da":[960,1280,1920],"r_schally1":[960,1280,1440],"r_schally3":[960,1280,1440],"r_duelger3":[960,1280,1920],"block2":[960,1280,1920],"block3":[960,1280,1920],"firm3":[960,1280,1920],"firm4":[960,1280,1920],"h40_2":[960,1280,1920],"h40_3":[960,1280,1800],"h40_4":[960,1280,1920],"h40_5":[960,1280,1800],"hero_mob":[960,1280,1440],"hero_poster":[960,1280,1920],"mh_plan_eg":[960,1280,1440],"mh_plan_og":[960,1280,1440]};
const XLK=new Set(Object.keys(IMW));
const STOCK=new Set(["block3", "bung2", "bung3", "bung5", "bung6", "dop2", "dop5", "dop6", "firm2", "firm3", "firm4", "firma", "gu3", "gu_plan", "h40_2", "h40_4", "h40_5", "mat1", "mat2", "modern2", "modern3", "pv", "truss"]),RENDER=new Set(["indi4", "indi5", "modern5", "sattel", "rd_efh_sattel", "rd_efh_walm", "rd_efh_pult", "rd_efh_flach", "rd_bung_walm"]);
const imx=k=>(k&&k.includes('/'))?k:(XLK.has(k)?'media/'+k+'-xl.webp':im(k));
const im=k=>(k&&k.includes('/'))?k:(IMGK.has(k)?'media/'+k+'.webp':'');
/* three.js erst laden, wenn ein 3D-Element in Sichtweite kommt */
let threeP=null;
function loadThree(){if(window.THREE)return Promise.resolve();if(threeP)return threeP;threeP=new Promise((res,rej)=>{const sc=document.createElement('script');sc.src='./js/three.r128.min.js';sc.onload=res;sc.onerror=rej;document.head.appendChild(sc)});return threeP}
function whenNear(el,fn,margin='600px'){if(!el)return;const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();fn()}},{rootMargin:margin});io.observe(el);cleanup.push(()=>io.disconnect())}
const arr='<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>';

/* ---------- DATA ---------- */
const HOUSES=[
 {slug:'holzbau-modern',tag:'Holzriegelbau · Modern',name:'Holzbau Modern',short:'Klare Architektur, gesunde Baubiologie und kurze Bauzeit – vorgefertigt in Moosdorf.',img:'modern',hero:'modern',gallery:['r_rusch2','modern4','modern5','r_duelger1'],
  intro:'Ein modernes Holzhaus von Esterbauer verbindet zeitlose Architektur mit spürbar gesundem Raumklima, hervorragendem Wärmeschutz und einer wirtschaftlichen, witterungsunabhängigen Vorfertigung in unserer Halle in Moosdorf.',
  body:['Ob klarer Flachdach-Kubus, zeitloses Satteldach oder modernes Pultdach: Wir planen und bauen Ihr Holzhaus nach aktuellem Stand der Technik – exakt abgestimmt auf Grundstück, Lebensphase und Budget. Dabei begleiten wir Sie persönlich von der ersten Grundriss-Idee bis zur schlüsselfertigen Übergabe.','Unser mehrschichtiger, dampfdiffusionsoffener Wandaufbau vereint hohe Formstabilität, geprüften Brandschutz und spürbaren Schallschutz. Holz puffert sommerliche Hitze und reguliert die Luftfeuchtigkeit ganz natürlich – für ein ruhiges Wohnklima ohne trockene Heizungsluft.','Im Grundriss und in der Gestaltung bleiben Sie völlig frei: innen mit sichtbaren Holzdecken oder ruhig verputzten Wandflächen, außen mit Putzfassade, unbehandelter Lärche, vorvergrauter Holzschalung oder Schindeln.'],
  feats:[['116 / 139 / 164 m²','Drei bewährte Grundriss-Größen als Startpunkt – jederzeit frei anpassbar.'],['4 Dachformen','Flachdach, Pultdach, Walmdach oder Satteldach – mit Kniestock oder Vollgeschoß.'],['Vorfertigung in Furkern','Wände samt Holzfaserdämmung, Fenstern und Fassade entstehen trocken in unserer Halle.']]},
 {slug:'bungalow',tag:'Barrierefreies Wohnen',name:'Bungalow',short:'Alles auf einer Ebene: schwellenlos, lichtdurchflutet und ein Leben lang bequem.',img:'bungalow',hero:'bungalow',gallery:['bslide1','rd_bung_walm','bung6','bung2'],
  intro:'Wohnen ohne Stufen und Umwege: Ein Esterbauer Holz-Bungalow verbindet kurze Wege, niedrige Betriebskosten und gesunde Holzbauweise zu einem Zuhause, das in jeder Lebensphase passt.',
  body:['Ob junge Familie mit kleinen Kindern oder vorausschauendes Wohnen im Alter – ein Bungalow aus Holz macht den Alltag spürbar leichter. Durch die ökologische Holzriegelbauweise mit hoher Wärmedämmung bleiben Heiz- und Betriebskosten dauerhaft niedrig.','Jeder Grundriss wird exakt auf Ihr Grundstück und Ihre Sonnenausrichtung abgestimmt: auf Wunsch komplett schwellenlos, mit breiten Türdurchgängen, ebenerdiger Dusche, überdachter Terrasse oder direkt angeschlossenem Carport.'],
  feats:[['95 / 105 m² & frei','Zwei bewährte Bungalow-Größen – oder individuell nach Ihrem Grundstück geplant.'],['4 Dachformen','Walmdach, Satteldach, Pultdach oder Flachdach – passend zur Bauordnung.'],['Zukunftssicher','Barrierefrei und schwellenlos planbar, mit direktem Schritt in den Garten.']]},
 {slug:'individualhaus',tag:'Frei geplant · Maßbau',name:'Individualhaus',short:'Kein Katalog-Korsett: frei geplant für Ihr Grundstück – oder ab Ihrem Architektenentwurf.',img:'sattel',hero:'indi2',gallery:['indi3','modern4','indi4','indi5'],
  intro:'Kein Grundstück gleicht dem anderen – und keine Familie lebt nach Schema F. Ihr Individualhaus entsteht exakt nach Ihren Vorstellungen, aus einer Hand geplant und in unserer Halle maßgefertigt.',
  body:['Hanglage, Seeblick, schmale Baulücke oder besondere Raumhöhen: Wenn Standardgrundrisse an Grenzen stoßen, spielt der Holzbau seine größte Stärke aus. Gemeinsam mit unserem Architekten im Haus – oder direkt auf Basis Ihres bestehenden Architektenentwurfs – entwickeln wir ein Gebäude, das präzise zu Alltag, Budget und Bauplatz passt.','Wo es architektonisch oder statisch sinnvoll ist, kombinieren wir Holz nahtlos mit Glas, Beton oder Stahl. Vom sechs Meter hohen Wohnraum in Klosterneuburg bis zur Blockhaus-Aufstockung auf einem Altbau in Berndorf: Bei Esterbauer heißt individuell wirklich individuell.'],
  feats:[['Planung nach Maß','Mit unserem Architekten im Haus oder als Ausführungspartner Ihres Planers.'],['Holz + Glas + Beton','Materialkombinationen ohne Einschränkung – präzise in der Werkplanung gelöst.'],['Generalunternehmer','Ein fester Ansprechpartner von der ersten Skizze bis zum Einzug.']]},
 {slug:'doppel-reihenhaus',tag:'Verdichteter Wohnbau',name:'Doppel- & Reihenhäuser',short:'Leistbarer Wohnraum in Holzriegelbauweise – seriell vorgefertigt, individuell ausgebaut.',img:'dop4',hero:'dop3',gallery:['dop4','r_palting2','dop3','r_see2'],
  intro:'Grundstück und Baukosten intelligent teilen, ohne bei Wohnqualität und Schallschutz Abstriche zu machen: Unsere Doppel- und Reihenhäuser in Holzbauweise verbinden wirtschaftliche Vorfertigung mit individuellem Wohnkomfort.',
  body:['Durch die gemeinsame Gebäudehülle und optimierte Grundstücksausnutzung sinken sowohl die Errichtungskosten als auch der laufende Energiebedarf deutlich. Gleichzeitig garantieren zweischalige Haustrennwände im Holzbau erstklassigen Schallschutz und echte Privatsphäre.','Für private Bauherren genauso wie für Bauträger und Gemeinden: Unsere modulare Elementbauweise ermöglicht kurze Bauzeiten, hohe Terminsicherheit und flexible Ausbaustufen – vom belagsfertigen Haus bis zur schlüsselfertigen Übergabe. In Palting entstanden so 14 Doppelhaushälften für 14 junge Familien.'],
  feats:[['14× Palting','Ein ganzes Neubaugebiet in Holzriegelbauweise – termingenau und schlüsselfertig.'],['Serielle Effizienz','Wirtschaftliche Vorfertigung in Furkern bei voller Freiheit im Innenausbau.'],['Für Private & Bauträger','Kalkulierbare Kosten, kurze Montagezeit und schnelle Bezugsfertigkeit.']]},
 {slug:'firmengebaeude',tag:'Gewerbe & Objektbau',name:'Firmen- & Funktionsgebäude',short:'Büros, Hallen, Praxen und Kindergärten – schnell nutzbar, wirtschaftlich und erweiterbar.',img:'firma',hero:'furkern',gallery:['firm2','firm4','firm3','h40_2'],
  intro:'Ob Bürogebäude, Werkhalle, Praxis, Kindergarten oder kombinierter Betriebsstandort: Gewerbebauten aus Holz verkürzen die Bauzeit, schaffen ein gesundes Arbeitsklima und zeigen Haltung nach außen.',
  body:['Dank hoher Tragkraft realisieren wir auch große Spannweiten für Hallen und Werkstätten wirtschaftlich in Holz oder als Holzhybrid mit Beton und Stahl. Die Vorfertigung in Furkern hält die Bauzeit am Standort kurz – so ist Ihr Gebäude früher betriebsbereit und verursacht weniger Ausfall.','Sie entscheiden, wie weit wir gehen: von der komplett geschlossenen, wärmegedämmten Gebäudehülle inklusive Fenster, Zellulosedämmung, Dacheindeckung und Spenglerarbeiten bis zur schlüsselfertigen Übergabe samt Wärmepumpe, Fußbodenheizung und Innenausbau. Unser eigener Standort in Furkern zeigt täglich, wie sich Arbeiten im Holzbau anfühlt.'],
  feats:[['Kurze Bauzeit','Vorfertigung parallel zu den Fundamentarbeiten – schneller in Betrieb.'],['Große Spannweiten','Hallen, Werkstätten und Büros tragfähig und jederzeit erweiterbar.'],['Holzhybrid & ESG','Nachhaltige Bauweise mit FSC-Nachweis – stark für Bilanz und Außenwirkung.']]},
 {slug:'blockhaus',tag:'Massivholz · Original',name:'Blockhäuser',short:'Rundstamm oder Vierkantblock – ursprüngliches Wohnen mit heutiger Bauphysik.',img:'block',hero:'logn',gallery:['block2','block5','block4','r_mangl2'],
  intro:'Massives Holz, das man sieht, riecht und spürt: Ein Blockhaus von Esterbauer verbindet ursprüngliche Handwerkskunst mit zeitgemäßer Energieeffizienz, Langlebigkeit und wohltuendem Raumklima.',
  body:['Massivholzwände speichern Wärme, regulieren die Luftfeuchtigkeit ganz ohne Technik und schaffen eine außergewöhnliche Ruhe im Haus. Durch geprüfte, emissionsarme Hölzer und geringe Wartungskosten ist das Blockhaus sowohl als langlebiges Familienhaus als auch für Allergiker eine erstklassige Wahl.','Ob klassisches Rundstammhaus oder modernes Vierkantblockhaus, als Vollblock oder mit zusätzlicher ökologischer Wärmedämmung: Wir planen jedes Detail exakt nach Ihren Anforderungen und den örtlichen Bauvorschriften.','Mit Blockhäusern begann 1995 der Hausbau bei Esterbauer – in enger Partnerschaft mit finnischen Produzenten. Über 30 Jahre Erfahrung im massiven Holzbau stecken bis heute in jeder Verbindung.'],
  feats:[['Rundstamm & Kantblock','Zwei massive Bauweisen aus streng kontrolliertem, langsam gewachsenem Holz.'],['Über 30 Jahre Erfahrung','Blockhaus-Kompetenz seit 1995 – gewachsen aus finnisch-österreichischer Praxis.'],['Allergikerfreundlich','Natürliche Luftfeuchtigkeit, geringe Wartung und zeitlose Wertbeständigkeit.']]}
];
const REFS=[
 {slug:'klosterneuburg',fam:'Individualhaus',ort:'Klosterneuburg',typ:'Individualhaus',imgs:['r_duelger1','r_duelger2','r_duelger3'],facts:[['2','Vollgeschoße mit Glasfassade'],['6 m','Raumhöhe im Wohnbereich'],['4.000 lfm','Kabel verdeckt in Holzsäulen']],
  text:'Markante Fachwerkträger mit gebürsteter Oberfläche prägen dieses außergewöhnliche Holzhaus über den Weinbergen von Klosterneuburg. Drei Seiten öffnen sich über zwei Vollgeschoße mit großflächigen Glasfassaden Richtung Donau, während die Nordseite über drei Ebenen mit Lärchenholz verkleidet ist. Die architektonische Leitidee des Bauherrn: die klare Tragstruktur eines historischen Bahnhofsgebäudes in modernen Holzbau zu übersetzen. Herzstück ist das sechs Meter hohe Wohnzimmer mit einer Treppe aus Holz und Metall; in den massiven Stützen verschwinden über 4.000 Laufmeter Kabel der Haussteuerung unsichtbar im Tragwerk.'},
 {slug:'aichach',fam:'Holzbau Modern',ort:'Aichach bei Augsburg',typ:'Holzbau Modern',imgs:['r_rusch1','r_rusch2','r_rusch3'],facts:[['Schlüsselfertig','aus einer Hand übergeben'],['Lehmputz','innen und außen'],['Pultdach','flach geneigt + Massivholzgarage']],
  text:'Dieses schlüsselfertige Holzständerhaus in Aichach vereint klare moderne Architektur mit konsequenter Baubiologie: gedämmt mit ökologischer Holzfaser und Zellulose, verputzt mit diffusionsoffenem Lehmputz im Innen- und Außenbereich. Ein flächenbündig eingespanntes Glasgeländer, smarte Haussteuerung, Wärmepumpe mit kontrollierter Wohnraumlüftung und raumhohe Verglasungen prägen den Alltag. Das flach geneigte Pultdach entwässert gezielt nach Norden; die Doppelgarage wurde passend in Massivholz mit Putzoptik umgesetzt.'},
 {slug:'lamprechtshausen',fam:'Massivholzhaus',ort:'Lamprechtshausen',typ:'Massivholzhaus',imgs:['r_schally2','r_schally1'],facts:[['Walmdach','flach geneigt mit Untersicht'],['Generalunternehmer','inkl. Baumeisterarbeiten'],['Wintergarten','& überdachte Innenterrasse']],
  text:'Als Generalunternehmer inklusive sämtlicher Baumeisterarbeiten haben wir dieses Massivholzhaus mit flach geneigtem Walmdach in Lamprechtshausen schlüsselfertig übergeben. Außen ruhig verputzt, innen modern weiß gehalten mit warmer Sichtbalkendecke im Erdgeschoß. Die überdachte Terrasse lässt sich mit Glasscheiben zum geschützten Wintergarten schließen. Unter der Treppe aus Massivholz und Glas wurde präziser Stauraum integriert; das Bad im Obergeschoß öffnet sich auf eine geschützte Innenterrasse mit Whirlpool. Auch die Doppelgarage entstand in Massivholz.'},
 {slug:'palting',fam:'14 Doppelhaushälften',ort:'Palting',typ:'Doppel- & Reihenhaus',imgs:['r_palting1','r_palting2'],facts:[['14','Doppelhaushälften in Serie'],['14','junge Familien eingezogen'],['Holzriegelbau','leistbar & schlüsselfertig']],
  text:'In Palting im Bezirk Braunau entstand ein komplettes Neubaugebiet mit 14 Doppelhaushälften in vorgefertigter Holzriegelbauweise. Durch die serielle Fertigung in unserer Halle in Furkern konnten kurze Bauzeiten und hohe Ausführungsqualität mit leistbaren Gesamtkosten vereint werden – schlüsselfertig übergeben an 14 junge Familien.'},
 {slug:'bergheim',fam:'3 Einfamilienhäuser',ort:'Bergheim',typ:'Holzbau Modern',imgs:['r_bergheim1','r_bergheim2'],facts:[['3','Einfamilienhäuser im Ensemble'],['2021','schlüsselfertig übergeben'],['Naturmaterialien','in Fassade & Ausbau']],
  text:'Im Frühjahr 2021 wurden diese drei ökologischen Einfamilienhäuser in Bergheim bei Salzburg an ihre Familien übergeben. Alle drei Baukörper nutzen das Gelände optimal aus und verbinden klare regionale Architektur mit natürlichen Fassadenmaterialien. Weil jede Familie von Anfang an eng in die Planung eingebunden war, trägt jedes Haus innen eine ganz eigene Handschrift.'},
 {slug:'berndorf',fam:'Blockhaus-Aufstockung',ort:'Berndorf bei Obertrum',typ:'Blockhaus',imgs:['r_mangl2','r_mangl1'],facts:[['Aufstockung','auf bestehenden Altbau'],['Blockhaus','leicht & schnell montiert']],
  text:'In Berndorf im Salzburger Seenland wurde ein bestehender Altbau mit einem vorgefertigten Blockhaus-Aufbau aufgestockt – ohne zusätzlichen Flächenverbrauch. Das geringe Eigengewicht der Holzkonstruktion schonte die Bestandsstatik und verband traditionelle Handwerkskunst mit hellem, zeitgemäßem Wohnraum.'},
 {slug:'schoenau',fam:'Wohnhaus-Anbau',ort:'Schönau am Königssee',typ:'Anbau',imgs:['r_heus'],facts:[['Anbau','harmonisch an Bestand'],['Holzbau','trocken & kurz montiert']],
  text:'Vor der Kulisse des Watzmanns in Schönau am Königssee wurde ein bestehendes Wohnhaus durch einen maßgeschneiderten Holzbau-Anbau erweitert. Die vorgefertigten Elemente fügen sich präzise an den Bestand und schaffen lichtdurchfluteten neuen Wohnraum mit minimaler Bauzeit vor Ort.'},
 {slug:'seehaus',fam:'Doppel-Seehaus',ort:'bei Obertrum',typ:'Doppel- & Reihenhaus',imgs:['r_see1','r_see2'],facts:[['2','Familien unter einem Dach'],['Seezugang','direkt am Wasser']],
  text:'Unmittelbar am Wasser nahe Obertrum realisierten zwei Familien ein gemeinsames Doppelhaus aus Holz. Die ruhige Architektur richtet Wohnräume und Terrassen konsequent zum See aus und verbindet nachbarschaftliche Wirtschaftlichkeit mit hoher Privatsphäre und eigenem Seezugang.'},
 {slug:'mattsee',fam:'Massivholzhaus',ort:'Mattsee',typ:'Massivholzhaus',imgs:['r_werni'],facts:[['Voll unterkellert','vom Aushub bis zur Grobplanie'],['Seeblick','aus dem offenen Obergeschoß']],
  text:'Für eine junge Familie mit Drillingen errichteten wir in Mattsee ein voll unterkellertes Massivholzhaus – inklusive Komplettabwicklung vom Erdaushub bis zur Grobplanie. Außen klassisch verputzt, innen mit spürbarem Sichtholz: Während im Erdgeschoß viel Platz für die Kinder entstand, öffnet sich der Wohnbereich im Obergeschoß direkt zum See.'},
 {slug:'oberndorf',fam:'Mehrparteienhaus',ort:'Oberndorf bei Salzburg',typ:'Mehrgeschoßig',imgs:[],video:true,facts:[['4','barrierefreie Wohnungen (110–130 m²)'],['1 Woche','Montagezeit bis zum Dach'],['4 Geschoße','Massivholz + Lift & Wärmepumpe']],
  text:'Mitten im Zentrum von Oberndorf bei Salzburg montierten wir diesen viergeschoßigen Massivholzbau in nur einer Woche bis zum Dach. Aus nachhaltigen Bau- und Dämmstoffen errichtet, bietet das Gebäude vier barrierefreie Wohnungen zwischen 110 und 130 m² mit Lift und Wärmepumpe – ein starker Beweis für schnellen, leisen und wirtschaftlichen Holzbau im urbanen Raum.'}
];
const TESTI=[
 ['Wir haben von der Firma Esterbauer ein Massivholzhaus errichten lassen. Planung und Bauausführung wurden zu unserer höchsten Zufriedenheit erledigt. Wir wohnen seit zwei Jahren in unserem Esterbauer-Haus und genießen das angenehme Raumklima. Gerne empfehlen wir die Firma Esterbauer allen „Häuslbauern“!','Melanie Bauer'],
 ['Als Maurer ein Holzhaus bauen! Herr Esterbauer konnte mich trotz anfänglicher Skepsis schnell von der Holzbauweise überzeugen. Der Faktor Bauzeit hat dabei eine tragende Rolle gespielt: Unser Haus wurde innerhalb weniger Monate errichtet.','Albert Fellner'],
 ['Ein Haus zu bauen ist eine Entscheidung fürs Leben – ein Holzhaus mit der Firma Esterbauer zu bauen war die beste Entscheidung unseres Lebens. Dem tollen Team und der Inhaberfamilie unseren Dank für die grandiose Leistung!','Elke Fellner'],
 ['Der Spezialist für hochwertiges Bauen zu fairen Preisen mit Chef-Betreuung.','Uli Schinhan'],
 ['Wirklich eine Top-Firma. Hat alles prima geklappt. Danke!','Jürgen Pühringer']
];

/* ---------- HAUSBAU-CHECK ---------- */
let want=null;   // vorgewählter Wunsch, gesetzt durch Links mit data-want
let chkN=0;
const chip=(name,vals,type='radio',sel)=>`<div class="chips">${vals.map(v=>`<label><input type="${type}" name="${name}" value="${v}"${v===sel?' checked':''}><span>${v}</span></label>`).join('')}</div>`;
function checkForm(){const n=++chkN;const W=['Katalog','Erstgespräch','Rückruf'];return `<form class="check reveal" data-check novalidate aria-label="Hausbau-Check">
  <div class="stepinfo"><span>Unverbindlicher Projekt-Check</span><span data-stepno>Schritt 1 von 4</span></div>
  <div class="prog" aria-hidden="true"><i class="on"></i><i></i><i></i><i></i></div>
  <fieldset data-step="1"><legend>Welches Bauvorhaben planen Sie?</legend>
    ${chip('vorhaben',['Einfamilienhaus','Bungalow','Blockhaus','Doppel-/Reihenhaus','Firmengebäude','Sanierung / Aufstockung'])}</fieldset>
  <fieldset data-step="2" hidden><legend>Wie ist der Stand beim Grundstück?</legend><p class="hint">Grundstück, Lage und Bauordnung bestimmen, was optimal möglich ist – wir prüfen das gerne gemeinsam mit Ihnen.</p>
    ${chip('grund',['Grundstück vorhanden','Grundstück in Aussicht','Suche noch'])}
    <label class="fld"><span>PLZ oder Ort</span><input type="text" id="ort${n}" name="ort" autocomplete="postal-code" placeholder="z. B. 5020 Salzburg oder 5141 Moosdorf"></label></fieldset>
  <fieldset data-step="3" hidden><legend>Wann möchten Sie starten?</legend>
    ${chip('zeit',['In den nächsten 12 Monaten','In 1 bis 2 Jahren','Ich informiere mich erst'])}
    <p class="hint" style="margin-top:8px">Was ist für Sie der beste nächste Schritt?</p>
    ${chip('wunsch',W,'radio',W.includes(want)?want:'Erstgespräch')}</fieldset>
  <fieldset data-step="4" hidden><legend>Wie erreichen wir Sie am besten?</legend><p class="hint">E-Mail oder Telefonnummer genügt – wir melden uns persönlich, ohne Callcenter.</p>
    <div class="row"><label class="fld"><span>Vorname</span><input type="text" id="vn${n}" name="vorname" autocomplete="given-name"></label><label class="fld"><span>Nachname</span><input type="text" id="nn${n}" name="nachname" autocomplete="family-name"></label></div>
    <div class="row"><label class="fld"><span>E-Mail</span><input type="email" id="em${n}" name="email" autocomplete="email"></label><label class="fld"><span>Telefon</span><input type="tel" id="tel${n}" name="telefon" autocomplete="tel"></label></div>
    <label class="fld"><span>Kurze Info zum Projekt (optional)</span><textarea id="msg${n}" name="nachricht" rows="3" placeholder="z. B. gewünschte Wohnfläche, Entwurf vorhanden, Zeitplan …"></textarea></label>
    <div class="cfgline" data-cfgline></div>
    <span class="note">Kostenlos &amp; unverbindlich. Ihre Angaben nutzen wir ausschließlich für Ihre Anfrage – siehe <a href="/datenschutz" style="color:var(--green-deep)">Datenschutzerklärung</a>.</span></fieldset>
  <input type="text" name="bot-field" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">
  <p class="err" role="alert" data-err></p>
  <div class="nav2"><button type="button" class="back" data-back hidden>← Zurück</button><button type="button" class="qskip" data-skip>Direkt zu den Kontaktdaten</button><button type="submit" class="btn solid" data-next>Weiter ${arr}</button></div>
  <p class="optnote">Alle Angaben sind freiwillig – klicken Sie einfach an, was schon feststeht.</p>
  <p class="todo">Auf der Live-Seite werden Anfragen direkt an den Vertrieb weitergeleitet.</p>
</form>`}
function initChecks(){$$('[data-check]').forEach(f=>{let st=1;const steps=$$('[data-step]',f),bars=$$('.prog i',f),err=$('[data-err]',f),next=$('[data-next]',f),back=$('[data-back]',f),no=$('[data-stepno]',f);
  const cl=$('[data-cfgline]',f);const setCfg=()=>{if(cl)cl.textContent=cfg.touched?cfgText():'Tipp: Im 3D-Konfigurator gewählte Optionen werden automatisch mitgeschickt.'};setCfg();
  const val=n=>{const c=f.querySelector(`input[name="${n}"]:checked`);return c?c.value:''};
  const show=()=>{steps.forEach(x=>x.hidden=+x.dataset.step!==st);bars.forEach((b,i)=>b.classList.toggle('on',i<st));no.textContent=`Schritt ${st} von 4`;back.hidden=st===1;const sk=$('[data-skip]',f);if(sk)sk.hidden=st===4;next.innerHTML=st===4?'Anfrage absenden '+arr:'Weiter '+arr;err.textContent='';setCfg()};
  f.addEventListener('change',e=>{if(e.target.name==='vorhaben'&&st===1){setTimeout(()=>{st++;show();const first=steps[st-1].querySelector('input');first&&first.focus({preventScroll:true})},180)}});
  back.onclick=()=>{st=Math.max(1,st-1);show()};
  const skb=$('[data-skip]',f);if(skb)skb.onclick=()=>{st=4;show();const fi=steps[3].querySelector('input');fi&&fi.focus({preventScroll:true})};
  f.onsubmit=e=>{e.preventDefault();
    if(st<4){st++;show();return}
    const vn=f.vorname.value.trim(),nn=f.nachname.value.trim(),em=f.email.value.trim();
    if(!vn&&!nn){err.textContent='Bitte sagen Sie uns, wie wir Sie ansprechen dürfen.';return}
    const telOk=(f.telefon.value.match(/\d/g)||[]).length>=6;
    if(em&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){err.textContent='Bitte prüfen Sie Ihre E-Mail-Adresse, z. B. name@beispiel.at.';return}
    if(!em&&!telOk){err.textContent='Bitte geben Sie eine E-Mail-Adresse oder Telefonnummer an, damit wir Sie erreichen.';return}
    const rows=[['Vorhaben',val('vorhaben')],['Grundstück',val('grund')+(f.ort.value.trim()?' · '+f.ort.value.trim():'')],['Zeitrahmen',val('zeit')],['Wunsch',val('wunsch')]];if(cfg.touched)rows.push(['Konfiguration',cfgText().replace('Konfiguration: ','')]);
    const summaryText=[`Anfrage über esterbauer-v6-text (${LIVE?location.pathname:(location.hash||'#/kontakt')})`,'',...rows.filter(([a,b])=>(b||'').replace(/[·\s]/g,'')).map(([a,b])=>`${a}: ${b}`),`Name: ${[vn,nn].filter(Boolean).join(' ')}`,em?`E-Mail: ${em}`:'',f.telefon.value.trim()?`Telefon: ${f.telefon.value.trim()}`:'',f.nachricht.value.trim()?`Nachricht:\n${f.nachricht.value.trim()}`:''].filter(Boolean).join('\n');
    const mailHref=`mailto:office@esterbauer-haus.com?subject=${encodeURIComponent('Hausbau-Check: '+(val('vorhaben')||'Anfrage')+(vn||nn?' – '+[vn,nn].filter(Boolean).join(' '):''))}&body=${encodeURIComponent(summaryText)}`;
    const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
    const finish=()=>{f.innerHTML=`<div class="done" tabindex="-1"><span class="eyebrow" style="color:var(--green-soft)">Anfrage ${LIVE?'erhalten':'vorbereitet'}</span><b>Danke${vn?', '+esc(vn):''}.</b><p style="margin:0">${LIVE?'Wir melden uns innerhalb eines Werktags bei Ihnen'+(em?' unter '+esc(em):f.telefon.value.trim()?' unter '+esc(f.telefon.value.trim()):'')+'. Ihre Angaben im Überblick:':'Ihre Angaben sind bereit. Da diese Vorschau über GitHub Pages läuft, senden Sie die Anfrage direkt per E-Mail ab oder kopieren Sie sie mit einem Klick:'}</p><dl class="sum">${rows.filter(([a,b])=>(b||'').replace(/[·\s]/g,'')).map(([a,b])=>`<dt>${a}</dt><dd>${esc(b)}</dd>`).join('')}</dl>${LIVE?'':`<div class="done-actions"><a class="btn solid" href="${mailHref}">Per E-Mail an Esterbauer senden</a><button type="button" class="btn ghost" id="copyInquiry">Angaben kopieren</button></div>`}<p style="margin:0;font-size:15px">Lieber gleich sprechen? <b style="font:inherit;text-transform:none">+43 7748 20 199</b></p><p class="todo">Antwortfrist „innerhalb eines Werktags“ mit Esterbauer abstimmen.</p></div>`;
    const copyBtn=$('#copyInquiry',f);if(copyBtn)copyBtn.addEventListener('click',()=>{navigator.clipboard?.writeText(summaryText).then(()=>{copyBtn.textContent='Kopiert ✓';say('Anfrage in die Zwischenablage kopiert')}).catch(()=>{copyBtn.textContent='Bitte manuell kopieren'})});
    $('.done',f).focus({preventScroll:true});say('Anfrage gesendet')};
    if(!LIVE){finish();return}
    if(f['bot-field'].value){finish();return}
    const data={'form-name':'hausbau-check',vorhaben:val('vorhaben'),grundstueck:val('grund'),ort:f.ort.value.trim(),zeitrahmen:val('zeit'),wunsch:val('wunsch'),vorname:vn,nachname:nn,email:em,telefon:f.telefon.value.trim(),nachricht:f.nachricht.value.trim(),konfiguration:cfg.touched?cfgText():'',seite:location.pathname};
    next.disabled=true;next.textContent='Wird gesendet …';
    fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(data).toString()}).then(r=>{if(!r.ok)throw 0;finish()}).catch(()=>{next.disabled=false;next.innerHTML='Erneut senden '+arr;err.textContent='Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es noch einmal oder rufen Sie uns an: +43 7748 20 199.'})};
  show()})}

/* ---------- HELPERS ---------- */
const testi=(n)=>`<div class="testi">${TESTI.slice(0,n).map(([t,a])=>`<figure><div><div class="stars">★★★★★</div><blockquote>„${t}“</blockquote></div><figcaption>${a} · Bauherr</figcaption></figure>`).join('')}</div>`;
const ctaBlock=(light=true)=>`<section class="section ${light?'light':''} cta-sec" id="kontakt-block"><div class="wrap grid2">
  <div class="reveal"><span class="eyebrow">Erstgespräch · Unverbindlich</span><h2 class="h-xl">Klarheit für Ihr<br><em>Holzbau-Projekt.</em></h2><p class="lead" style="margin-top:18px;opacity:.85">Vier kurze Angaben genügen – wir melden uns persönlich aus Moosdorf.</p>
  <div class="addr"><b>Esterbauer Holzbau GmbH</b><span>Furkern 15 · 5141 Moosdorf · Österreich und Bayern</span><a href="tel:+43774820199">T +43 7748 20 199</a><a href="mailto:office@esterbauer-haus.com">office@esterbauer-haus.com</a></div></div>
  ${checkForm()}</div></section>`;
const phero=(img,crumb,title,text,video)=>`<header class="phero phero-split"><div class="wrap phero-grid"><div class="phero-copy"><div class="crumb"><a href="/">Esterbauer</a><span>/</span>${crumb}</div><h1>${title}</h1>${text?`<p>${text}</p>`:''}</div><div class="phero-media">${video?`<video muted loop playsinline preload="none" poster="${im(img)}" data-src="${video}"></video>`:`<img src="${im(img)}" alt="" fetchpriority="high">`}</div></div></header>`;
const gallery=(keys)=>`<div class="gal">${keys.map(k=>`<div class="img b-img" data-zoom="${k}"><img src="${im(k)}" alt="" loading="lazy"></div>`).join('')}</div>`;
const houseCard=(h,i)=>`<a class="card" href="/haeuser/${h.slug}"><div class="card-media"><img src="${im(h.img)}" alt="${h.name} von Esterbauer Holzbau" loading="lazy"></div><div class="t"><small>${h.tag}</small><b>${h.name}</b><span>${h.short}</span></div></a>`;
const refCard=(r,wide)=>`<a class="refc${wide?' wide':''}" href="/referenzen/${r.slug}" data-typ="${r.typ}"><div class="ref-media b-img">${r.video?`<video muted loop playsinline preload="none" poster="${im('oposter')}" data-src="${VID.oberndorf}"></video>`:`<img src="${im(r.imgs[0])}" alt="${r.fam}" loading="lazy">`}</div><div class="t"><small>${r.fam===r.typ?'':r.typ+' · '}${r.ort}</small><b>${r.fam}</b></div></a>`;
const VID={hero:(innerWidth<760?'media/hero_m.mp4':'media/hero.mp4'),oberndorf:(innerWidth<760?'media/oberndorf_s.mp4':'media/oberndorf.mp4'),reel:(innerWidth<760?'media/reel_s.mp4':'media/reel.mp4')};

/* ---------- CONFIG STATE ---------- */
const cfg={model:'efh',size:139,roof:'sattel',fac:'weiss',voll:false,dach:'anthrazit',fenster:'anthrazit',ex:['kamin'],neigung:'standard',ueber:'standard',keller:false,ausr:'sued',schal:'vertikal',schutz:'keiner',tuer:'eiche',terr:'holz',stell:'keiner',zaun:'holz'};
const facName={weiss:'Putz weiß',grau:'Putz grau',zweifarbig:'Weiß + Grau (OG)','laerche-og':'Weiß + Lärche (OG)',laerche:'Lärche natur','holzgrau-og':'Weiß + Holz grau (OG)',holzgrau:'Holz vorvergraut','anthrazit-akzent':'Weiß + Anthrazit-Akzent'};
const facSw={weiss:'#f2f0ea',grau:'#a9a8a3',zweifarbig:'linear-gradient(#a9a8a3 50%,#f2f0ea 50%)','laerche-og':'linear-gradient(#b98a55 50%,#f2f0ea 50%)',laerche:'#b98a55','holzgrau-og':'linear-gradient(#9a958c 50%,#f2f0ea 50%)',holzgrau:'#9a958c','anthrazit-akzent':'linear-gradient(90deg,#f2f0ea 50%,#3a3f42 50%)'};
const dachName={anthrazit:'Ziegel anthrazit',rot:'Ziegel rot',grau:'Ziegel grau',blech:'Blechdach'};
const dachSw={anthrazit:'#34383a',rot:'#9b3b26',grau:'#7d8186',blech:'linear-gradient(90deg,#3d4143 0 40%,#5a5f62 40% 50%,#3d4143 50%)'};
const fensterName={anthrazit:'Anthrazit',weiss:'Weiß',holz:'Holz'};
const fensterSw={anthrazit:'#2a2d2f',weiss:'#f4f4f2',holz:'#8a5a33'};
const exName={pv:'Photovoltaik',kamin:'Kamin',gaube:'Gaube',dff:'Dachflächenfenster',pergola:'Terrassendach',balkon:'Balkon',wp:'Wärmepumpe'};
const roofName={sattel:'Satteldach',pult:'Pultdach',walm:'Walmdach',flach:'Flachdach'};
const neigName={flach:'Flacher',standard:'Standard',steil:'Steiler'};
const ueberName={knapp:'Knapp',standard:'Standard',weit:'Weit'};
const ausrName={sued:'Süden',west:'Westen',ost:'Osten',nord:'Norden'};
const schalName={vertikal:'Vertikal',horizontal:'Horizontal'};
const schutzName={keiner:'Ohne',raffstore:'Raffstore',rollladen:'Rollladen'};
const tuerName={eiche:'Eiche',anthrazit:'Anthrazit',weiss:'Weiß',gruen:'Tannengrün'};
const tuerSw={eiche:'#9a6b3f',anthrazit:'#2f3335',weiss:'#f2f2ef',gruen:'#2f4a3a'};
const terrName={holz:'Holzdeck',stein:'Steinplatten'};
const terrSw={holz:'#a07a50',stein:'#b8b5ad'};
const stellName={keiner:'Keiner',carport:'Carport',doppel:'Doppelcarport',garage:'Garage'};
const zaunName={holz:'Holzzaun',hecke:'Hecke',offen:'Offen'};
const CFGDEF=JSON.parse(JSON.stringify(cfg));
const PRESETS={klassik:{n:'Klassisch',i:'M15 62V34L60 8l45 26v28M10 37L60 8l50 29M52 62V44h16v18',c:{model:'efh',size:139,roof:'sattel',fac:'weiss',dach:'rot',fenster:'weiss',ex:['kamin','balkon'],ueber:'weit',schutz:'rollladen',tuer:'eiche',terr:'stein',stell:'garage',zaun:'hecke'}},
 modern:{n:'Modern',i:'M15 62V22h90v40M10 22h100M28 34h26v28M68 34h24v14H68z',c:{model:'efh',size:139,roof:'flach',fac:'anthrazit-akzent',fenster:'anthrazit',ex:['pv','pergola','wp'],schutz:'raffstore',tuer:'anthrazit',terr:'stein',stell:'carport',zaun:'offen'}},
 holz:{n:'Holz pur',i:'M15 62V34L60 8l45 26v28M10 37L60 8l50 29M30 40v22M45 31v31M60 24v38M75 31v31M90 40v22',c:{model:'efh',size:139,roof:'sattel',fac:'laerche',dach:'anthrazit',fenster:'holz',ex:['pv','kamin','gaube'],tuer:'eiche',terr:'holz',stell:'carport',zaun:'holz'}},
 pult:{n:'Pultdach',i:'M15 62V20l90 14v28M10 19l100 15M30 62V42h18v20M64 44h26v10H64z',c:{model:'efh',size:164,roof:'pult',fac:'holzgrau-og',dach:'blech',fenster:'anthrazit',ex:['pv','dff','wp'],schutz:'raffstore',tuer:'anthrazit',terr:'holz',stell:'doppel',zaun:'hecke'}},
 bung:{n:'Bungalow',i:'M8 62V42h104v20M8 42l26-18h52l26 18M24 62V50h20v12M62 50h34v8H62z',c:{model:'bung',size:105,roof:'walm',fac:'weiss',dach:'grau',fenster:'anthrazit',ex:['pv','pergola','wp'],schutz:'raffstore',tuer:'gruen',terr:'holz',stell:'carport',zaun:'hecke'}}};
const CFGOPT={model:{efh:1,bung:1},roof:roofName,fac:facName,dach:dachName,fenster:fensterName,neigung:neigName,ueber:ueberName,ausr:ausrName,schal:schalName,schutz:schutzName,tuer:tuerName,terr:terrName,stell:stellName,zaun:zaunName};
function cfgClean(){for(const k in CFGOPT)if(!Object.prototype.hasOwnProperty.call(CFGOPT[k],cfg[k]))cfg[k]=CFGDEF[k];cfg.voll=cfg.voll===true;cfg.keller=cfg.keller===true;cfg.size=Math.round(+cfg.size)||139;if(!Array.isArray(cfg.ex))cfg.ex=[];if(cfg.ex.includes('carport')&&cfg.stell==='keiner')cfg.stell='carport';cfg.ex=cfg.ex.filter((x,i,a)=>typeof x==='string'&&exName[x]&&a.indexOf(x)===i)}
try{const sv=JSON.parse(localStorage.getItem('ebCfg')||'null');if(sv&&typeof sv==='object')Object.assign(cfg,sv,{touched:false})}catch(e){}
try{const k=new URLSearchParams(location.search).get('k');if(k){Object.assign(cfg,JSON.parse(decodeURIComponent(escape(atob(k)))),{touched:true})}}catch(e){}
cfgClean();
const isHolz=()=>/laerche|holzgrau/.test(cfg.fac);
function exOk(x){const efh=cfg.model==='efh';return x==='balkon'?efh:x==='gaube'?efh&&cfg.roof==='sattel'&&!cfg.voll:x==='dff'?efh&&cfg.roof!=='flach':true}
function exList(){return cfg.ex.filter(x=>exName[x]&&exOk(x))}
/* Maße aus dem Modell: Neigung, Überstand und Keller wirken auf die Höhe */
const DEG={sattel:{flach:28,standard:35,steil:42},walm:{flach:18,standard:23,steil:30},pult:{flach:7,standard:11,steil:15}};
function shape(){const{w,d}=dims();const bung=cfg.model==='bung',roof=cfg.roof,H1=2.95,knee=1.25,H2=(roof==='flach'||cfg.voll)?2.95:knee,H=bung?3.05:H1+H2,kh=cfg.keller?.6:0;const deg=roof==='flach'?0:(DEG[roof][cfg.neigung]||DEG[roof].standard),t=Math.tan(deg*Math.PI/180),o=roof==='flach'?0:({knapp:.3,standard:.6,weit:1}[cfg.ueber]||.6),y0=H+.05;const top=kh+(roof==='flach'?H+.56:roof==='pult'?y0+d*t+.05:y0+(d/2)*t+.15);return{w,d,bung,roof,H1,H2,H,kh,deg,t,o,y0,top}}
function cfgRows(){const s=shape(),efh=cfg.model==='efh',ex=exList();const r=[['Haustyp',(efh?'Einfamilienhaus':'Bungalow')+' · '+cfg.size+' m²']];
 r.push(['Bauweise',[efh?(cfg.roof==='flach'||cfg.voll?'Obergeschoß als Vollgeschoß':'Obergeschoß mit Kniestock'):'Erdgeschoßig',cfg.keller?'mit Keller':'auf Bodenplatte'].join(' · ')]);
 r.push(['Gartenseite','nach '+ausrName[cfg.ausr]]);
 r.push(['Dach',cfg.roof==='flach'?'Flachdach':[roofName[cfg.roof],'ca. '+s.deg+'° Neigung',dachName[cfg.dach],'Dachüberstand '+ueberName[cfg.ueber].toLowerCase()].join(' · ')]);
 r.push(['Fassade',facName[cfg.fac]+(isHolz()?' · Schalung '+schalName[cfg.schal].toLowerCase():'')]);
 r.push(['Fenster','Rahmen '+fensterName[cfg.fenster].toLowerCase()+' · '+(cfg.schutz==='keiner'?'ohne Sonnenschutz':schutzName[cfg.schutz])]);
 r.push(['Haustür',tuerName[cfg.tuer]]);
 r.push(['Terrasse',terrName[cfg.terr]+(ex.includes('pergola')?' · mit Terrassendach':'')]);
 r.push(['Stellplatz',stellName[cfg.stell]]);
 r.push(['Einfriedung',zaunName[cfg.zaun]]);
 const e=ex.filter(x=>x!=='pergola');r.push(['Extras',e.length?e.map(x=>exName[x]).join(', '):'keine']);return r}
function cfgText(){return 'Konfiguration: '+cfgRows().map(([a,b])=>a+': '+b).join(' · ')}

/* ---------- PAGES ---------- */
const P={};
const STAT=[['w_rahmen','Holzrahmen nach CAD','Auf dem Fertigungstisch entsteht die Außenwand millimetergenau nach Werkplan – trocken und kontrolliert.','Fertigung einer Außenwand: Holzrahmen auf dem Fertigungstisch'],
 ['w_daemm','Ökologische Dämmung','Holzweichfaser oder Zellulose wird im Werk lückenlos eingeblasen – für Hitzeschutz im Sommer und Wärme im Winter.','Holzweichfaserdämmung wird im Werk in das Wandelement eingeblasen'],
 ['w_elektro','Vorbereitete Installation','Leerrohre für Elektrik und Haussteuerung liegen schon ab Werk sauber in der Wand – ohne nachträgliches Stemmen.','Mitarbeiter zieht Elektroschlauch in ein Wandelement ein'],
 ['w_fenster','Fenster & Türen ab Werk','Fenster- und Türelemente werden luftdicht in der Halle montiert – wettergeschützt und bauphysikalisch geprüft.','Wandelemente mit eingebauten Fensterelementen in der Produktion'],
 ['w_putz','Fassade & Putzgrund','Die Außenwände verlassen unsere Produktion fertig verspachtelt oder mit montierter Holzschalung.','Verspachtelte Außenwand mit Fenster- und Türelementen in der Halle'],
 ['w_lkw','Just-in-time auf den Bau','Fertige Wand-, Decken- und Dachelemente gehen verladen per Lkw termingenau an den Kran auf Ihrer Baustelle.','Fertiges Wandelement mit Fenstern auf dem Lkw in der Halle']];
const railSection=()=>`<section class="s-rail light" data-scene><div class="pin">
  <div class="rail-head wrap"><div><span class="eyebrow">Vorfertigung · Furkern bei Moosdorf</span><h2 class="h-m">So entsteht <em>Ihr Holzhaus.</em></h2></div><span class="cnt"><b class="rail-n">01</b> / 06 · weiter scrollen →</span></div>
  <div class="track">${STAT.map(([k,t,x,alt],i)=>`<figure><div class="ph" data-zoom="${k}"><img src="${im(k)}" alt="${alt}"></div><figcaption><span>0${i+1}</span><b>${t}</b><p>${x}</p></figcaption></figure>`).join('')}
   <div class="end"><h3>Und dann versetzt <em>der Kran.</em></h3><a class="btn solid" href="/ablauf">Ablauf &amp; 3D-Montage ansehen ${arr}</a></div></div>
  <div class="rail-bar"><i></i></div>
</div></section>`;
const NEXT={haeuser:['ablauf','Ablauf, Weg & FAQ','furkern'],ablauf:['konfigurator','3D-Konfigurator','rd_efh_sattel'],konfigurator:['rundgang','Fotorundgang','mh_night'],referenzen:['projekte','Projekte & Holzbau 4.0','w_wand'],'ueber-uns':['kontakt','Kontakt','furkern'],jobs:['ueber-uns','Über uns','media/eb/eb_05.webp']};
const nextB=(href,label,title,img)=>`<a class="nxt nxt-clean" href="/${href}"><span class="nxt-in wrap"><span class="nxt-copy"><span class="eyebrow">${label}</span><span class="nxt-t">${title}</span></span><span class="nxt-thumb"><img src="${im(img)}" alt=""></span><span class="nxt-go">${arr}</span></span></a>`;
const SAY=()=>`<section class="s-say" data-scene><div class="pin"><div class="wrap">
  <span class="eyebrow">Unser Maßstab · Seit 1992</span>
  <p class="say" data-fill>Wir bauen ausschließlich Gebäude, in denen wir selbst gerne leben und arbeiten würden. Aus zertifiziertem Holz, das im Sommer kühl hält und im Winter warm. Zu fairen Preisen – ehrlich kalkuliert, in Moosdorf vorgefertigt und auf Handschlag gebaut.</p>
  <div class="sig"><img src="${im('kh')}" alt="Karl-Heinz Esterbauer"><span><b>Karl-Heinz Esterbauer</b>Gründer &amp; Geschäftsführer · Moosdorf</span></div>
</div></div></section>`;
const FACTS=()=>`<section class="section tight s-facts"><div class="wrap"><div class="facts-b">
  <div class="b-up"><small>Montage bis zum Dach</small><b><i data-count="1">1</i> Woche</b>beim viergeschoßigen Mehrparteienhaus in Oberndorf bei Salzburg</div>
  <div class="b-up" style="--d:.1s"><small>Familienbetrieb seit</small><b><i data-count="1992" data-from="1960">1992</i></b>eigene Planung &amp; Fertigungshalle in Furkern bei Moosdorf</div>
  <div class="b-up" style="--d:.2s"><small>Alles im eigenen Team</small><b><i data-count="25">25</i></b>Fachkräfte für Planung, Vorfertigung, Bauleitung und Montage</div>
  <div class="b-up" style="--d:.3s"><small>FSC-zertifiziert seit</small><b><i data-count="2006" data-from="1980">2006</i></b>erster Holzbaubetrieb Europas · ausgezeichnet mit dem WWF Panda-Award</div>
</div></div></section>`;
const maskScene=c=>`<section class="s-mask" data-scene id="${c.id||'top'}"><div class="pin">
  <div class="mk-img"><img data-full src="${im(c.img)}" alt="${c.alt}"></div>
  <svg class="mk-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><mask id="mkM${c.id||''}" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="900"><rect x="0" y="0" width="1600" height="900" fill="#fff"/><g class="mk-g"><text x="800" y="590" text-anchor="middle" font-size="${c.fs||520}" fill="#000" data-ch="${c.ch}">${c.word}</text></g></mask></defs><rect x="0" y="0" width="1600" height="900" fill="#1b211c" mask="url(#mkM${c.id||''})"/></svg>
  <div class="mk-pre wrap"><span class="eyebrow">${c.pre}</span><span class="mk-r">${c.r}</span></div>
  <div class="mk-cap wrap"><div><span class="eyebrow">${c.eb}</span><h2 data-nosplit>${c.h}</h2></div><div><p>${c.p}</p><a class="btn solid" href="/${c.href}">${c.btn} ${arr}</a></div></div>
</div></section>`;
const AUFST=()=>`<section class="split light"><div class="img"><img src="${im('r_mangl2')}" alt="Blockhaus-Aufstockung auf einem Altbau in Berndorf bei Obertrum" data-par></div><div class="txt reveal"><span class="eyebrow">Aufstockung &amp; Anbau</span><h2 class="h-m">Neuer Wohnraum, <em>ohne neuen Grund.</em></h2><div class="prose"><p>Mit einer Holzbau-Aufstockung gewinnen Sie ein vollwertiges Geschoß auf Ihrem bestehenden Haus – ohne zusätzlichen Boden zu versiegeln. Weil unsere vorgefertigten Elemente besonders leicht sind, schonen sie die Bestandsstatik und stehen in wenigen Tagen regendicht am Dach.</p></div><div class="btns"><a class="btn solid" href="/kontakt" data-want="Aufstockung">Aufstockung prüfen lassen ${arr}</a><a class="btn" href="/referenzen/berndorf">Referenz Berndorf ansehen</a></div></div></section>`;
const PRIVAT_HOUSES=HOUSES.filter(h=>!['doppel-reihenhaus','firmengebaeude'].includes(h.slug));
P.privat=()=>`${phero('modern','<span>Privat · Holzhaus bauen</span>','Ein Holzhaus, das <em>ruhig bleibt.</em>','Individuell geplant, trocken in Moosdorf vorgefertigt und als Generalunternehmer schlüsselfertig übergeben.')}
<section class="section s-idx" id="haeuser"><div class="wrap">
  <div class="idx-head"><div><span class="eyebrow">Unsere privaten Haustypen</span><h2 class="h-l">Vier Wege <em>ins eigene Holzhaus.</em></h2></div><div><p class="lead mute b-up">Vom barrierefreien Bungalow bis zum frei geplanten Individualhaus.</p><a class="btn" href="/haeuser" style="margin-top:14px">Alle 6 Haustypen ${arr}</a></div></div>
  <ul class="idx">${PRIVAT_HOUSES.map((h,i)=>`<li><a href="/haeuser/${h.slug}" data-prev="${h.img}"><span class="n">0${i+1}</span><span class="t">${h.name}</span><span class="g">${h.tag}</span><span class="m"><img src="${im(h.img)}" alt=""></span>${arr}</a></li>`).join('')}</ul>
</div><div class="idx-prev" aria-hidden="true">${PRIVAT_HOUSES.map(h=>`<img src="${im(h.img)}" data-k="${h.img}" alt="">`).join('')}</div></section>
${AUFST()}
<section class="section"><div class="wrap">
  <div class="grid2" style="align-items:end;margin-bottom:28px"><div class="reveal"><span class="eyebrow">Erleben &amp; Planen</span><h2 class="h-m">Vorab testen, <em>entspannt entscheiden.</em></h2></div><div class="btns" style="justify-self:end"><a class="btn" href="/ablauf">Ablauf, 3D-Montage &amp; FAQ ${arr}</a></div></div>
  <div class="grid2" style="align-items:stretch">
    <a class="tool-card" href="/konfigurator"><div class="tool-media b-img"><img src="${im('rd_efh_sattel')}" alt="3D-Hauskonfigurator"></div><div class="tool-body"><span class="eyebrow">Online in 3D</span><h3>3D-Hauskonfigurator</h3><p>Haustyp, Dachform, Fassade und Sonnenstand direkt im Browser ausprobieren.</p><span class="tool-go">Konfigurator öffnen ${arr}</span></div></a>
    <a class="tool-card" href="/rundgang"><div class="tool-media b-img"><img src="${im('mh_flag')}" alt="Musterhaus Fotorundgang"></div><div class="tool-body"><span class="eyebrow">179 m² Musterhaus</span><h3>Virtueller Fotorundgang</h3><p>Neun Originalaufnahmen Raum für Raum direkt am Grundriss entlang.</p><span class="tool-go">Rundgang starten ${arr}</span></div></a>
  </div>
</div></section>
<section class="section light s-voices"><div class="wrap">
  <span class="eyebrow">Stimmen unserer Bauherren</span>
  <div class="vo" data-voices aria-live="polite">${TESTI.map(([t,a],i)=>`<figure class="${i?'':'on'}"><blockquote>„${t}“</blockquote><figcaption>${a}</figcaption></figure>`).join('')}</div>
  <div class="vo-nav"><button type="button" data-vo="-1" aria-label="Vorherige Stimme">${arr}</button><span class="vo-c">01 / 0${TESTI.length}</span><button type="button" data-vo="1" aria-label="Nächste Stimme">${arr}</button><i class="vo-bar"><i></i></i></div>
</div></section>
${ctaBlock(false)}`;

function hurdles(){return `<section class="section" id="fragen"><div class="wrap">
  <div class="grid2 reveal" style="align-items:end"><div><span class="eyebrow">Bevor Sie planen</span><h2 class="h-l">Drei Fragen, die<br>jeder Bauherr stellt.</h2></div>
  <p class="lead mute">Die meisten Hausträume scheitern nicht am Haus, sondern an Grundstück, Budget oder der Angst vor Mehrkosten. Diese Fragen klären wir mit Ihnen zuerst.</p></div>
  <div class="hurdles reveal">
    <div class="hurdle"><span class="k">Grundstück</span><span class="q">Wo kann ich überhaupt bauen?</span><p>Haben Sie schon einen Bauplatz, sehen wir ihn uns gemeinsam an, bevor gezeichnet wird. Danach wissen Sie, welches Haus darauf passt.</p><ul><li>Bebauungsplan, Hanglage, Ausrichtung</li><li>Zufahrt für Lkw und Kran</li></ul><p class="todo">Partnermakler und Gemeinden für Interessenten ohne Grundstück: mit Esterbauer klären.</p></div>
    <div class="hurdle"><span class="k">Budget</span><span class="q">Kann ich mir das leisten?</span><p>Haustyp, Größe und Ausbaustufe ergeben einen Preisrahmen, lange bevor Sie unterschreiben. Wir zeigen auch, welche Wohnbauförderung in Frage kommt.</p><ul><li>Preisrahmen im Erstgespräch</li><li>Förderung verständlich erklärt</li></ul><p class="todo">Richtpreise je Haustyp und eine Partnerbank für den Finanzierungs-Check festlegen.</p></div>
    <div class="hurdle"><span class="k">Sicherheit</span><span class="q">Was, wenn es am Ende teurer wird?</span><p>Als Generalunternehmen kalkulieren wir genau, holen alle Angebote ein und behalten Leistungen, Termine und Kosten im Blick. Sie haben eine Ansprechperson bis zur Schlüsselübergabe.</p><ul><li>Klare Leistungsbeschreibung</li><li>Wände kommen fertig aus der Halle</li></ul><p class="todo">Fixpreis- und Fixtermin-Zusage nur nennen, wenn Esterbauer sie verbindlich halten kann.</p></div>
  </div>
  <div class="btns" style="margin-top:32px"><a class="btn solid" href="/weg-zum-haus">Ihr Weg zum Haus ${arr}</a><a class="btn" href="/kontakt" data-want="Erstgespräch">Hausbau-Check starten</a></div>
</div></section>`}
const BSTEPS=[['Fundament','Keller oder Bodenplatte werden exakt nach unserem CAD-Werkplan vorbereitet – als präzise Basis für die Holzmontage.'],['Wandelemente','Die Holzrahmenwände treffen fertig gedämmt, mit Fenstern, Leerrohren und Putzgrund direkt aus Moosdorf ein.'],['Geschoßdecke','Die vorgefertigte Holzdecke wird millimetergenau aufgelegt – sauber, leise und ohne wochenlange Trocknungszeit.'],['Dach & OG','Kniestock, Giebel und gedämmte Dachelemente schließen die Gebäudehülle in kürzester Zeit regendicht ab.'],['Eindeckung','Dachdeckung, Spenglerarbeiten und Anschlüsse erfolgen nahtlos – auf Wunsch direkt mit vorbereiteter Photovoltaik.'],['Übergabe','Innenausbau, Wärmepumpe, Böden und Feinmontage schließen den Bau ab. Ihr neues Zuhause ist bezugsfertig.']];
const BT=[0,6,35,45.4,73,80.5,91.5];
function buildSection(){return `<section class="build" id="bauablauf"><div class="wrap">
  <div class="b3-head"><div><span class="eyebrow">Interaktive 3D-Montage</span><h2>Vom Element zum Haus –<br>in sechs Schritten.</h2></div><p class="lead mute">In Furkern vorgefertigt, auf der Baustelle vom Kran gesetzt: Verfolgen Sie jeden Montageschritt im 3D-Modell, drehen Sie die Ansicht frei oder springen Sie direkt zu einer Phase.</p></div>
  <div class="b3" id="b3"><div class="b3-stage" id="b3Stage"><img class="b3-ph" src="${im('oposter')}" alt="" aria-hidden="true"><span class="b3-load" role="status">3D-Modell wird geladen …</span>
    <div class="b3-labels" id="b3Labels" aria-hidden="true"></div>
    <button type="button" class="bplay" id="buildPlay"></button>
    <button type="button" class="bcam" id="buildCam"><span aria-hidden="true">↺</span> Auto-Kamera</button><span class="b3-hint"><span class="h-mouse">Ziehen dreht · Scrollen zoomt · Rechtsklick verschiebt</span><span class="h-touch">Wischen dreht · zwei Finger zoomen</span></span></div>
   <div class="b3-info" aria-live="polite"><span class="n" id="b3N">01</span><div><b id="b3T"></b><p id="b3P"></p></div></div>
   <ol class="b3-steps" id="steps">${BSTEPS.map(([t],i)=>`<li><button type="button" class="bstep"><span class="n">0${i+1}</span><b>${t}</b><i></i></button></li>`).join('')}</ol>
  </div>
  <p class="todo">3D-Ablauf ist schematisch. Wandaufbau (Fassade, Holzrahmen mit Dämmung, Innenbeplankung) und Reihenfolge der Montage mit Esterbauer abgleichen.</p>
</div></section>`}
function tiles40(){return `<div class="tiles reveal">
  <div class="tile"><span class="k">Sanierung</span><div><b>Serielle Sanierung</b><p>Vorgefertigte Holzrahmenwände bringen Bestandsgebäude auf Neubau-Niveau – energetisch, in Tagen statt Monaten.</p></div></div>
  <div class="tile"><span class="k">Beton + Stahl + Glas</span><div><b>Holzhybridbau</b><p>Bewährte Tragstruktur, hochwärmedämmende Hülle aus Holz: die Symbiose aus Wirtschaftlichkeit und Nachhaltigkeit.</p></div></div>
  <div class="tile"><span class="k">Nachverdichtung</span><div><b>Aufstockung</b><p>Wohn- und Arbeitsraum schaffen, ohne neue Flächen zu versiegeln. Leicht, schnell, ohne Baustelle im Erdgeschoß.</p></div></div>
  <div class="tile"><span class="k">Die kleine Revolution</span><div><b>Modulbauweise</b><p>Genormt gefertigt, vor Ort zusammengesetzt. Kürzere Bauzeit, weniger Abfall, ökonomisch durchdacht.</p></div></div></div>`}
function konfigControls(full){const sw=c=>`<span class="sw" style="background:${c}"></span>`;const grp=(t,inner,only)=>`<div${only?` data-only="${only}"`:''}><label class="h">${t}</label>${inner}</div>`;
 const seg=(key,obj,cols)=>`<div class="seg" data-key="${key}">${Object.entries(obj).map(([k,v])=>`<button type="button" aria-pressed="${String(cfg[key])===k}" data-v="${k}">${cols?sw(cols[k]):''}${v}</button>`).join('')}</div>`;
 const bool=(key,a,b)=>`<div class="seg" data-key="${key}"><button type="button" aria-pressed="${!cfg[key]}" data-v="false">${a}</button><button type="button" aria-pressed="${!!cfg[key]}" data-v="true">${b}</button></div>`;
 const exs=keys=>`<div class="seg" data-key="ex">${keys.map(k=>`<button type="button" aria-pressed="${cfg.ex.includes(k)}" data-v="${k}"${{balkon:' data-only="efh"',gaube:' data-only="gaube"',dff:' data-only="dff"'}[k]||''}>${exName[k]}</button>`).join('')}</div>`;
 const model=grp('Haustyp',seg('model',{efh:'Einfamilienhaus',bung:'Bungalow'}));const size=grp('Wohnfläche','<div class="seg" data-key="size" data-sizes></div>');
 const readout=`<div class="readout"><div><b data-ro="w">–</b><small>m Breite</small></div><div><b data-ro="d">–</b><small>m Tiefe</small></div><div><b data-ro="e">–</b><small>Geschoße</small></div><div><b data-ro="h">–</b><small>m Höhe ca.</small></div></div>`;
 if(!full)return `<div class="ctl" data-konfig>${model}${size}${grp('Dachform',seg('roof',roofName))}${grp('Fassade',seg('fac',{weiss:facName.weiss,zweifarbig:facName.zweifarbig,laerche:facName.laerche,'anthrazit-akzent':facName['anthrazit-akzent']},facSw))}${readout}</div>`;
 const step=(n,t,body,next)=>`<details class="kgrp" data-step="${n}"${n===1?' open':''}><summary><b>${n} · ${t}</b><small data-kgs="${n}"></small></summary><div class="kbody">${body}${next?`<button type="button" class="knext" data-next>Weiter: ${next} ${arr}</button>`:''}</div></details>`;
 return `<div class="ctl full" data-konfig>
  <div class="kpre"><label class="h">Schnellstart · Stilvorlage wählen, dann anpassen</label><div class="kpre-row">${Object.entries(PRESETS).map(([k,v])=>`<button type="button" data-pre="${k}" aria-pressed="false"><svg viewBox="0 0 120 70" stroke="currentColor" stroke-width="3" fill="none" stroke-linejoin="round" aria-hidden="true"><path d="${v.i}"/></svg><b>${v.n}</b></button>`).join('')}</div></div>
  ${step(1,'Grundform',model+size+grp('Obergeschoß',bool('voll','Kniestock','Vollgeschoß'),'efhsteil')+grp('Unterbau',bool('keller','Bodenplatte','Keller'))+grp('Garten liegt nach',seg('ausr',ausrName)),'Dach')}
  ${step(2,'Dach',grp('Dachform',seg('roof',roofName))+grp('Dachneigung',seg('neigung',neigName),'steil')+grp('Dachüberstand',seg('ueber',ueberName),'steil')+grp('Dacheindeckung',seg('dach',dachName,dachSw),'steil')+grp('Auf dem Dach',exs(['pv','gaube','dff','kamin'])),'Fassade und Fenster')}
  ${step(3,'Fassade und Fenster',grp('Fassade',seg('fac',facName,facSw))+grp('Holzschalung',seg('schal',schalName),'holz')+grp('Fensterrahmen',seg('fenster',fensterName,fensterSw))+grp('Sonnenschutz',seg('schutz',schutzName))+grp('Haustür',seg('tuer',tuerName,tuerSw)),'Außenbereich')}
  ${step(4,'Außenbereich',grp('Terrasse',seg('terr',terrName,terrSw))+grp('Rund ums Haus',exs(['pergola','balkon','wp']))+grp('Stellplatz',seg('stell',stellName))+grp('Einfriedung',seg('zaun',zaunName)),'')}
  ${readout}
  <div class="ksum"><b>Ihre Konfiguration</b><dl data-ksum></dl><div class="btns"><a class="btn solid" href="/kontakt" data-want="Erstgespräch">Mit dieser Konfiguration anfragen ${arr}</a><button type="button" class="btn" data-kcopy>Zusammenfassung kopieren</button></div><p class="knote">Die Konfiguration ist ein Startpunkt. Grundriss, Ausstattung und Ausbaustufe planen wir im Erstgespräch mit Ihnen. Maße und Höhe sind Modellwerte, keine Planungsgrundlage.</p></div>
</div>`}

P.haeuser=()=>`${phero('modern4','<span>Unsere Häuser</span>','Für jeden Wunsch<br>ein <em>Holzhaus.</em>','Unsere Häuser sind individuell, eines haben aber alle gemeinsam: Sie sind gebaut, damit Sie sich wohlfühlen. Ob Bungalow auf einer Ebene oder Aussicht vom obersten Stockwerk – dank des Holzriegelbaus stehen Ihnen zahlreiche Varianten offen.')}
<section class="section light"><div class="wrap"><div class="cards3">${HOUSES.map(houseCard).join('')}</div></div></section>
<section class="section"><div class="wrap grid2">
  <div class="reveal"><span class="eyebrow">Projektfolder</span><h2 class="h-l">Drei Größen, vier Dächer, alles möglich.</h2><p class="lead mute">Unsere vorgefertigten Einfamilienhäuser gibt es in drei Größen – 116, 139 und 164 m² – und vier Dachformen, jeweils mit Kniestock oder Vollgeschoß. Bungalows in 95 und 105 m². Denken Sie dabei daran: Alles ist möglich, nichts muss.</p><div class="btns"><a class="btn solid" href="/konfigurator">Im 3D-Konfigurator ansehen ${arr}</a></div></div>
  <div class="reveal">${roofCards()}</div>
</div></section>
<section class="section light"><div class="wrap grid2">
  <div class="img ratio-43 reveal"><img src="${im('bung6')}" alt="Bungalow mit Terrasse"></div>
  <div class="reveal"><span class="eyebrow">Einfamilienhäuser</span><h2 class="h-m">Ein Kraftplatz für mehrere Generationen.</h2><div class="prose"><p>Egal ob Sie sich für eine moderne, eine traditionelle Lösung oder ein Bungalow entscheiden: Wir garantieren die optimale Kombination aus gesunder Baubiologie, nachhaltigen Materialien und größtmöglicher Flexibilität – und ein einzigartiges Klima. In Ihrem neuen Haus von Esterbauer findet die ganze Familie einen behaglichen Kraftplatz für mehrere Generationen.</p></div></div>
</div></section>
${ctaBlock(false)}`;
function roofCards(){const s='stroke="currentColor" stroke-width="3" fill="none" stroke-linejoin="round"';return `<div class="roofs">
 <button class="roof" data-roofpick="flach"><svg viewBox="0 0 120 70" ${s}><path d="M15 62V28h90v34M10 28h100"/></svg><b>Flachdach</b><p>Die moderne Alternative ohne Schrägen – das Obergeschoß wird zur Gänze genutzt.</p></button>
 <button class="roof" data-roofpick="pult"><svg viewBox="0 0 120 70" ${s}><path d="M15 62V20l90 14v28M10 19l100 15"/></svg><b>Pultdach</b><p>Eine Schräge, futuristischer Look, mehr Wohnraum im Obergeschoß als beim Satteldach.</p></button>
 <button class="roof" data-roofpick="walm"><svg viewBox="0 0 120 70" ${s}><path d="M15 62V36h90v26M15 36L45 12h30l30 24"/></svg><b>Walmdach</b><p>Schrägen auf allen Seiten – beständig gegen Wind und Wetter, ideal für Photovoltaik.</p></button>
 <button class="roof" data-roofpick="sattel"><svg viewBox="0 0 120 70" ${s}><path d="M15 62V34L60 8l45 26v28M10 37L60 8l50 29"/></svg><b>Satteldach</b><p>Die beliebteste Dachform – fügt sich in fast jede Umgebung. Je höher der Kniestock, desto mehr Raum.</p></button>
</div>`}

P.haus=(slug)=>{const h=HOUSES.find(x=>x.slug===slug);if(!h)return P.notfound();const i=HOUSES.indexOf(h);const rel=[HOUSES[(i+1)%6],HOUSES[(i+2)%6],HOUSES[(i+3)%6]];
 return `${phero(h.hero,`<a href="/haeuser">Unsere Häuser</a><span>/</span><span>${h.tag}</span>`,h.name.replace(/ (&amp;|&) /,' &amp; <br>'),h.intro)}
<section class="section light"><div class="wrap grid2" style="align-items:start">
  <div class="reveal"><span class="eyebrow">${h.tag}</span><h2 class="h-m">${['Modern & wohngesund','Wohnen auf einer Ebene','Frei nach Maß geplant','Wirtschaftlich verdichtet','Schnell in Betrieb','Massiv & ursprünglich'][i]}</h2></div>
  <div class="prose reveal">${h.body.map(p=>`<p>${p}</p>`).join('')}<div class="btns" style="margin-top:8px"><a class="btn solid" href="/kontakt" data-want="Katalog">Katalog &amp; Beratung anfragen ${arr}</a><a class="btn" href="/konfigurator">Im 3D-Konfigurator testen</a></div></div>
</div></section>
<section class="section tight light" style="padding-top:0"><div class="wrap"><div class="feat reveal">${h.feats.map(([b,p])=>`<div><b>${b}</b><p>${p}</p></div>`).join('')}</div></div></section>
<section class="section"><div class="wrap"><span class="eyebrow">Einblicke &amp; Referenzen</span><h2 class="h-m" style="margin-bottom:28px">${h.name} von Esterbauer</h2>${gallery(h.gallery)}</div></section>

${ctaBlock(false)}${nextB('haeuser/'+rel[0].slug,'Nächster Haustyp',rel[0].name,rel[0].hero)}`};

const FAQ=[
  ['Was kostet ein Holzhaus von Esterbauer?', 'Die Kosten hängen von Haustyp, Wohnfläche, Dachform und Ausbaustufe ab (außen fertig, belagsfertig oder schlüsselfertig). Einen klaren Preisrahmen rechnen wir gemeinsam schon im Erstgespräch – bevor Planungskosten entstehen.', ''],
  ['Wie lange dauert der Bau?', 'Wände, Decken und Dach entstehen trocken in unserer Halle in Furkern. Auf der Baustelle steht der Rohbau in wenigen Tagen – beim viergeschoßigen Mehrparteienhaus in Oberndorf in genau einer Woche bis zum Dach.', ''],
  ['Holzriegelbau oder Massivholz?', 'Beide Bauweisen sind wohngesund, langlebig und hochwärmedämmend. Holzriegelbau punktet mit schlanken Wänden und starkem Preis-Leistungs-Verhältnis; Massivholz und Blockhäuser mit sichtbarer Holzmasse und Speicherwirkung.', ''],
  ['Brauche ich vorab ein Grundstück oder einen Architekten?', 'Beides ist kein Muss. Wir prüfen Ihren vorhandenen Bauplatz gemeinsam – oder planen mit unserem Architekten im Haus genauso gerne wie auf Basis Ihres eigenen Architektenentwurfs.', ''],
  ['Übernimmt Esterbauer Einreichplan, Behörden und Gewerke?', 'Ja. Als Generalunternehmer kümmern wir uns um Einreichplan, Energieausweis, Behördengänge, Angebotsprüfung und die Koordination aller Gewerke bis zur Schlüsselübergabe.', ''],
  ['In welcher Region baut Esterbauer – und wie steht es um Förderungen?', 'Unser Kerngebiet liegt in Salzburg, Oberösterreich und Bayern (Projekte bis Klosterneuburg und an den Königssee). Ökologischer Holzbau erfüllt beste Voraussetzungen für Landes-Wohnbauförderungen.', '']
];
const faqList=()=>`<div class="faq reveal">${FAQ.map(([q,a,t])=>`<details><summary>${q}</summary><div class="a"><p>${a}</p>${t?`<p class="todo">${t}</p>`:''}</div></details>`).join('')}</div>`;
P.weg=()=>`${phero('bung6','<span>Ihr Weg zum Haus</span>','Sicher planen.<br><em>Entspannt bauen.</em>','Grundstück, Budget und Kostensicherheit: Bevor der erste Strich gezeichnet wird, klären wir die drei wichtigsten Fragen offen und ehrlich mit Ihnen.')}
<section class="section light"><div class="wrap">
  <div class="way reveal"><div><span class="num">1</span><span class="eyebrow">Grundstück &amp; Lage</span><h2 class="h-m">Erst der Bauplatz, dann der Grundriss.</h2></div>
  <div><p class="lead">Ein stimmiges Holzhaus wächst aus dem Grundstück heraus. Bevor wir entwerfen, prüfen wir Ihren Bauplatz gemeinsam – so vermeiden Sie teure Umplanungen und nutzen Sonne, Aussicht und Bauordnung optimal.</p>
  <ul class="checklist"><li><b>Bebauungsplan &amp; Bauordnung</b><span>Wir prüfen Dachform, Firsthöhe, Abstände und Geschossflächen vorab.</span></li><li><b>Topografie &amp; Ausrichtung</b><span>Hanglage, Keller oder Bodenplatte, Tageslicht und Gartenausrichtung.</span></li><li><b>Baustellenlogistik</b><span>Klare Prüfung der Zufahrt für Lkw-Anlieferung und Kranmontage.</span></li><li><b>Noch kein Bauplatz?</b><span>Wir klären Bedarf und Budgetrahmen vorab – damit Sie beim passenden Grund sofort handlungsfähig sind.</span></li></ul>
  <p class="todo">Grundstücksbörse und Partnermakler sind Teil der Strategie (Hebel 1). Zusagen dazu erst nach Abstimmung mit Esterbauer.</p></div></div>
  <div class="way reveal"><div><span class="num">2</span><span class="eyebrow">Budget &amp; Förderung</span><h2 class="h-m">Ehrliche Zahlen von Anfang an.</h2></div>
  <div><p class="lead">Sie sollen früh wissen, was realistisch ist. Haustyp, Wohnfläche, Dachform und Ausbaustufe ergeben einen klaren Preisrahmen – lange bevor Planungskosten anfallen.</p>
  <ul class="checklist"><li><b>Realistischer Preisrahmen im Erstgespräch</b><span>Transparent aufgeschlüsselt nach den Faktoren, die das Budget wirklich bewegen.</span></li><li><b>Flexible Ausbaustufen</b><span>Außen fertig, belagsfertig mit Eigenleistung oder komplett schlüsselfertig.</span></li><li><b>Wohnbauförderung &amp; Energieeffizienz</b><span>Wir achten von Beginn an auf Förderkriterien in Salzburg und Oberösterreich.</span></li></ul>
  <p class="todo">Partnerbank für einen schnellen Finanzierungs-Check und aktuelle Förderinfos für Salzburg und Oberösterreich ergänzen.</p></div></div>
  <div class="way reveal"><div><span class="num">3</span><span class="eyebrow">Generalunternehmen</span><h2 class="h-m">Ein Ansprechpartner. Ein Zeitplan. Keine Lücken.</h2></div>
  <div><p class="lead">Als Generalunternehmer tragen wir die Gesamtverantwortung für Ihr Bauvorhaben. Wir kalkulieren sauber, koordinieren alle regionalen Gewerke und halten Termine wie Qualität im Blick.</p>
  <ul class="checklist"><li><b>Klare Leistungsbeschreibung</b><span>Jede Position nachvollziehbar dokumentiert – ohne versteckte Nachträge.</span></li><li><b>Trockene Vorfertigung in Furkern</b><span>Witterungsunabhängige Produktion im eigenen Werk statt nasser Baustelle.</span></li><li><b>Montage in Tagen</b><span>Schnell regendicht, kurze Finanzierungs- und Übergangszeit.</span></li><li><b>Persönliche Begleitung</b><span>Direkter Draht zur Geschäftsführung und Bauleitung bis zur Schlüsselübergabe.</span></li></ul>
  <p class="todo">Fixpreis und Fixtermin ab Unterschrift nur versprechen, wenn Esterbauer das verbindlich halten kann.</p>
  <div class="btns" style="margin-top:26px"><a class="btn solid" href="/ablauf">Ablauf im Detail ansehen ${arr}</a></div></div></div>
</div></section>
<section class="section"><div class="wrap"><div class="grid2" style="align-items:end;margin-bottom:36px"><div class="reveal"><span class="eyebrow">Häufige Fragen zum Holzhausbau</span><h2 class="h-l">Klare Antworten<br><em>auf Ihre Fragen.</em></h2></div><p class="lead mute reveal">Haben Sie eine konkrete Frage zu Ihrem Bauplatz oder Projekt? Rufen Sie uns direkt an: <a href="tel:+43774820199" style="text-decoration:underline;text-underline-offset:3px">+43 7748 20 199</a>.</p></div>${faqList()}</div></section>
${ctaBlock(true)}
<section class="eb-feature eb-end-band"><div class="wrap eb-feature-in">
  <div><span class="eyebrow">Persönlich aus Moosdorf · Seit 1992</span><h2 class="h-l">Lieber gleich<br><em>miteinander sprechen?</em></h2><p class="lead">Furkern 15 · 5141 Moosdorf · Österreich &amp; Bayern</p></div>
  <div class="btns"><a class="btn eb-btn-inv" href="tel:+43774820199">T +43 7748 20 199</a><a class="btn eb-btn-ghost" href="/kontakt" data-want="Erstgespräch">Erstgespräch vereinbaren ${arr}</a></div>
</div></section>`;
P.konfigurator=()=>`<section class="section konfig kpage"><div class="wrap">
  <div class="kpage-head"><div><span class="eyebrow">3D-Hauskonfigurator · Online</span><h1 class="h-l kpage-h">Ihr Holzhaus.<br><em>Vorab erleben.</em></h1></div><p class="lead mute">Kombinieren Sie Haustyp, Wohnfläche, Dachform, Fassade, Holzschalung, Fenster, Sonnenschutz, Keller, Stellplatz und Sonnenausrichtung direkt in 3D. Ihre Konfiguration bleibt gespeichert und lässt sich mit einem Klick an Ihre Anfrage anhängen – so steigen wir im Erstgespräch sofort konkret ein.</p></div>
  <div class="grid"><div class="viewer" id="viewer"><img class="v-ph" alt="" aria-hidden="true" src="${im(`rd_${cfg.model}_${cfg.roof}`)||im('rd_efh_sattel')}"><span class="v-load" role="status">3D-Modell wird geladen …</span><div class="hint"><i>↻</i><span class="h-mouse">Ziehen dreht · Scrollen zoomt</span><span class="h-touch">Wischen dreht · zwei Finger zoomen</span></div><span class="badge" id="vBadge"></span><div class="compass" aria-hidden="true"><span><svg viewBox="0 0 44 44"><text x="22" y="11" text-anchor="middle" font-size="9" font-weight="700" fill="#efeae0" font-family="sans-serif">N</text><path d="M22 13l4.5 9h-9z" fill="#e0643c"/><path d="M22 34l4.5-9h-9z" fill="rgba(239,234,224,.5)"/></svg></span></div><div class="seg time"><button data-time="tag" aria-pressed="true">Tag</button><button data-time="abend" aria-pressed="false">Abend</button></div><label class="sunsl"><span>Sonnenstand</span><input type="range" data-sun min="6" max="20.5" step="0.25" value="14.5" aria-label="Sonnenstand nach Uhrzeit"><output data-sunout>14:30 Uhr</output></label><div class="vtools"><button type="button" data-vt="dims" aria-pressed="false" aria-label="Maße einblenden" title="Maße einblenden"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17h18M3 14v6M21 14v6M7 15.5v3M11 15.5v3M15 15.5v3M5 9l7-5 7 5v2H5z"/></svg></button><button type="button" data-vt="full" aria-pressed="false" aria-label="Vollbild" title="Vollbild"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg></button><button type="button" data-vt="shot" aria-label="Bild speichern" title="Bild speichern" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg></button></div><div class="seg views" aria-label="Ansicht"><button type="button" data-view="front">Vorne</button><button type="button" data-view="ecke">Ecke</button><button type="button" data-view="seite">Seite</button><button type="button" data-view="hinten">Hinten</button><button type="button" data-view="oben">Von oben</button></div></div><div>${konfigControls(true)}<p class="todo">Richtpreis-Spanne je Haustyp, Größe und Ausbaustufe hier einblenden, sobald Esterbauer die Zahlen freigibt.</p><div></div></div></div>
</div></section>
<section class="section light"><div class="wrap grid2">
  <div class="reveal"><span class="eyebrow">Der nächste Schritt</span><h2 class="h-m">Vom 3D-Entwurf zum Einreichplan.</h2><div class="prose"><p>Ihr konfiguriertes Modell ist ein praktischer Startpunkt – kein starres Raster. Im Erstgespräch bei uns in Furkern oder direkt auf Ihrem Grundstück schärfen wir Raumaufteilung, Ausstattung und Budget gemeinsam.</p><p>Anschließend erstellen wir Reinzeichnung, Einreichplan und Energieausweis und übernehmen als Generalunternehmer alle Behördenwege und Gewerke bis zur Schlüsselübergabe.</p></div><a class="btn" href="/ablauf">Ablauf &amp; Generalunternehmen ${arr}</a></div>
  <div class="img ratio-43 reveal"><img src="${im('gu_plan')}" alt="Planungsgespräch mit Grundriss bei Esterbauer Holzbau"></div>
</div></section>`;

P.ablauf=()=>`${phero('furkern','<span>Ablauf, Weg &amp; FAQ</span>','Sicher planen.<br><em>Entspannt bauen.</em>','Als Generalunternehmer klären wir Grundstück, Budget, Einreichplan, Vorfertigung und alle Gewerke aus einer Hand.')}
<section class="section light"><div class="wrap">
  <div class="grid2" style="align-items:end;margin-bottom:34px"><div class="reveal"><span class="eyebrow">Fünf klare Phasen</span><h2 class="h-l">Von der Skizze <em>zum Schlüssel.</em></h2></div><blockquote class="quote reveal">Persönliche Begleitung, Handschlagqualität und volle Verantwortung bis zur Übergabe.<cite>Karl-Heinz Esterbauer · Geschäftsführer</cite></blockquote></div>
  <div class="feat reveal">
    <div><span class="n">01</span><b>Grundstück &amp; Budget</b><p>Wir prüfen Bauplatz, Bauordnung und Ausrichtung gemeinsam und rechnen früh einen ehrlichen Preisrahmen inkl. Wohnbauförderung.</p></div>
    <div><span class="n">02</span><b>Entwurf &amp; Einreichplan</b><p>Planung mit unserem Architekten oder ab Ihrem eigenen Entwurf – inklusive Bemusterung, Energieausweis und Behördenwegen.</p></div>
    <div><span class="n">03</span><b>Kalkulation &amp; Gewerke</b><p>Klare Leistungsbeschreibung schwarz auf weiß und geprüfte Angebote unserer regionalen Partner für Haustechnik, Elektro und Ausbau.</p></div>
    <div><span class="n">04</span><b>Vorfertigung &amp; Montage</b><p>Trockene Elementfertigung in unserer Halle in Furkern, punktgenaue Kranmontage in Tagen und direkte Bauleitung vor Ort.</p></div>
    <div><span class="n">05</span><b>Schlüsselübergabe</b><p>Gemeinsame Abnahme und bezugsfertige Übergabe – aufsperren, durchatmen, endlich Zuhause dahoam.</p></div>
    <div style="display:flex;align-items:center"><a class="btn solid" href="/kontakt" data-want="Erstgespräch">Erstgespräch vereinbaren ${arr}</a></div>
  </div>
</div></section>
${buildSection()}
<section class="section light" id="faq"><div class="wrap"><div class="grid2" style="align-items:end;margin-bottom:32px"><div class="reveal"><span class="eyebrow">Häufige Fragen</span><h2 class="h-l">Klare Antworten <em>vorab.</em></h2></div><p class="lead mute reveal">Persönliche Frage? Direkt anrufen: <a href="tel:+43774820199" style="text-decoration:underline;text-underline-offset:3px">+43 7748 20 199</a></p></div>${faqList()}</div></section>
${ctaBlock(false)}`;

const EB_BLOCKS={
  b1:[['media/eb/eb_01.webp','01 / Bergheim'],['media/eb/eb_02.webp','02 / Projektansicht'],['media/eb/eb_03.webp','03 / Fessler'],['media/eb/eb_04.webp','04 / Projektansicht'],['media/eb/eb_05.webp','05 / Fellner']],
  b2:[['media/eb/eb_06.webp','06 / Projektansicht'],['media/eb/eb_07.webp','20 / Horvath'],['media/eb/eb_08.webp','21 / Projektansicht'],['media/eb/eb_09.webp','22 / Mattsee'],['media/eb/eb_10.webp','23 / Modernes Haus mit Holzterrasse']],
  b3:[['media/eb/eb_11.webp','24 / Modernes Wohnhaus'],['media/eb/eb_12.webp','25 / Schally'],['media/eb/eb_13.webp','26 / Projektansicht'],['media/eb/eb_14.webp','27 / Schied'],['media/eb/eb_15.webp','07 / Projektansicht']],
  b4:[['media/eb/eb_16.webp','08 / Projektansicht'],['media/eb/eb_17.webp','09 / Projektansicht'],['media/eb/eb_18.webp','10 / Projektansicht'],['media/eb/eb_19.webp','11 / Projektansicht'],['media/eb/eb_20.webp','12 / Projektansicht'],['media/eb/eb_21.webp','13 / Projektansicht']],
  b5:[['media/eb/eb_22.webp','14 / Projektansicht'],['media/eb/eb_23.webp','15 / Projektansicht'],['media/eb/eb_24.webp','16 / Projektansicht'],['media/eb/eb_25.webp','17 / Projektansicht'],['media/eb/eb_26.webp','18 / Projektansicht'],['media/eb/eb_27.webp','19 / Projektansicht']]
};
const ebBlock=(ey,title,items,wide=false,altSec=false,ctaHtml='')=>`<section class="section ${altSec?'light':''} eb-block"><div class="wrap">
  <div class="eb-head"><div><span class="eyebrow">${ey}</span><h2 class="h-l">${title}</h2></div>${ctaHtml}</div>
  <div class="eb-gal${wide?' eb-wide':''}${items.length%2===0?' eb-even':''}">${items.map(([src,cap])=>`<figure class="eb-fig"><div class="eb-img b-img" data-zoom="${src}" data-cap="${cap}"><img src="${src}" alt="${cap}" loading="lazy"></div><figcaption>${cap}</figcaption></figure>`).join('')}</div>
</div></section>`;

P.referenzen=()=>`${phero('media/eb/eb_01.webp','<span>Referenzen &amp; Portfolio</span>','Gebaute Architektur.<br><em>In Holz umgesetzt.</em>','Zehn ausführliche Projekt-Referenzen sowie alle 27 Architektur-Einblicke aus Salzburg, Oberösterreich, Bayern und Niederösterreich.')}
<section class="section light"><div class="wrap">
  <div class="filters" data-filters><button aria-pressed="true" data-f="">Alle</button>${[...new Set(REFS.map(r=>r.typ))].map(t=>`<button aria-pressed="false" data-f="${t}">${t}</button>`).join('')}</div>
  <div class="refgrid" id="refgrid">${REFS.map((r,i)=>refCard(r,i===0||i===9)).join('')}</div>
</div></section>
${ebBlock('Portfolio · 04','Perspektiven <em>&amp; Details.</em>',EB_BLOCKS.b4,false,false)}
<section class="eb-band"><div class="wrap eb-band-in"><div><span class="eyebrow">Gemeinsam weiterdenken</span><h2 class="h-m">Vom Entwurf <em>zum Gebäude.</em></h2></div><p class="lead">Individueller Holzbau · Holzhybridbau · Bauen im Bestand</p></div></section>
${ebBlock('Portfolio · 05','Weitere <em>Einblicke.</em>',EB_BLOCKS.b5,true,false)}
<section class="section light"><div class="wrap"><span class="eyebrow">Stimmen aus der Praxis</span><h2 class="h-m" style="margin-bottom:28px">Was unsere Bauherren sagen.</h2>${testi(5)}</div></section>
${ctaBlock(false)}`;

P.referenz=(slug)=>{const r=REFS.find(x=>x.slug===slug);if(!r)return P.notfound();const i=REFS.indexOf(r);const next=REFS[(i+1)%REFS.length];
 return `${phero(r.video?'oposter':r.imgs[0],`<a href="/referenzen">Referenzen</a><span>/</span><span>${r.typ}</span>`,`${r.fam}<br><em>${r.ort}</em>`,'',r.video?VID.oberndorf:null)}
<section class="section light"><div class="wrap grid2" style="align-items:start">
  <div class="reveal"><span class="eyebrow">${r.typ} · ${r.ort}</span><h2 class="h-m">Das Projekt</h2><div class="specs">${r.facts.map(([b,s])=>`<div><b>${b}</b><small>${s}</small></div>`).join('')}</div></div>
  <div class="prose reveal"><p>${r.text}</p><p>Falls wir damit Ihr Interesse wecken konnten und Sie gerne auch ein Projekt mit uns realisieren wollen, machen Sie doch gleich einen Beratungstermin mit uns aus. Wir freuen uns!</p><a class="btn solid" href="/kontakt">Beratungstermin ${arr}</a></div>
</div></section>
${r.imgs.length>1?`<section class="section"><div class="wrap">${gallery(r.imgs.concat(r.imgs.length<4?[]:[]))}</div></section>`:''}
<section class="section tight light"><div class="wrap"><a class="refc wide" href="/referenzen/${next.slug}"><div class="ref-media b-img">${next.video?`<img src="${im('oposter')}" alt="">`:`<img src="${im(next.imgs[0])}" alt="">`}</div><div class="t"><small>Nächstes Projekt · ${next.ort}</small><b>${next.fam} →</b></div></a></div></section>`};

P.holzbau40=()=>`${phero('oposter','<span>Holzbau 4.0</span>','Ausblicke in die Zukunft <em>des Holzbaus.</em>','Serielle Sanierung, Holzhybrid, Aufstockung, Modulbau: Was wir seit Jahren für Einfamilienhäuser tun, skalieren wir auf Bestand, Städtebau und Gewerbe.',VID.oberndorf)}
<section class="section light"><div class="wrap grid2" style="align-items:start">
  <div class="reveal"><span class="eyebrow">Serielle Sanierung</span><h2 class="h-m">Fertige Holzrahmenwände für den Bestand.</h2><div class="prose"><p>Die energetische Sanierung mit unseren seriell vorgefertigten Holzelementen ist effektiv und sorgt für kurze Montagezeiten. Wir finden für jedes Gebäude die passende Lösung und erzielen in allen Bereichen Neubau-Niveau. Fassaden- und Dachelemente können jederzeit mit vormontierter Photovoltaik ausgeliefert werden.</p></div>
  <div class="feat" style="grid-template-columns:1fr 1fr"><div><span class="n">Hard Facts</span><b>Vorfertigung am Standort</b><p>Termingenaue Lieferung, kurze Montage- und Bauzeiten, Kostensenkung durch serielle Abwicklung.</p></div><div><span class="n">Vorgehensweise</span><b>In fünf Schritten</b><p>Bestandsaufnahme · CAD-Planung inkl. Statik, Bauphysik und energetischer Optimierung · Hinweis auf Förderungen · Produktion mit terminiertem Lieferdatum · Montage.</p></div></div></div>
  <div class="img ratio-34 reveal"><img src="${im('h40_3')}" alt="Serielle Sanierung mit Holzelementen"></div>
</div></section>
<section class="section"><div class="wrap">
  <div class="grid2" style="margin-bottom:48px"><div class="img ratio-43 reveal"><img src="${im('h40_2')}" alt="Holzhybrid-Bürogebäude"></div>
  <div class="reveal"><span class="eyebrow">Beton + Stahl + Glas</span><h2 class="h-m">Holzhybridbau: das Beste aus zwei Welten.</h2><div class="prose" style="color:var(--bone-2)"><p>Eine wirtschaftliche, einfache und bewährte Tragstruktur aus Beton und Stahl, gepaart mit einer hochwärmedämmenden, platzsparenden und ökologischen Gebäudehülle aus Holz. Die Verbindung von herkömmlichen Bauweisen mit vorgefertigten Holzelementen ist den jeweils „reinen“ Bauweisen deutlich überlegen – die perfekte Symbiose aus Wirtschaftlichkeit und Nachhaltigkeit.</p></div>
  <div class="kpi" style="margin-top:20px"><div><b>+</b><small>Nachhaltigkeit &amp; Energieeffizienz</small></div><div><b>+</b><small>Flexibilität in Gestaltung</small></div><div><b>+</b><small>Schnellere Bauzeit</small></div><div><b>+</b><small>Platzsparende Hülle</small></div></div></div></div>
  <div class="grid2"><div class="reveal"><span class="eyebrow">Aufstockung &amp; Nachverdichtung</span><h2 class="h-m">Räume effizient nutzen.</h2><div class="prose" style="color:var(--bone-2)"><p>Die Nachverdichtung durch Aufstockung ist eine nachhaltige Lösung zur Schaffung von Wohn- und Arbeitsraum, ohne zusätzliche Flächen zu versiegeln. Bestehende Flächen werden erweitert und verdichtet, wo öffentlicher Raum knapp ist. Mit der Holzmodul- bzw. Holzhybridbauweise kombinieren wir die Vorteile von Holz und anderen Materialien – flexibel, schnell und mit geringer Umweltbelastung.</p></div></div>
  <div class="img ratio-43 reveal"><img src="${im('h40_5')}" alt="Aufstockung in Holzbauweise"></div></div>
</div></section>
<section class="section light"><div class="wrap grid2">
  <div class="img ratio-43 reveal" data-zoom="w_wand"><img src="${im('w_wand')}" alt="Vorgefertigte Wandelemente mit eingebauten Fenstern in der Halle in Furkern"></div>
  <div class="reveal"><span class="eyebrow">Modulbauweise · Die kleine Revolution</span><h2 class="h-m">Gemütlich. Innovativ. Vereint.</h2><div class="prose"><p>Vorgefertigte Module werden hergestellt und vor Ort zu kompletten Gebäuden zusammengesetzt. Das verkürzt die Bauzeiten erheblich, minimiert Bauabfälle und reduziert die Umweltbelastung. Durch die Normung in der Fertigung sind die Module auch ökonomisch optimal durchdacht – ob Wohngebäude, Büros oder öffentliche Einrichtungen.</p></div></div>
</div><div class="wrap" style="margin-top:clamp(48px,7vw,96px)"><div class="reveal" style="margin-bottom:28px"><span class="eyebrow">Blick in die Fertigung · Furkern</span><h2 class="h-m">Hier wird seriell gebaut.</h2></div><div class="reveal">${gallery(['w_halle','w_halle2','w_putz2','w_stapler','w_stapel'])}</div></div></section>
<section class="section"><div class="wrap grid2"><div class="reveal"><span class="eyebrow">Unser Selbstverständnis</span><h2 class="h-l">Ist selbstverständlich.</h2></div><div class="reveal"><p class="lead mute">Wir verarbeiten aus Überzeugung nachhaltige, nachwachsende und recycelte Dämmmaterialien wie Zellulose, Holzfaser, Stroh oder Blähglas. Damit nicht nur das Wohnklima, sondern das Klima an sich geschützt ist. Esterbauer als Generalunternehmer. Wir als Team. Lassen Sie uns schon heute gemeinsam Zukunft bauen.</p><a class="btn solid" href="/kontakt">Kontaktieren Sie uns ${arr}</a></div></div></section>
${ctaBlock(true)}
<section class="eb-feature eb-end-band"><div class="wrap eb-feature-in">
  <div><span class="eyebrow">Persönlich aus Moosdorf · Seit 1992</span><h2 class="h-l">Lieber gleich<br><em>miteinander sprechen?</em></h2><p class="lead">Furkern 15 · 5141 Moosdorf · Österreich &amp; Bayern</p></div>
  <div class="btns"><a class="btn eb-btn-inv" href="tel:+43774820199">T +43 7748 20 199</a><a class="btn eb-btn-ghost" href="/kontakt" data-want="Erstgespräch">Erstgespräch vereinbaren ${arr}</a></div>
</div></section>`;

P.ueberuns=()=>`${phero('media/eb/eb_05.webp','<span>Über uns</span>','Aus dem richtigen Holz <em>geschnitzt.</em>','Seit Jahrzehnten steht Esterbauer für Verlässlichkeit, kompetente Beratung und komplette Bauabwicklung – ein Familienbetrieb aus Moosdorf mit 25 Mitarbeitern.')}
<section class="section light"><div class="wrap grid2" style="align-items:start">
  <div class="reveal"><span class="eyebrow">Unsere Geschichte</span><h2 class="h-m">Holz war schon immer die Leidenschaft.</h2><div class="img ratio-34" style="margin-top:28px;max-width:420px"><img src="${im('kh')}" alt="Karl-Heinz Esterbauer"></div></div>
  <div class="prose reveal"><p>Holz war schon immer die Leidenschaft von Inhaber und Gründer Karl-Heinz Esterbauer, der in den 80ern den Beruf des Zimmerers und Sägers erlernte und daraufhin über ein halbes Jahrzehnt ein Sägewerk leitete. Auf der Suche nach neuen Herausforderungen fing er Mitte der 90er Jahre an, Blockhäuser in Finnland produzieren zu lassen, die im Bausatz gefertigt und in Österreich montiert wurden – mit Erfolg. Gemeinsam mit finnischen Partnerfirmen entstanden Riegel- und Ständerbauhäuser, bevor diese in weiterer Folge selbst hergestellt wurden.</p><p>Mit einer Reihe an Innovationen wurde diese Idee weiterentwickelt und die Nachhaltigkeit mehr und mehr in den Vordergrund gerückt. Gemeinsam mit der Waldwirtschaftsgemeinschaft durchlief Esterbauer eine Zertifizierung, die sämtliche Schritte von der Holzernte im Wald bis zum fertigen Produkt nachvollziehbar macht. Darauf wurde auch der WWF aufmerksam: 2006 bekam Esterbauer den Panda-Award – als erster Holzbaubetrieb europaweit mit FSC-Zertifizierung.</p><p>2010 wurde in den neuen, großen Standort in Furkern investiert, wo das Werk bis heute mit 25 Mitarbeitern für glückliche Besitzer moderner und individueller Häuser sorgt.</p></div>
</div></section>
<section class="section"><div class="wrap"><span class="eyebrow">Zeitstrahl</span><h2 class="h-m">Von der Lehre zum Werk.</h2>
  <div class="tl-hint" aria-hidden="true">Wischen für mehr →</div><div class="tl"><div class="tl-rail" tabindex="0" role="region" aria-label="Firmengeschichte, seitlich scrollbar">
    ${[['1982','Ausbildung und Abschluss der Lehren Zimmermann und Säger'],['1990','8 Jahre Sägewerksleiter'],['1992','Selbstständigkeit als Zimmerer, später als Hausverkäufer',1],['1995','Zusammenarbeit mit finnischen Blockhausproduzenten'],['2001','Ankauf eines Zimmereibetriebes'],['2004','Entwicklung des Wood-Mega-Therm'],['2006','Verleihung des WWF Panda-Award – erster FSC-zertifizierter Holzbaubetrieb Europas',1],['2008','Zusammenarbeit mit Größen wie Zaha Hadid'],['2010','Neuer, größerer Standort in Furkern',1],['Heute','25 Mitarbeiter, Holzbau 4.0']].map(([y,t,b])=>`<div class="tl-item${b?' big':''}"><b>${y}</b><p>${t}</p></div>`).join('')}
  </div></div></div></section>
<section class="section light"><div class="wrap">
  <div class="grid2" style="align-items:end;margin-bottom:40px"><div class="reveal"><span class="eyebrow">Unsere Mission</span><h2 class="h-l">Gesunde Häuser.<br>Made in Austria.</h2></div><p class="lead mute reveal">Wir bauen ausschließlich Gebäude, in denen wir selbst gerne leben und arbeiten würden – zu einem Preis, der dennoch leistbar ist. Ein ehrliches Miteinander von Menschen zu Menschen, Termintreue und Verlässlichkeit sind für uns selbstverständlich.</p></div>
  <div class="feat reveal">
    <div><span class="n">Wir bieten mehr</span><b>Qualität &amp; Service</b><p>Der Bau eines Hauses ist ein besonderes Ereignis. Deshalb nehmen wir uns schon in der Planung Zeit, Ihre Wünsche genau zu besprechen. Eine Ansprechperson steht immer an Ihrer Seite – Einreichplan, Energieausweis, schlüsselfertige Übergabe.</p></div>
    <div><span class="n">Effiziente Sicherheit</span><b>Energie &amp; Technik</b><p>Am neuesten Stand der Technik – von der Trinkwasseraufbereitung über die Gebäudekühlung bis zur Wärmepumpe. Gebäudehüllen, die innovative Energietechnik von Anfang an berücksichtigen.</p></div>
    <div><span class="n">Gesunde Häuser</span><b>Baubiologie</b><p>Geprüfte, gesundheitlich unbedenkliche Baumaterialien, perfekt für Allergiker. Holz wirkt wie eine natürliche Klimaanlage; dampfdiffusionsoffen gebaut vermeiden wir Feuchteschäden vorausschauend.</p></div>
  </div>
</div></section>
<section class="section light" style="padding-top:0"><div class="wrap grid3"><div class="img ratio-43 reveal"><img src="${im('mat2')}" alt="Holzschindeln"></div><div class="img ratio-43 reveal"><img src="${im('mat1')}" alt="Holzfaserdämmung"></div><div class="img ratio-43 reveal"><img src="${im('pv')}" alt="Photovoltaik auf dem Dach"></div></div></section>
<section class="section"><div class="wrap">
  <span class="eyebrow">Weitsichtig, ökologisch, nachhaltig</span><h2 class="h-l" style="margin-bottom:32px">Unsere Geschäftsführung.</h2>
  <div class="team reveal">
    <div class="member"><div class="img"><img src="${im('p_kh')}" alt="Karl-Heinz Esterbauer"></div><div class="t"><b>Karl-Heinz Esterbauer</b><small>Geschäftsführer · Vertrieb &amp; Visionen</small><a href="mailto:vertrieb@esterbauer-haus.com">vertrieb@esterbauer-haus.com</a><a href="tel:+4377482019914">T +43 7748 20 199 14</a></div></div>
    <div class="member"><div class="img"><img src="${im('p_ve')}" alt="Veronika Esterbauer"></div><div class="t"><b>Veronika Esterbauer</b><small>Vermietung &amp; Verwaltung</small><a href="mailto:verwaltung@esterbauer-haus.com">verwaltung@esterbauer-haus.com</a><a href="tel:+4377482019921">T +43 7748 20 199 21</a></div></div>
    <div class="member"><div class="img"><img src="${im('p_da')}" alt="Daniel Esterbauer"></div><div class="t"><b>Daniel Esterbauer</b><small>Bauleitung · Holzbaumeister</small><a href="mailto:bauleitung@esterbauer-haus.com">bauleitung@esterbauer-haus.com</a><a href="tel:+43774820199">T +43 7748 20 199</a></div></div>
  </div>
</div></section>
<section class="split light"><div class="img"><img src="${im('furkern')}" alt="Standort Furkern bei Nacht"></div><div class="txt reveal"><span class="eyebrow">Standort Furkern</span><h2 class="h-m">Wo Ihre Wände entstehen.</h2><div class="prose"><p>Seit 2010 fertigen wir in Furkern bei Moosdorf – Halle, Planung und Büro unter einem Dach, das wir selbst in Holz gebaut haben. Hier beraten wir Sie zu Bauweise und Baumaterialien, hier sehen Sie Ihre Wände, bevor sie auf die Baustelle gehen.</p></div><div class="btns"><a class="btn solid" href="/kontakt">Besuch vereinbaren ${arr}</a><a class="btn" href="/jobs">Jobs bei Esterbauer</a></div></div></section>
<section class="section light" style="padding-top:0"><div class="wrap"><span class="eyebrow">Zufriedene Kunden</span><h2 class="h-m" style="margin-bottom:28px">Wenn Erwartungen übertroffen werden.</h2>${testi(3)}</div></section>
${ctaBlock(false)}`;

const JOBS=[
  {
    badge:'STELLENPROFIL',
    title:'Senior Kalkulant &amp; Technischer Einkäufer Holzbau / Holzmodulbau (m/w/d)',
    meta:['Standort: 5141 Moosdorf','Anstellung: Vollzeit, 40 Wochenstunden','Gehalt: Ab € 55.000 brutto jährlich, mit Bereitschaft zur Überzahlung je nach Qualifikation und Berufserfahrung.'],
    intro:'',
    sections:[
      ['Aufgaben und Verantwortungsbereich',[
        'Eigenverantwortliche Angebots-, Auftrags- und Nachkalkulation von Holzbau- und Holzmodulbauprojekten',
        'Selbstständiger technischer und kaufmännischer Einkauf einschließlich Angebotsvergleichen, Preis- und Nachverhandlungen',
        'Kaufmännische und technische Projektabwicklung in Zusammenarbeit mit Projektleitung, Produktion und Montage',
        'Bedarfsermittlung, Materialbestellungen und Überwachung der Liefertermine',
        'Laufende Kosten- und Budgetkontrolle sowie Optimierung der Projektwirtschaftlichkeit',
        'Erstellung und Prüfung von Abrechnungen, Nachträgen sowie Lieferanten- und Subunternehmerrechnungen',
        'Aktive Optimierung der Einkaufskonditionen, Materialkosten und internen Prozesse'
      ]],
      ['Fachliches Anforderungsprofil',[
        'Abgeschlossene technische Ausbildung im Bereich Holzbau, Zimmerei, Bautechnik oder vergleichbare Qualifikation',
        'Zwingend mehrjährige Berufserfahrung im Holzbau, idealerweise im Holzmodulbau',
        'Mehrjährige Erfahrung im technischen und kaufmännischen Einkauf',
        'Fundierte Kenntnisse in Kalkulation, Projektabwicklung und Abrechnung',
        'Sicherer Umgang mit branchenüblichen Kalkulationsprogrammen, ERP-Systemen und MS Office'
      ]],
      ['Persönliches Anforderungsprofil',[
        'Hohes Maß an Eigenverantwortung, Selbstständigkeit und Eigeninitiative',
        'Ausgeprägte Verhandlungssicherheit und Durchsetzungsvermögen',
        'Selbstbewusstes, resolutes und professionelles Auftreten',
        'Unternehmerisches Denken sowie ausgeprägtes Kosten- und Ergebnisbewusstsein',
        'Entscheidungsfreude, Organisationstalent und Hands-on-Mentalität',
        'Strukturierte, lösungsorientierte und zuverlässige Arbeitsweise'
      ]]
    ],
    notes:[
      ['Unsere Erwartung',[
        'Wir suchen eine erfahrene und durchsetzungsstarke Persönlichkeit, die eigenständig wirtschaftliche Verantwortung übernimmt, bestehende Preise und Prozesse kritisch hinterfragt, konsequent nachverhandelt und Optimierungspotenziale erkennt und umsetzt.',
        'Ziel ist es, durch aktives Handeln die Wirtschaftlichkeit und Rentabilität unserer Projekte nachhaltig zu steigern.'
      ]]
    ],
    subject:'Bewerbung%20Senior%20Kalkulant%20%26%20Technischer%20Einkaeufer%20(m%2Fw%2Fd)'
  },
  {
    badge:'STELLENANZEIGE / TECHNIK · HOLZBAU · MODULBAU · SERIELLE FERTIGUNG',
    title:'Senior Holzbautechniker (m/w/d) – Arbeitsvorbereitung &amp; Produktionssteuerung',
    meta:['Arbeitsort: Moosdorf, OÖ','Vollzeit: 40 Std./Woche','Jahresbruttogehalt: 55.000 €'],
    intro:'Zur Verstärkung unserer technischen Abteilung suchen wir einen erfahrenen Holzbautechniker mit fundierten Kenntnissen im konstruktiven Holzbau, Modulbau sowie in der industriellen und seriellen Fertigung.',
    sections:[
      ['Aufgabenbereich',[
        'Eigenverantwortliche Projektbearbeitung vom Einreichplan über die Ausführungs- und Detailplanung bis zur produktionsgerechten Werk- und Montageplanung.',
        'Konstruktion und Arbeitsvorbereitung für Holzsystembau, Modulbau und mehrgeschossigen Holzbau.',
        'Erstellung von Fertigungsunterlagen, Material- und Stücklisten sowie Aufbereitung von CNC-Produktionsdaten.',
        'Produktionsplanung und -steuerung unter Berücksichtigung von Qualität, Kosten und Terminen.',
        'Optimierung und Standardisierung von Konstruktionen und seriellen Fertigungsprozessen.',
        'Koordination zwischen Planung, Projektleitung, Einkauf, Produktion und Montage.',
        'Weiterentwicklung der Digitalisierung und industriellen Vorfertigung.'
      ]],
      ['Anforderungsprofil',[
        'Abgeschlossene technische Ausbildung im Holzbau, in der Holztechnik oder Bautechnik bzw. vergleichbare Qualifikation.',
        'Mehrjährige einschlägige Berufserfahrung im Holzbau, Elementbau oder Modulbau.',
        'Fundierte Kenntnisse im konstruktiven und mehrgeschossigen Holzbau.',
        'Verständnis für serielle Fertigung, Arbeitsvorbereitung und Produktionssteuerung.',
        'Voraussetzung: sicherer Umgang mit mindestens einem der folgenden Programme: SEMA, cadwork, hsbcad, Autodesk Revit oder Archicad.',
        'Kenntnisse in BIM, CNC-Ansteuerung sowie ERP- und Produktionsplanungssystemen von Vorteil.',
        'Selbstständige, strukturierte und lösungsorientierte Arbeitsweise sowie unternehmerisches Denken und Qualitäts-, Kosten- und Terminbewusstsein.'
      ]]
    ],
    notes:[
      ['Unser ideales Bewerberprofil',[
        'Wir suchen keinen reinen CAD-Zeichner, sondern einen erfahrenen Techniker, der den gesamten Wertschöpfungsprozess im Holz- und Modulbau versteht, bereits in der Planung an Produktion und Montage denkt und die serielle Fertigung aktiv mitgestaltet.'
      ]]
    ],
    subject:'Bewerbung%20Senior%20Holzbautechniker%20(m%2Fw%2Fd)'
  },
  {
    badge:'HOLZFERTIGHAUSBAU &amp; HOLZMODULBAU',
    title:'Produktionsleiter (m/w/d)',
    meta:['Dienstort: Furkern 15, 5141 Moosdorf, Oberösterreich','Beschäftigung: Vollzeit','Bruttojahresgehalt: ab € 67.200,-'],
    intro:'',
    sections:[
      ['Ihre Aufgaben',[
        'Eigenverantwortliche Leitung und Organisation der Produktion im Holzfertighaus- und Holzmodulbau',
        'Führung, Koordination und Weiterentwicklung der Produktionsmitarbeiter',
        'Technische Arbeitsvorbereitung, Produktionsplanung und CAD-Bearbeitung',
        'Koordination zwischen technischem Büro, Produktion und Montage',
        'Personal-, Kapazitäts- und Terminplanung',
        'Sicherstellung von Qualität, Wirtschaftlichkeit und termingerechter Fertigung',
        'Technische Koordination und Mitwirkung bei der Abwicklung von Generalunternehmerprojekten (GU)',
        'Kontinuierliche Verbesserung der Produktionsprozesse und Arbeitsabläufe',
        'Enge Zusammenarbeit mit der Geschäftsführung'
      ]],
      ['Ihr Profil',[
        'Abgeschlossene technische Ausbildung im Holzbau (HTL, Holzbaumeister, Zimmermeister oder vergleichbare Qualifikation)',
        'Mehrjährige einschlägige Berufserfahrung im Holzfertighausbau, Holzmodulbau oder vergleichbaren Holzbau',
        'Fundierte Kenntnisse in CAD-Programmen, technischer Planung und Arbeitsvorbereitung',
        'Erfahrung in der Produktionsorganisation und Mitarbeiterführung',
        'Unternehmerisches Denken, Verantwortungsbewusstsein und Organisationsstärke',
        'Selbstständige, strukturierte und lösungsorientierte Arbeitsweise',
        'Teamfähigkeit, Durchsetzungsvermögen und Kommunikationsstärke',
        'Idealerweise Erfahrung in der GU-Abwicklung',
        'Wohnsitz in der näheren Umgebung von Moosdorf von Vorteil'
      ]],
      ['Wir bieten',[
        'Verantwortungsvolle Schlüsselposition in einem familiengeführten Unternehmen',
        'Kombination aus technischem Büro und aktiver Produktionsleitung',
        'Kurze Entscheidungswege und direkte Zusammenarbeit mit der Geschäftsführung',
        'Eigenverantwortliches Arbeiten und großen Gestaltungsspielraum',
        'Kollegiales Betriebsklima und langfristige Perspektive',
        'Interessante Projekte im modernen Holzfertighaus- und Holzmodulbau',
        'Sicherer Arbeitsplatz in der Region'
      ]]
    ],
    notes:[
      ['Entlohnung',[
        'Das Bruttojahresgehalt beträgt ab € 67.200,- auf Vollzeitbasis inklusive 13. und 14. Gehalt.',
        'Die tatsächliche Entlohnung richtet sich nach Ausbildung, Qualifikation und einschlägiger Berufserfahrung. Eine entsprechende Überzahlung ist ausdrücklich vorgesehen.',
        'Die kollektivvertragliche Einstufung erfolgt nach dem jeweils anwendbaren Kollektivvertrag.'
      ]],
      ['Interesse geweckt?',[
        'Sie möchten Verantwortung übernehmen und die Zukunft des modernen Holzbaus aktiv mitgestalten? Dann freuen wir uns auf Ihre Bewerbung!',
        'Arbeitsort: Furkern 15, 5141 Moosdorf · Wir freuen uns über Bewerbungen aller Geschlechter (m/w/d).'
      ]]
    ],
    subject:'Bewerbung%20Produktionsleiter%20(m%2Fw%2Fd)'
  }
];
const jobCard=(j,i)=>`<details class="job-card"${i===0?' open':''}>
  <summary>
    <div class="job-sum-main">
      <span class="job-badge">${j.badge}</span>
      <h3>${j.title}</h3>
      <div class="job-meta">${j.meta.map(m=>`<span>${m}</span>`).join('')}</div>
    </div>
    <span class="job-toggle" aria-hidden="true"><b class="t-open">Details öffnen +</b><b class="t-close">Schließen –</b></span>
  </summary>
  <div class="job-body">
    ${j.intro?`<p class="job-intro">${j.intro}</p>`:''}
    <div class="job-cols"${j.intro?'':' style="margin-top:24px"'}>${j.sections.map(([h,items])=>`<div class="job-sec"><h4>${h}</h4><ul>${items.map(it=>`<li>${it}</li>`).join('')}</ul></div>`).join('')}</div>
    ${j.notes.map(([t,ps])=>`<div class="job-note"><b>${t}</b>${ps.map(p=>`<p>${p}</p>`).join('')}</div>`).join('')}
    <div class="job-actions">
      <a class="btn solid" href="mailto:jobs@esterbauer-haus.com?subject=${j.subject}">Jetzt auf diese Stelle bewerben ${arr}</a>
      <a class="btn" href="tel:+43774820199">Direkt anrufen · +43 7748 20 199</a>
    </div>
  </div>
</details>`;

P.jobs=()=>`${phero('w_elektro','<span>Jobs &amp; Karriere · Moosdorf</span>','Mit Holz bauen.<br>Im Team <em>zuhause.</em>','25 Kolleginnen und Kollegen, eigene Fertigungshalle in Furkern und spannende Projekte im modernen Holzfertighaus- und Holzmodulbau in Salzburg, Oberösterreich und Bayern.')}
<section class="section light"><div class="wrap">
  <div class="grid2" style="align-items:end;margin-bottom:clamp(28px,3.6vw,44px)">
    <div class="reveal"><span class="eyebrow">Offene Stellen · Furkern 15, 5141 Moosdorf</span><h2 class="h-l">Aktuelle <em>Schlüsselpositionen.</em></h2></div>
    <p class="lead mute reveal">Kurze Entscheidungswege, direkter Draht zur Geschäftsführung und echte Verantwortung in einem familiengeführten Holzbaubetrieb. Klicken Sie auf eine Stelle für das vollständige Profil.</p>
  </div>
  <div class="job-cards">${JOBS.map(jobCard).join('')}</div>
</div></section>
<section class="section"><div class="wrap grid2" style="align-items:center">
  <div class="reveal">
    <span class="eyebrow">Direkt &amp; unkompliziert bewerben</span>
    <h2 class="h-m" style="margin-bottom:18px">Kein langes Bewerbungsportal – <em>sprechen wir direkt.</em></h2>
    <div class="prose"><p>Schicken Sie Ihren kurzen Lebenslauf einfach per E-Mail an Frau Veronika Esterbauer unter <a href="mailto:jobs@esterbauer-haus.com" style="color:var(--green-soft);text-decoration:underline;text-underline-offset:3px">jobs@esterbauer-haus.com</a> oder rufen Sie uns direkt an unter <a href="tel:+43774820199" style="color:var(--green-soft);text-decoration:underline;text-underline-offset:3px">+43 7748 20 199</a>.</p><p>Auch Initiativbewerbungen von erfahrenen Zimmerern, Tischlern, Monteuren und Holzbautechnikern sind jederzeit herzlich willkommen.</p></div>
    <div class="btns" style="margin-top:22px"><a class="btn solid" href="mailto:jobs@esterbauer-haus.com?subject=Bewerbung%20Esterbauer%20Holzbau">Bewerbung per E-Mail senden ${arr}</a><a class="btn" href="/ueber-uns">Unternehmen kennenlernen</a></div>
  </div>
  <div class="reveal"><div class="jobquote"><b>Was ich bei Esterbauer gut finde?</b><p>Ein Team, das an allen Seiten mit anpackt. Ein Ziel, das wir gemeinsam verfolgen: glückliche Kunden, die sich zuhause daheim fühlen.</p><small>Robert Sametinger · Zimmerer mit Leib und Seele</small></div>
  <div class="img ratio-43" style="margin-top:24px"><img src="${im('truss')}" alt="Holz-Dachstuhl von Esterbauer Holzbau"></div></div>
</div></section>`;

P.kontakt=()=>`<section class="section light cta-sec" style="padding-top:150px"><div class="wrap grid2" style="align-items:start">
  <div class="reveal"><span class="eyebrow">Kontakt &amp; Erstberatung</span><h1 class="h-xl">Sprechen wir über<br><em>Ihr Projekt.</em></h1>
  <p class="lead mute" style="margin-top:18px">Ob erstes Kennenlernen, Grundstückscheck, Architekten-Entwurf oder Gewerbebau – wir nehmen uns Zeit für ein ehrliches Gespräch bei uns in Furkern oder telefonisch.</p>
  <div class="addr"><b>Esterbauer Holzbau GmbH</b><span>Furkern 15 · A-5141 Moosdorf · Österreich</span><a href="tel:+43774820199">T +43 7748 20 199</a><span>F +43 7748 20 199 - 15</span><a href="mailto:office@esterbauer-haus.com">office@esterbauer-haus.com</a></div>
  
  <div class="addr"><b>Direkte Ansprechpartner</b><a href="mailto:vertrieb@esterbauer-haus.com">Vertrieb &amp; Beratung · vertrieb@esterbauer-haus.com</a><a href="mailto:bauleitung@esterbauer-haus.com">Bauleitung &amp; Technik · bauleitung@esterbauer-haus.com</a><a href="mailto:verwaltung@esterbauer-haus.com">Verwaltung · verwaltung@esterbauer-haus.com</a></div></div>
  <div>${checkForm()}</div></div></section>
<section class="split"><div class="img"><img src="${im('furkern')}" alt="Esterbauer Holzbau Standort Furkern 15 in Moosdorf"></div><div class="txt"><span class="eyebrow">Standort &amp; Anfahrt</span><h2 class="h-m">Furkern 15, 5141 Moosdorf.</h2><p class="lead mute">Mitten im Dreiländereck Salzburg, Oberösterreich und Bayern – rund 20 Minuten ab Braunau und ca. 35 Minuten nördlich von Salzburg über die B156. Parkplätze liegen direkt vor Büro und Fertigungshalle.</p><a class="btn" href="https://maps.google.com/?q=Furkern+15,+5141+Moosdorf" target="_blank" rel="noopener">Route in Google Maps öffnen ${arr}</a></div></section>`;

P.impressum=()=>`<section class="section light" style="padding-top:150px"><div class="wrap narrow"><span class="eyebrow">Impressum</span><h1 class="h-l">Esterbauer Holzbau GmbH</h1><div class="prose" style="margin-top:28px"><p>Furkern 15 · A-5141 Moosdorf · Österreich<br>Tel.: +43 7748 20199 · Fax: +43 7748 20199 - 15<br>E-Mail: office@esterbauer-haus.com</p><p>Geschäftsführer: Karl-Heinz Esterbauer<br>UID-Nr.: ATU66022733<br>Firmenbuchnummer: FN 352580a · Firmenbuchgericht: Landesgericht Ried im Innkreis<br>Sitz: Furkern 15, A-5141 Moosdorf</p><p>Informationspflicht lt. ECG. Bildnachweise: Esterbauer Holzbau GmbH, Familie Esterbauer, Adobe Stock.</p></div></div></section>`;
P.datenschutz=()=>`<section class="section light" style="padding-top:150px"><div class="wrap narrow"><span class="eyebrow">Datenschutz</span><h1 class="h-l">Datenschutzerklärung</h1><div class="prose legal" style="margin-top:28px">
<p>Der Schutz Ihrer persönlichen Daten ist uns ein besonderes Anliegen. Wir verarbeiten Ihre Daten ausschließlich auf Grundlage der gesetzlichen Bestimmungen (DSGVO, DSG, TKG 2021). Hier informieren wir Sie über die wichtigsten Aspekte der Datenverarbeitung auf dieser Website.</p>
<h2>Verantwortlicher</h2><p>Esterbauer Holzbau GmbH, Furkern 15, 5141 Moosdorf, Österreich<br>Tel.: +43 7748 20199 · E-Mail: <a href="mailto:office@esterbauer-haus.com">office@esterbauer-haus.com</a></p>
<h2>Hosting</h2><p>Diese Website wird bei Netlify, Inc. (San Francisco, USA) gehostet. Beim Aufruf der Seiten verarbeitet Netlify technisch notwendige Daten wie IP-Adresse, Datum und Uhrzeit, aufgerufene Adresse und Browserinformationen, um die Website auszuliefern und vor Missbrauch zu schützen. Rechtsgrundlage ist unser berechtigtes Interesse an einem sicheren und stabilen Betrieb (Art. 6 Abs. 1 lit. f DSGVO). Netlify ist unter dem EU-US Data Privacy Framework zertifiziert; zusätzlich bestehen Standardvertragsklauseln.</p>
<h2>Anfragen über das Formular und per E-Mail</h2><p>Wenn Sie uns über den Hausbau-Check oder per E-Mail kontaktieren, verarbeiten wir Ihre Angaben (etwa Name, E-Mail-Adresse, Telefonnummer, Angaben zu Ihrem Bauvorhaben und auf Wunsch Ihre Konfiguration aus dem 3D-Konfigurator), um Ihre Anfrage zu beantworten (Art. 6 Abs. 1 lit. b DSGVO). Formulardaten werden über den Formulardienst von Netlify übermittelt und an uns weitergeleitet. Wir speichern Anfragen, solange es für die Bearbeitung und mögliche Anschlussfragen nötig ist, und löschen sie spätestens sechs Monate nach Abschluss, sofern kein Vertrag zustande kommt und keine gesetzlichen Aufbewahrungspflichten bestehen.</p>
<h2>Cookies, Speicher im Browser und Schriften</h2><p>Diese Website setzt keine Cookies zu Werbe- oder Analysezwecken und verwendet kein Tracking. Ihre Auswahl im 3D-Konfigurator wird nur lokal in Ihrem Browser gespeichert, damit sie beim nächsten Besuch erhalten bleibt; sie wird erst übermittelt, wenn Sie eine Anfrage absenden. Sie können diesen Speicher jederzeit in Ihrem Browser löschen. Schriften und Programmbibliotheken liegen auf unserem eigenen Server; beim Besuch werden keine Daten an Google oder andere Schriftanbieter übertragen.</p>
<h2>Links zu anderen Diensten</h2><p>Links zu Instagram, Facebook oder Google Maps öffnen den jeweiligen Dienst erst, wenn Sie sie anklicken. Ab dann gelten die Datenschutzbestimmungen des jeweiligen Anbieters.</p>
<h2>Ihre Rechte</h2><p>Ihnen stehen grundsätzlich die Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit, Widerruf und Widerspruch zu. Wenden Sie sich dazu an <a href="mailto:office@esterbauer-haus.com">office@esterbauer-haus.com</a>. Wenn Sie glauben, dass die Verarbeitung Ihrer Daten gegen das Datenschutzrecht verstößt, können Sie sich bei der Österreichischen Datenschutzbehörde (dsb.gv.at) beschweren.</p>
<p class="mute" style="font-size:14px">Stand: November 2026</p>
<p class="todo">Vor dem Livegang auf esterbauer-haus.com rechtlich prüfen lassen, insbesondere Hosting-Angaben und Speicherdauer.</p>
</div></div></section>`;
P.notfound=()=>`<section class="section light" data-nf style="padding-top:150px;min-height:70vh"><div class="wrap"><span class="eyebrow">404</span><h1 class="h-l">Diese Seite gibt es nicht.</h1><p class="lead mute">Aber viele andere: <a href="/haeuser" style="color:var(--green-deep)">Unsere Häuser</a>, <a href="/referenzen" style="color:var(--green-deep)">Referenzen</a> oder der <a href="/konfigurator" style="color:var(--green-deep)">Konfigurator</a>.</p></div></section>`;

/* ---------- GAUSSIAN SPLAT VIEWER (nach antimatter15/splat, MIT) ---------- */
function initSplat(container, opts){
const cw=()=>container.clientWidth||640, ch=()=>container.clientHeight||360;
let alive=true;const api={destroy(){alive=false}};
let cameras = [{
        id: 0,
        img_name: "00001",
        width: 1959,
        height: 1090,
        position: [
            -3.0089893469241797, -0.11086489695181866, -3.7527640949141428,
        ],
        rotation: [
            [0.876134201218856, 0.06925962026449776, 0.47706599800804744],
            [-0.04747421839895102, 0.9972110940209488, -0.057586739349882114],
            [-0.4797239414934443, 0.027805376500959853, 0.8769787916452908],
        ],
        fy: 1164.6601287484507,
        fx: 1159.5880733038064,
    }];

let camera = cameras[0];

function getProjectionMatrix(fx, fy, width, height) {
    const znear = 0.2;
    const zfar = 200;
    return [
        [(2 * fx) / width, 0, 0, 0],
        [0, -(2 * fy) / height, 0, 0],
        [0, 0, zfar / (zfar - znear), 1],
        [0, 0, -(zfar * znear) / (zfar - znear), 0],
    ].flat();
}

function getViewMatrix(camera) {
    const R = camera.rotation.flat();
    const t = camera.position;
    const camToWorld = [
        [R[0], R[1], R[2], 0],
        [R[3], R[4], R[5], 0],
        [R[6], R[7], R[8], 0],
        [
            -t[0] * R[0] - t[1] * R[3] - t[2] * R[6],
            -t[0] * R[1] - t[1] * R[4] - t[2] * R[7],
            -t[0] * R[2] - t[1] * R[5] - t[2] * R[8],
            1,
        ],
    ].flat();
    return camToWorld;
}
// function translate4(a, x, y, z) {
//     return [
//         ...a.slice(0, 12),
//         a[0] * x + a[4] * y + a[8] * z + a[12],
//         a[1] * x + a[5] * y + a[9] * z + a[13],
//         a[2] * x + a[6] * y + a[10] * z + a[14],
//         a[3] * x + a[7] * y + a[11] * z + a[15],
//     ];
// }

function multiply4(a, b) {
    return [
        b[0] * a[0] + b[1] * a[4] + b[2] * a[8] + b[3] * a[12],
        b[0] * a[1] + b[1] * a[5] + b[2] * a[9] + b[3] * a[13],
        b[0] * a[2] + b[1] * a[6] + b[2] * a[10] + b[3] * a[14],
        b[0] * a[3] + b[1] * a[7] + b[2] * a[11] + b[3] * a[15],
        b[4] * a[0] + b[5] * a[4] + b[6] * a[8] + b[7] * a[12],
        b[4] * a[1] + b[5] * a[5] + b[6] * a[9] + b[7] * a[13],
        b[4] * a[2] + b[5] * a[6] + b[6] * a[10] + b[7] * a[14],
        b[4] * a[3] + b[5] * a[7] + b[6] * a[11] + b[7] * a[15],
        b[8] * a[0] + b[9] * a[4] + b[10] * a[8] + b[11] * a[12],
        b[8] * a[1] + b[9] * a[5] + b[10] * a[9] + b[11] * a[13],
        b[8] * a[2] + b[9] * a[6] + b[10] * a[10] + b[11] * a[14],
        b[8] * a[3] + b[9] * a[7] + b[10] * a[11] + b[11] * a[15],
        b[12] * a[0] + b[13] * a[4] + b[14] * a[8] + b[15] * a[12],
        b[12] * a[1] + b[13] * a[5] + b[14] * a[9] + b[15] * a[13],
        b[12] * a[2] + b[13] * a[6] + b[14] * a[10] + b[15] * a[14],
        b[12] * a[3] + b[13] * a[7] + b[14] * a[11] + b[15] * a[15],
    ];
}

function invert4(a) {
    let b00 = a[0] * a[5] - a[1] * a[4];
    let b01 = a[0] * a[6] - a[2] * a[4];
    let b02 = a[0] * a[7] - a[3] * a[4];
    let b03 = a[1] * a[6] - a[2] * a[5];
    let b04 = a[1] * a[7] - a[3] * a[5];
    let b05 = a[2] * a[7] - a[3] * a[6];
    let b06 = a[8] * a[13] - a[9] * a[12];
    let b07 = a[8] * a[14] - a[10] * a[12];
    let b08 = a[8] * a[15] - a[11] * a[12];
    let b09 = a[9] * a[14] - a[10] * a[13];
    let b10 = a[9] * a[15] - a[11] * a[13];
    let b11 = a[10] * a[15] - a[11] * a[14];
    let det =
        b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
    if (!det) return null;
    return [
        (a[5] * b11 - a[6] * b10 + a[7] * b09) / det,
        (a[2] * b10 - a[1] * b11 - a[3] * b09) / det,
        (a[13] * b05 - a[14] * b04 + a[15] * b03) / det,
        (a[10] * b04 - a[9] * b05 - a[11] * b03) / det,
        (a[6] * b08 - a[4] * b11 - a[7] * b07) / det,
        (a[0] * b11 - a[2] * b08 + a[3] * b07) / det,
        (a[14] * b02 - a[12] * b05 - a[15] * b01) / det,
        (a[8] * b05 - a[10] * b02 + a[11] * b01) / det,
        (a[4] * b10 - a[5] * b08 + a[7] * b06) / det,
        (a[1] * b08 - a[0] * b10 - a[3] * b06) / det,
        (a[12] * b04 - a[13] * b02 + a[15] * b00) / det,
        (a[9] * b02 - a[8] * b04 - a[11] * b00) / det,
        (a[5] * b07 - a[4] * b09 - a[6] * b06) / det,
        (a[0] * b09 - a[1] * b07 + a[2] * b06) / det,
        (a[13] * b01 - a[12] * b03 - a[14] * b00) / det,
        (a[8] * b03 - a[9] * b01 + a[10] * b00) / det,
    ];
}

function rotate4(a, rad, x, y, z) {
    let len = Math.hypot(x, y, z);
    x /= len;
    y /= len;
    z /= len;
    let s = Math.sin(rad);
    let c = Math.cos(rad);
    let t = 1 - c;
    let b00 = x * x * t + c;
    let b01 = y * x * t + z * s;
    let b02 = z * x * t - y * s;
    let b10 = x * y * t - z * s;
    let b11 = y * y * t + c;
    let b12 = z * y * t + x * s;
    let b20 = x * z * t + y * s;
    let b21 = y * z * t - x * s;
    let b22 = z * z * t + c;
    return [
        a[0] * b00 + a[4] * b01 + a[8] * b02,
        a[1] * b00 + a[5] * b01 + a[9] * b02,
        a[2] * b00 + a[6] * b01 + a[10] * b02,
        a[3] * b00 + a[7] * b01 + a[11] * b02,
        a[0] * b10 + a[4] * b11 + a[8] * b12,
        a[1] * b10 + a[5] * b11 + a[9] * b12,
        a[2] * b10 + a[6] * b11 + a[10] * b12,
        a[3] * b10 + a[7] * b11 + a[11] * b12,
        a[0] * b20 + a[4] * b21 + a[8] * b22,
        a[1] * b20 + a[5] * b21 + a[9] * b22,
        a[2] * b20 + a[6] * b21 + a[10] * b22,
        a[3] * b20 + a[7] * b21 + a[11] * b22,
        ...a.slice(12, 16),
    ];
}

function translate4(a, x, y, z) {
    return [
        ...a.slice(0, 12),
        a[0] * x + a[4] * y + a[8] * z + a[12],
        a[1] * x + a[5] * y + a[9] * z + a[13],
        a[2] * x + a[6] * y + a[10] * z + a[14],
        a[3] * x + a[7] * y + a[11] * z + a[15],
    ];
}

function createWorker(self) {
    let buffer;
    let vertexCount = 0;
    let viewProj;
    // 6*4 + 4 + 4 = 8*4
    // XYZ - Position (Float32)
    // XYZ - Scale (Float32)
    // RGBA - colors (uint8)
    // IJKL - quaternion/rot (uint8)
    const rowLength = 3 * 4 + 3 * 4 + 4 + 4;
    let lastProj = [];
    let depthIndex = new Uint32Array();
    let lastVertexCount = 0;

    var _floatView = new Float32Array(1);
    var _int32View = new Int32Array(_floatView.buffer);

    function floatToHalf(float) {
        _floatView[0] = float;
        var f = _int32View[0];

        var sign = (f >> 31) & 0x0001;
        var exp = (f >> 23) & 0x00ff;
        var frac = f & 0x007fffff;

        var newExp;
        if (exp == 0) {
            newExp = 0;
        } else if (exp < 113) {
            newExp = 0;
            frac |= 0x00800000;
            frac = frac >> (113 - exp);
            if (frac & 0x01000000) {
                newExp = 1;
                frac = 0;
            }
        } else if (exp < 142) {
            newExp = exp - 112;
        } else {
            newExp = 31;
            frac = 0;
        }

        return (sign << 15) | (newExp << 10) | (frac >> 13);
    }

    function packHalf2x16(x, y) {
        return (floatToHalf(x) | (floatToHalf(y) << 16)) >>> 0;
    }

    function generateTexture() {
        if (!buffer) return;
        const f_buffer = new Float32Array(buffer);
        const u_buffer = new Uint8Array(buffer);

        var texwidth = 1024 * 2; // Set to your desired width
        var texheight = Math.ceil((2 * vertexCount) / texwidth); // Set to your desired height
        var texdata = new Uint32Array(texwidth * texheight * 4); // 4 components per pixel (RGBA)
        var texdata_c = new Uint8Array(texdata.buffer);
        var texdata_f = new Float32Array(texdata.buffer);

        // Here we convert from a .splat file buffer into a texture
        // With a little bit more foresight perhaps this texture file
        // should have been the native format as it'd be very easy to
        // load it into webgl.
        for (let i = 0; i < vertexCount; i++) {
            // x, y, z
            texdata_f[8 * i + 0] = f_buffer[8 * i + 0];
            texdata_f[8 * i + 1] = f_buffer[8 * i + 1];
            texdata_f[8 * i + 2] = f_buffer[8 * i + 2];

            // r, g, b, a
            texdata_c[4 * (8 * i + 7) + 0] = u_buffer[32 * i + 24 + 0];
            texdata_c[4 * (8 * i + 7) + 1] = u_buffer[32 * i + 24 + 1];
            texdata_c[4 * (8 * i + 7) + 2] = u_buffer[32 * i + 24 + 2];
            texdata_c[4 * (8 * i + 7) + 3] = u_buffer[32 * i + 24 + 3];

            // quaternions
            let scale = [
                f_buffer[8 * i + 3 + 0],
                f_buffer[8 * i + 3 + 1],
                f_buffer[8 * i + 3 + 2],
            ];
            let rot = [
                (u_buffer[32 * i + 28 + 0] - 128) / 128,
                (u_buffer[32 * i + 28 + 1] - 128) / 128,
                (u_buffer[32 * i + 28 + 2] - 128) / 128,
                (u_buffer[32 * i + 28 + 3] - 128) / 128,
            ];

            // Compute the matrix product of S and R (M = S * R)
            const M = [
                1.0 - 2.0 * (rot[2] * rot[2] + rot[3] * rot[3]),
                2.0 * (rot[1] * rot[2] + rot[0] * rot[3]),
                2.0 * (rot[1] * rot[3] - rot[0] * rot[2]),

                2.0 * (rot[1] * rot[2] - rot[0] * rot[3]),
                1.0 - 2.0 * (rot[1] * rot[1] + rot[3] * rot[3]),
                2.0 * (rot[2] * rot[3] + rot[0] * rot[1]),

                2.0 * (rot[1] * rot[3] + rot[0] * rot[2]),
                2.0 * (rot[2] * rot[3] - rot[0] * rot[1]),
                1.0 - 2.0 * (rot[1] * rot[1] + rot[2] * rot[2]),
            ].map((k, i) => k * scale[Math.floor(i / 3)]);

            const sigma = [
                M[0] * M[0] + M[3] * M[3] + M[6] * M[6],
                M[0] * M[1] + M[3] * M[4] + M[6] * M[7],
                M[0] * M[2] + M[3] * M[5] + M[6] * M[8],
                M[1] * M[1] + M[4] * M[4] + M[7] * M[7],
                M[1] * M[2] + M[4] * M[5] + M[7] * M[8],
                M[2] * M[2] + M[5] * M[5] + M[8] * M[8],
            ];

            texdata[8 * i + 4] = packHalf2x16(4 * sigma[0], 4 * sigma[1]);
            texdata[8 * i + 5] = packHalf2x16(4 * sigma[2], 4 * sigma[3]);
            texdata[8 * i + 6] = packHalf2x16(4 * sigma[4], 4 * sigma[5]);
        }

        self.postMessage({ texdata, texwidth, texheight }, [texdata.buffer]);
    }

    function runSort(viewProj) {
        if (!buffer) return;
        const f_buffer = new Float32Array(buffer);
        if (lastVertexCount == vertexCount) {
            let dot =
                lastProj[2] * viewProj[2] +
                lastProj[6] * viewProj[6] +
                lastProj[10] * viewProj[10];
            if (Math.abs(dot - 1) < 0.01) {
                return;
            }
        } else {
            generateTexture();
            lastVertexCount = vertexCount;
        }

        console.time("sort");
        let maxDepth = -Infinity;
        let minDepth = Infinity;
        let sizeList = new Int32Array(vertexCount);
        for (let i = 0; i < vertexCount; i++) {
            let depth =
                ((viewProj[2] * f_buffer[8 * i + 0] +
                    viewProj[6] * f_buffer[8 * i + 1] +
                    viewProj[10] * f_buffer[8 * i + 2]) *
                    4096) |
                0;
            sizeList[i] = depth;
            if (depth > maxDepth) maxDepth = depth;
            if (depth < minDepth) minDepth = depth;
        }

        // This is a 16 bit single-pass counting sort
        let depthInv = (256 * 256 - 1) / (maxDepth - minDepth);
        let counts0 = new Uint32Array(256 * 256);
        for (let i = 0; i < vertexCount; i++) {
            sizeList[i] = ((sizeList[i] - minDepth) * depthInv) | 0;
            counts0[sizeList[i]]++;
        }
        let starts0 = new Uint32Array(256 * 256);
        for (let i = 1; i < 256 * 256; i++)
            starts0[i] = starts0[i - 1] + counts0[i - 1];
        depthIndex = new Uint32Array(vertexCount);
        for (let i = 0; i < vertexCount; i++)
            depthIndex[starts0[sizeList[i]]++] = i;

        console.timeEnd("sort");

        lastProj = viewProj;
        self.postMessage({ depthIndex, viewProj, vertexCount }, [
            depthIndex.buffer,
        ]);
    }

    function processPlyBuffer(inputBuffer) {
        const ubuf = new Uint8Array(inputBuffer);
        // 10KB ought to be enough for a header...
        const header = new TextDecoder().decode(ubuf.slice(0, 1024 * 10));
        const header_end = "end_header\n";
        const header_end_index = header.indexOf(header_end);
        if (header_end_index < 0)
            throw new Error("Unable to read .ply file header");
        const vertexCount = parseInt(/element vertex (\d+)\n/.exec(header)[1]);
        // vertexCount parsed
        let row_offset = 0,
            offsets = {},
            types = {};
        const TYPE_MAP = {
            double: "getFloat64",
            int: "getInt32",
            uint: "getUint32",
            float: "getFloat32",
            short: "getInt16",
            ushort: "getUint16",
            uchar: "getUint8",
        };
        for (let prop of header
            .slice(0, header_end_index)
            .split("\n")
            .filter((k) => k.startsWith("property "))) {
            const [p, type, name] = prop.split(" ");
            const arrayType = TYPE_MAP[type] || "getInt8";
            types[name] = arrayType;
            offsets[name] = row_offset;
            row_offset += parseInt(arrayType.replace(/[^\d]/g, "")) / 8;
        }
        // row layout calculated

        let dataView = new DataView(
            inputBuffer,
            header_end_index + header_end.length,
        );
        let row = 0;
        const attrs = new Proxy(
            {},
            {
                get(target, prop) {
                    if (!types[prop]) throw new Error(prop + " not found");
                    return dataView[types[prop]](
                        row * row_offset + offsets[prop],
                        true,
                    );
                },
            },
        );

        console.time("calculate importance");
        let sizeList = new Float32Array(vertexCount);
        let sizeIndex = new Uint32Array(vertexCount);
        for (row = 0; row < vertexCount; row++) {
            sizeIndex[row] = row;
            if (!types["scale_0"]) continue;
            const size =
                Math.exp(attrs.scale_0) *
                Math.exp(attrs.scale_1) *
                Math.exp(attrs.scale_2);
            const opacity = 1 / (1 + Math.exp(-attrs.opacity));
            sizeList[row] = size * opacity;
        }
        console.timeEnd("calculate importance");

        console.time("sort");
        sizeIndex.sort((b, a) => sizeList[a] - sizeList[b]);
        console.timeEnd("sort");

        // 6*4 + 4 + 4 = 8*4
        // XYZ - Position (Float32)
        // XYZ - Scale (Float32)
        // RGBA - colors (uint8)
        // IJKL - quaternion/rot (uint8)
        const rowLength = 3 * 4 + 3 * 4 + 4 + 4;
        const buffer = new ArrayBuffer(rowLength * vertexCount);

        console.time("build buffer");
        for (let j = 0; j < vertexCount; j++) {
            row = sizeIndex[j];

            const position = new Float32Array(buffer, j * rowLength, 3);
            const scales = new Float32Array(buffer, j * rowLength + 4 * 3, 3);
            const rgba = new Uint8ClampedArray(
                buffer,
                j * rowLength + 4 * 3 + 4 * 3,
                4,
            );
            const rot = new Uint8ClampedArray(
                buffer,
                j * rowLength + 4 * 3 + 4 * 3 + 4,
                4,
            );

            if (types["scale_0"]) {
                const qlen = Math.sqrt(
                    attrs.rot_0 ** 2 +
                        attrs.rot_1 ** 2 +
                        attrs.rot_2 ** 2 +
                        attrs.rot_3 ** 2,
                );

                rot[0] = (attrs.rot_0 / qlen) * 128 + 128;
                rot[1] = (attrs.rot_1 / qlen) * 128 + 128;
                rot[2] = (attrs.rot_2 / qlen) * 128 + 128;
                rot[3] = (attrs.rot_3 / qlen) * 128 + 128;

                scales[0] = Math.exp(attrs.scale_0);
                scales[1] = Math.exp(attrs.scale_1);
                scales[2] = Math.exp(attrs.scale_2);
            } else {
                scales[0] = 0.01;
                scales[1] = 0.01;
                scales[2] = 0.01;

                rot[0] = 255;
                rot[1] = 0;
                rot[2] = 0;
                rot[3] = 0;
            }

            position[0] = attrs.x;
            position[1] = attrs.y;
            position[2] = attrs.z;

            if (types["f_dc_0"]) {
                const SH_C0 = 0.28209479177387814;
                rgba[0] = (0.5 + SH_C0 * attrs.f_dc_0) * 255;
                rgba[1] = (0.5 + SH_C0 * attrs.f_dc_1) * 255;
                rgba[2] = (0.5 + SH_C0 * attrs.f_dc_2) * 255;
            } else {
                rgba[0] = attrs.red;
                rgba[1] = attrs.green;
                rgba[2] = attrs.blue;
            }
            if (types["opacity"]) {
                rgba[3] = (1 / (1 + Math.exp(-attrs.opacity))) * 255;
            } else {
                rgba[3] = 255;
            }
        }
        console.timeEnd("build buffer");
        return buffer;
    }

    const throttledSort = () => {
        if (!sortRunning) {
            sortRunning = true;
            let lastView = viewProj;
            runSort(lastView);
            setTimeout(() => {
                sortRunning = false;
                if (lastView !== viewProj) {
                    throttledSort();
                }
            }, 0);
        }
    };

    let sortRunning;
    self.onmessage = (e) => {
        if (e.data.ply) {
            vertexCount = 0;
            runSort(viewProj);
            buffer = processPlyBuffer(e.data.ply);
            vertexCount = Math.floor(buffer.byteLength / rowLength);
            postMessage({ buffer: buffer, save: !!e.data.save });
        } else if (e.data.buffer) {
            buffer = e.data.buffer;
            vertexCount = e.data.vertexCount;
        } else if (e.data.vertexCount) {
            vertexCount = e.data.vertexCount;
        } else if (e.data.view) {
            viewProj = e.data.view;
            throttledSort();
        }
    };
}

const vertexShaderSource = `
#version 300 es
precision highp float;
precision highp int;

uniform highp usampler2D u_texture;
uniform mat4 projection, view;
uniform vec2 focal;
uniform vec2 viewport;

in vec2 position;
in int index;

out vec4 vColor;
out vec2 vPosition;

void main () {
    uvec4 cen = texelFetch(u_texture, ivec2((uint(index) & 0x3ffu) << 1, uint(index) >> 10), 0);
    vec4 cam = view * vec4(uintBitsToFloat(cen.xyz), 1);
    vec4 pos2d = projection * cam;

    float clip = 1.2 * pos2d.w;
    if (pos2d.z < -clip || pos2d.x < -clip || pos2d.x > clip || pos2d.y < -clip || pos2d.y > clip) {
        gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
        return;
    }

    uvec4 cov = texelFetch(u_texture, ivec2(((uint(index) & 0x3ffu) << 1) | 1u, uint(index) >> 10), 0);
    vec2 u1 = unpackHalf2x16(cov.x), u2 = unpackHalf2x16(cov.y), u3 = unpackHalf2x16(cov.z);
    mat3 Vrk = mat3(u1.x, u1.y, u2.x, u1.y, u2.y, u3.x, u2.x, u3.x, u3.y);

    mat3 J = mat3(
        focal.x / cam.z, 0., -(focal.x * cam.x) / (cam.z * cam.z),
        0., -focal.y / cam.z, (focal.y * cam.y) / (cam.z * cam.z),
        0., 0., 0.
    );

    mat3 T = transpose(mat3(view)) * J;
    mat3 cov2d = transpose(T) * Vrk * T;

    float mid = (cov2d[0][0] + cov2d[1][1]) / 2.0;
    float radius = length(vec2((cov2d[0][0] - cov2d[1][1]) / 2.0, cov2d[0][1]));
    float lambda1 = mid + radius, lambda2 = mid - radius;

    if(lambda2 < 0.0) return;
    vec2 diagonalVector = normalize(vec2(cov2d[0][1], lambda1 - cov2d[0][0]));
    vec2 majorAxis = min(sqrt(2.0 * lambda1), 1024.0) * diagonalVector;
    vec2 minorAxis = min(sqrt(2.0 * lambda2), 1024.0) * vec2(diagonalVector.y, -diagonalVector.x);

    vColor = clamp(pos2d.z/pos2d.w+1.0, 0.0, 1.0) * vec4((cov.w) & 0xffu, (cov.w >> 8) & 0xffu, (cov.w >> 16) & 0xffu, (cov.w >> 24) & 0xffu) / 255.0;
    vPosition = position;

    vec2 vCenter = vec2(pos2d) / pos2d.w;
    gl_Position = vec4(
        vCenter
        + position.x * majorAxis / viewport
        + position.y * minorAxis / viewport, 0.0, 1.0);

}
`.trim();

const fragmentShaderSource = `
#version 300 es
precision highp float;

in vec4 vColor;
in vec2 vPosition;

out vec4 fragColor;

void main () {
    float A = -dot(vPosition, vPosition);
    if (A < -4.0) discard;
    float B = exp(A) * vColor.a;
    fragColor = vec4(B * vColor.rgb, B);
}

`.trim();

let defaultViewMatrix = [
    0.47, 0.04, 0.88, 0, -0.11, 0.99, 0.02, 0, -0.88, -0.11, 0.47, 0, 0.07,
    0.03, 6.55, 1,
];
let viewMatrix = defaultViewMatrix;
async function main() {
    let carousel = !!opts.carousel;
    if(opts.view){viewMatrix=opts.view;defaultViewMatrix=opts.view;}
    const url = opts.url;
    const rowLength = 3 * 4 + 3 * 4 + 4 + 4;
    let reader = null, splatData;
    if (opts.data) { splatData = opts.data; }
    else {
    const req = await fetch(url, {
        mode: "cors", // no-cors, *cors, same-origin
        credentials: "omit", // include, *same-origin, omit
    });
    if (req.status != 200)
        throw new Error(req.status + " Unable to load " + req.url);
    reader = req.body.getReader();
    splatData = new Uint8Array(req.headers.get("content-length"));
    }

    const downsample =
        splatData.length / rowLength > 500000 ? 1 : 1 / devicePixelRatio;
    // splat downsample calculated

    const worker = new Worker(
        URL.createObjectURL(
            new Blob(["(", createWorker.toString(), ")(self)"], {
                type: "application/javascript",
            }),
        ),
    );

    const canvas = container.querySelector("canvas");
    const fps = container.querySelector(".sp-fps")||{innerText:""};
    const camid = {innerText:""};
    const spinner = container.querySelector(".sp-spinner"), progressEl = container.querySelector(".sp-progress");

    let projectionMatrix;

    const gl = canvas.getContext("webgl2", {
        antialias: false,
    });

    const vertexShader = gl.createShader(gl.VERTEX_SHADER);
    gl.shaderSource(vertexShader, vertexShaderSource);
    gl.compileShader(vertexShader);
    if (!gl.getShaderParameter(vertexShader, gl.COMPILE_STATUS))
        console.error(gl.getShaderInfoLog(vertexShader));

    const fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
    gl.shaderSource(fragmentShader, fragmentShaderSource);
    gl.compileShader(fragmentShader);
    if (!gl.getShaderParameter(fragmentShader, gl.COMPILE_STATUS))
        console.error(gl.getShaderInfoLog(fragmentShader));

    const program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    gl.useProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
        console.error(gl.getProgramInfoLog(program));

    gl.disable(gl.DEPTH_TEST); // Disable depth testing

    // Enable blending
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(
        gl.ONE_MINUS_DST_ALPHA,
        gl.ONE,
        gl.ONE_MINUS_DST_ALPHA,
        gl.ONE,
    );
    gl.blendEquationSeparate(gl.FUNC_ADD, gl.FUNC_ADD);

    const u_projection = gl.getUniformLocation(program, "projection");
    const u_viewport = gl.getUniformLocation(program, "viewport");
    const u_focal = gl.getUniformLocation(program, "focal");
    const u_view = gl.getUniformLocation(program, "view");

    // positions
    const triangleVertices = new Float32Array([-2, -2, 2, -2, 2, 2, -2, 2]);
    const vertexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, triangleVertices, gl.STATIC_DRAW);
    const a_position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(a_position);
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    gl.vertexAttribPointer(a_position, 2, gl.FLOAT, false, 0, 0);

    var texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);

    var u_textureLocation = gl.getUniformLocation(program, "u_texture");
    gl.uniform1i(u_textureLocation, 0);

    const indexBuffer = gl.createBuffer();
    const a_index = gl.getAttribLocation(program, "index");
    gl.enableVertexAttribArray(a_index);
    gl.bindBuffer(gl.ARRAY_BUFFER, indexBuffer);
    gl.vertexAttribIPointer(a_index, 1, gl.INT, false, 0, 0);
    gl.vertexAttribDivisor(a_index, 1);

    const resize = () => {
        gl.uniform2fv(u_focal, new Float32Array([camera.fx, camera.fy]));

        projectionMatrix = getProjectionMatrix(
            camera.fx,
            camera.fy,
            cw(),
            ch(),
        );

        gl.uniform2fv(u_viewport, new Float32Array([cw(), ch()]));

        gl.canvas.width = Math.round(cw() / downsample);
        gl.canvas.height = Math.round(ch() / downsample);
        gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);

        gl.uniformMatrix4fv(u_projection, false, projectionMatrix);
    };

    const ro=new ResizeObserver(resize);ro.observe(container);
    resize();

    worker.onmessage = (e) => {
        if (e.data.buffer) {
            splatData = new Uint8Array(e.data.buffer);
            if (e.data.save) {
            /* Speichern ist im Viewer nicht möglich */
            }
        } else if (e.data.texdata) {
            const { texdata, texwidth, texheight } = e.data;
            // console.log(texdata)
            gl.bindTexture(gl.TEXTURE_2D, texture);
            gl.texParameteri(
                gl.TEXTURE_2D,
                gl.TEXTURE_WRAP_S,
                gl.CLAMP_TO_EDGE,
            );
            gl.texParameteri(
                gl.TEXTURE_2D,
                gl.TEXTURE_WRAP_T,
                gl.CLAMP_TO_EDGE,
            );
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);

            gl.texImage2D(
                gl.TEXTURE_2D,
                0,
                gl.RGBA32UI,
                texwidth,
                texheight,
                0,
                gl.RGBA_INTEGER,
                gl.UNSIGNED_INT,
                texdata,
            );
            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, texture);
        } else if (e.data.depthIndex) {
            const { depthIndex, viewProj } = e.data;
            gl.bindBuffer(gl.ARRAY_BUFFER, indexBuffer);
            gl.bufferData(gl.ARRAY_BUFFER, depthIndex, gl.DYNAMIC_DRAW);
            vertexCount = e.data.vertexCount;
        }
    };

    let activeKeys = [];
    let currentCameraIndex = 0;

    container.addEventListener("keydown", (e) => {
        // if (document.activeElement != document.body) return;
        carousel = false;
        if (!activeKeys.includes(e.code)) activeKeys.push(e.code);
        if (/\d/.test(e.key)) {
            currentCameraIndex = parseInt(e.key);
            camera = cameras[currentCameraIndex];
            viewMatrix = getViewMatrix(camera);
        }
        if (["-", "_"].includes(e.key)) {
            currentCameraIndex =
                (currentCameraIndex + cameras.length - 1) % cameras.length;
            viewMatrix = getViewMatrix(cameras[currentCameraIndex]);
        }
        if (["+", "="].includes(e.key)) {
            currentCameraIndex = (currentCameraIndex + 1) % cameras.length;
            viewMatrix = getViewMatrix(cameras[currentCameraIndex]);
        }
        camid.innerText = "cam  " + currentCameraIndex;
        if (e.code === "KeyP") {
            carousel = true;
            camid.innerText = "";
        }
    });
    container.addEventListener("keyup", (e) => {
        activeKeys = activeKeys.filter((k) => k !== e.code);
    });
    container.addEventListener("blur", () => {
        activeKeys = [];
    });

    canvas.addEventListener(
        "wheel",
        (e) => {
            carousel = false;
            e.preventDefault();
            const lineHeight = 10;
            const scale =
                e.deltaMode == 1
                    ? lineHeight
                    : e.deltaMode == 2
                      ? ch()
                      : 1;
            let inv = invert4(viewMatrix);
            if (e.shiftKey) {
                inv = translate4(
                    inv,
                    (e.deltaX * scale) / cw(),
                    (e.deltaY * scale) / ch(),
                    0,
                );
            } else if (e.ctrlKey || e.metaKey) {
                // inv = rotate4(inv,  (e.deltaX * scale) / cw(),  0, 0, 1);
                // inv = translate4(inv,  0, (e.deltaY * scale) / ch(), 0);
                // let preY = inv[13];
                inv = translate4(
                    inv,
                    0,
                    0,
                    (-10 * (e.deltaY * scale)) / ch(),
                );
                // inv[13] = preY;
            } else {
                let d = 4;
                inv = translate4(inv, 0, 0, d);
                inv = rotate4(inv, -(e.deltaX * scale) / cw(), 0, 1, 0);
                inv = rotate4(inv, (e.deltaY * scale) / ch(), 1, 0, 0);
                inv = translate4(inv, 0, 0, -d);
            }

            viewMatrix = invert4(inv);
        },
        { passive: false },
    );

    let startX, startY, down;
    canvas.addEventListener("mousedown", (e) => {
        carousel = false;
        e.preventDefault();
        startX = e.clientX;
        startY = e.clientY;
        down = e.ctrlKey || e.metaKey ? 2 : 1;
    });
    canvas.addEventListener("contextmenu", (e) => {
        carousel = false;
        e.preventDefault();
        startX = e.clientX;
        startY = e.clientY;
        down = 2;
    });

    canvas.addEventListener("mousemove", (e) => {
        e.preventDefault();
        if (down == 1) {
            let inv = invert4(viewMatrix);
            let dx = (5 * (e.clientX - startX)) / cw();
            let dy = (5 * (e.clientY - startY)) / ch();
            let d = 4;

            inv = translate4(inv, 0, 0, d);
            inv = rotate4(inv, dx, 0, 1, 0);
            inv = rotate4(inv, -dy, 1, 0, 0);
            inv = translate4(inv, 0, 0, -d);
            // let postAngle = Math.atan2(inv[0], inv[10])
            // inv = rotate4(inv, postAngle - preAngle, 0, 0, 1)
            // console.log(postAngle)
            viewMatrix = invert4(inv);

            startX = e.clientX;
            startY = e.clientY;
        } else if (down == 2) {
            let inv = invert4(viewMatrix);
            // inv = rotateY(inv, );
            // let preY = inv[13];
            inv = translate4(
                inv,
                (-10 * (e.clientX - startX)) / cw(),
                0,
                (10 * (e.clientY - startY)) / ch(),
            );
            // inv[13] = preY;
            viewMatrix = invert4(inv);

            startX = e.clientX;
            startY = e.clientY;
        }
    });
    canvas.addEventListener("mouseup", (e) => {
        e.preventDefault();
        down = false;
        startX = 0;
        startY = 0;
    });

    let altX = 0,
        altY = 0;
    canvas.addEventListener(
        "touchstart",
        (e) => {
            e.preventDefault();
            if (e.touches.length === 1) {
                carousel = false;
                startX = e.touches[0].clientX;
                startY = e.touches[0].clientY;
                down = 1;
            } else if (e.touches.length === 2) {
                // console.log('beep')
                carousel = false;
                startX = e.touches[0].clientX;
                altX = e.touches[1].clientX;
                startY = e.touches[0].clientY;
                altY = e.touches[1].clientY;
                down = 1;
            }
        },
        { passive: false },
    );
    canvas.addEventListener(
        "touchmove",
        (e) => {
            e.preventDefault();
            if (e.touches.length === 1 && down) {
                let inv = invert4(viewMatrix);
                let dx = (4 * (e.touches[0].clientX - startX)) / cw();
                let dy = (4 * (e.touches[0].clientY - startY)) / ch();

                let d = 4;
                inv = translate4(inv, 0, 0, d);
                // inv = translate4(inv,  -x, -y, -z);
                // inv = translate4(inv,  x, y, z);
                inv = rotate4(inv, dx, 0, 1, 0);
                inv = rotate4(inv, -dy, 1, 0, 0);
                inv = translate4(inv, 0, 0, -d);

                viewMatrix = invert4(inv);

                startX = e.touches[0].clientX;
                startY = e.touches[0].clientY;
            } else if (e.touches.length === 2) {
                // alert('beep')
                const dtheta =
                    Math.atan2(startY - altY, startX - altX) -
                    Math.atan2(
                        e.touches[0].clientY - e.touches[1].clientY,
                        e.touches[0].clientX - e.touches[1].clientX,
                    );
                const dscale =
                    Math.hypot(startX - altX, startY - altY) /
                    Math.hypot(
                        e.touches[0].clientX - e.touches[1].clientX,
                        e.touches[0].clientY - e.touches[1].clientY,
                    );
                const dx =
                    (e.touches[0].clientX +
                        e.touches[1].clientX -
                        (startX + altX)) /
                    2;
                const dy =
                    (e.touches[0].clientY +
                        e.touches[1].clientY -
                        (startY + altY)) /
                    2;
                let inv = invert4(viewMatrix);
                // inv = translate4(inv,  0, 0, d);
                inv = rotate4(inv, dtheta, 0, 0, 1);

                inv = translate4(inv, -dx / cw(), -dy / ch(), 0);

                // let preY = inv[13];
                inv = translate4(inv, 0, 0, 3 * (1 - dscale));
                // inv[13] = preY;

                viewMatrix = invert4(inv);

                startX = e.touches[0].clientX;
                altX = e.touches[1].clientX;
                startY = e.touches[0].clientY;
                altY = e.touches[1].clientY;
            }
        },
        { passive: false },
    );
    canvas.addEventListener(
        "touchend",
        (e) => {
            e.preventDefault();
            down = false;
            startX = 0;
            startY = 0;
        },
        { passive: false },
    );

    let jumpDelta = 0;
    let vertexCount = 0;

    let lastFrame = 0;
    let avgFps = 0;
    let start = 0;


    let leftGamepadTrigger, rightGamepadTrigger;

    const frame = (now) => {
        if(!alive){return}
        let inv = invert4(viewMatrix);
        let shiftKey =
            activeKeys.includes("Shift") ||
            activeKeys.includes("ShiftLeft") ||
            activeKeys.includes("ShiftRight");

        if (activeKeys.includes("ArrowUp")) {
            if (shiftKey) {
                inv = translate4(inv, 0, -0.03, 0);
            } else {
                inv = translate4(inv, 0, 0, 0.1);
            }
        }
        if (activeKeys.includes("ArrowDown")) {
            if (shiftKey) {
                inv = translate4(inv, 0, 0.03, 0);
            } else {
                inv = translate4(inv, 0, 0, -0.1);
            }
        }
        if (activeKeys.includes("ArrowLeft"))
            inv = translate4(inv, -0.03, 0, 0);
        //
        if (activeKeys.includes("ArrowRight"))
            inv = translate4(inv, 0.03, 0, 0);
        // inv = rotate4(inv, 0.01, 0, 1, 0);
        if (activeKeys.includes("KeyA")) inv = rotate4(inv, -0.01, 0, 1, 0);
        if (activeKeys.includes("KeyD")) inv = rotate4(inv, 0.01, 0, 1, 0);
        if (activeKeys.includes("KeyQ")) inv = rotate4(inv, 0.01, 0, 0, 1);
        if (activeKeys.includes("KeyE")) inv = rotate4(inv, -0.01, 0, 0, 1);
        if (activeKeys.includes("KeyW")) inv = rotate4(inv, 0.005, 1, 0, 0);
        if (activeKeys.includes("KeyS")) inv = rotate4(inv, -0.005, 1, 0, 0);

        const gamepads = navigator.getGamepads ? navigator.getGamepads() : [];
        let isJumping = activeKeys.includes("Space");
        for (let gamepad of gamepads) {
            if (!gamepad) continue;

            const axisThreshold = 0.1; // Threshold to detect when the axis is intentionally moved
            const moveSpeed = 0.06;
            const rotateSpeed = 0.02;

            // Assuming the left stick controls translation (axes 0 and 1)
            if (Math.abs(gamepad.axes[0]) > axisThreshold) {
                inv = translate4(inv, moveSpeed * gamepad.axes[0], 0, 0);
                carousel = false;
            }
            if (Math.abs(gamepad.axes[1]) > axisThreshold) {
                inv = translate4(inv, 0, 0, -moveSpeed * gamepad.axes[1]);
                carousel = false;
            }
            if (gamepad.buttons[12].pressed || gamepad.buttons[13].pressed) {
                inv = translate4(
                    inv,
                    0,
                    -moveSpeed *
                        (gamepad.buttons[12].pressed -
                            gamepad.buttons[13].pressed),
                    0,
                );
                carousel = false;
            }

            if (gamepad.buttons[14].pressed || gamepad.buttons[15].pressed) {
                inv = translate4(
                    inv,
                    -moveSpeed *
                        (gamepad.buttons[14].pressed -
                            gamepad.buttons[15].pressed),
                    0,
                    0,
                );
                carousel = false;
            }

            // Assuming the right stick controls rotation (axes 2 and 3)
            if (Math.abs(gamepad.axes[2]) > axisThreshold) {
                inv = rotate4(inv, rotateSpeed * gamepad.axes[2], 0, 1, 0);
                carousel = false;
            }
            if (Math.abs(gamepad.axes[3]) > axisThreshold) {
                inv = rotate4(inv, -rotateSpeed * gamepad.axes[3], 1, 0, 0);
                carousel = false;
            }

            let tiltAxis = gamepad.buttons[6].value - gamepad.buttons[7].value;
            if (Math.abs(tiltAxis) > axisThreshold) {
                inv = rotate4(inv, rotateSpeed * tiltAxis, 0, 0, 1);
                carousel = false;
            }
            if (gamepad.buttons[4].pressed && !leftGamepadTrigger) {
                camera =
                    cameras[(cameras.indexOf(camera) + 1) % cameras.length];
                inv = invert4(getViewMatrix(camera));
                carousel = false;
            }
            if (gamepad.buttons[5].pressed && !rightGamepadTrigger) {
                camera =
                    cameras[
                        (cameras.indexOf(camera) + cameras.length - 1) %
                            cameras.length
                    ];
                inv = invert4(getViewMatrix(camera));
                carousel = false;
            }
            leftGamepadTrigger = gamepad.buttons[4].pressed;
            rightGamepadTrigger = gamepad.buttons[5].pressed;
            if (gamepad.buttons[0].pressed) {
                isJumping = true;
                carousel = false;
            }
            if (gamepad.buttons[3].pressed) {
                carousel = true;
            }
        }

        if (
            ["KeyJ", "KeyK", "KeyL", "KeyI"].some((k) => activeKeys.includes(k))
        ) {
            let d = 4;
            inv = translate4(inv, 0, 0, d);
            inv = rotate4(
                inv,
                activeKeys.includes("KeyJ")
                    ? -0.05
                    : activeKeys.includes("KeyL")
                      ? 0.05
                      : 0,
                0,
                1,
                0,
            );
            inv = rotate4(
                inv,
                activeKeys.includes("KeyI")
                    ? 0.05
                    : activeKeys.includes("KeyK")
                      ? -0.05
                      : 0,
                1,
                0,
                0,
            );
            inv = translate4(inv, 0, 0, -d);
        }

        viewMatrix = invert4(inv);

        if (carousel) {
            let inv = invert4(defaultViewMatrix);

            const t = Math.sin((Date.now() - start) / 5000), sw = opts.sway == null ? 1 : opts.sway;
            inv = translate4(inv, 2.5 * sw * t, 0, 6 * sw * (1 - Math.cos(t)));
            inv = rotate4(inv, -0.6 * sw * t, 0, 1, 0);

            viewMatrix = invert4(inv);
        }

        if (isJumping) {
            jumpDelta = Math.min(1, jumpDelta + 0.05);
        } else {
            jumpDelta = Math.max(0, jumpDelta - 0.05);
        }

        let inv2 = invert4(viewMatrix);
        inv2 = translate4(inv2, 0, -jumpDelta, 0);
        inv2 = rotate4(inv2, -0.1 * jumpDelta, 1, 0, 0);
        let actualViewMatrix = invert4(inv2);

        const viewProj = multiply4(projectionMatrix, actualViewMatrix);
        worker.postMessage({ view: viewProj });

        const currentFps = 1000 / (now - lastFrame) || 0;
        avgFps = avgFps * 0.9 + currentFps * 0.1;

        if (vertexCount > 0) {
            spinner.style.display = "none";
            gl.uniformMatrix4fv(u_view, false, actualViewMatrix);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.drawArraysInstanced(gl.TRIANGLE_FAN, 0, 4, vertexCount);
        } else {
            gl.clear(gl.COLOR_BUFFER_BIT);
            spinner.style.display = "";
            start = Date.now() + 2000;
        }
        const progress = (100 * vertexCount) / (splatData.length / rowLength);
        if (progress < 100) {
            progressEl.style.width = progress + "%";
        } else {
            progressEl.style.display = "none";
        }
        fps.innerText = Math.round(avgFps) + " fps";
        if (isNaN(currentCameraIndex)) {
            camid.innerText = "";
        }
        lastFrame = now;
        requestAnimationFrame(frame);
    };

    frame();

    const isPly = (splatData) =>
        splatData[0] == 112 &&
        splatData[1] == 108 &&
        splatData[2] == 121 &&
        splatData[3] == 10;

    const selectFile = (file) => {
        const fr = new FileReader();
        if (/\.json$/i.test(file.name)) {
            fr.onload = () => {
                cameras = JSON.parse(fr.result);
                viewMatrix = getViewMatrix(cameras[0]);
                projectionMatrix = getProjectionMatrix(
                    camera.fx / downsample,
                    camera.fy / downsample,
                    canvas.width,
                    canvas.height,
                );
                gl.uniformMatrix4fv(u_projection, false, projectionMatrix);

                // cameras loaded
            };
            fr.readAsText(file);
        } else {
            stopLoading = true;
            fr.onload = () => {
                splatData = new Uint8Array(fr.result);
                // splats loaded

                if (isPly(splatData)) {
                    // ply file magic header means it should be handled differently
                    worker.postMessage({ ply: splatData.buffer, save: true });
                } else {
                    worker.postMessage({
                        buffer: splatData.buffer,
                        vertexCount: Math.floor(splatData.length / rowLength),
                    });
                }
            };
            fr.readAsArrayBuffer(file);
        }
    };



    const preventDefault = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };
    container.addEventListener("dragenter", preventDefault);
    container.addEventListener("dragover", preventDefault);
    container.addEventListener("dragleave", preventDefault);
    container.addEventListener("drop", (e) => {
        e.preventDefault();
        e.stopPropagation();
        selectFile(e.dataTransfer.files[0]);
    });

    api.selectFile=selectFile;
    let bytesRead = 0;
    let lastVertexCount = -1;
    let stopLoading = false;

    if (!reader) { bytesRead = splatData.length; worker.postMessage({ buffer: splatData.buffer, vertexCount: Math.floor(bytesRead / rowLength) }); }
    while (reader) {
        const { done, value } = await reader.read();
        if (done || stopLoading) break;

        splatData.set(value, bytesRead);
        bytesRead += value.length;

        if (vertexCount > lastVertexCount) {
            if (!isPly(splatData)) {
                worker.postMessage({
                    buffer: splatData.buffer,
                    vertexCount: Math.floor(bytesRead / rowLength),
                });
            }
            lastVertexCount = vertexCount;
        }
    }
    if (!stopLoading) {
        if (isPly(splatData)) {
            // ply file magic header means it should be handled differently
            worker.postMessage({ ply: splatData.buffer, save: false });
        } else {
            worker.postMessage({
                buffer: splatData.buffer,
                vertexCount: Math.floor(bytesRead / rowLength),
            });
        }
    }
}

main().catch((err) => {
    const sp=container.querySelector(".sp-spinner");if(sp)sp.style.display="none";
    const m=container.querySelector(".sp-message");if(m)m.innerText="Modell konnte nicht geladen werden ("+err.toString().slice(0,80)+")";
    if(opts.onError)opts.onError(err);
});
return api;

}

/* ---------- FOTO-RUNDGANG 2.5D: echte Musterhaus-Fotos mit KI-Tiefenkarte, Parallaxe in three.js ---------- */
const PT=[
 {k:'mh_ext_flag',n:'Eingangsseite',fl:'eg',m:[.86,.92],txt:'Unser Musterhaus – Eingangsseite mit Erker, Balkon und Esterbauer-Fahne.',amp:.55},
 {k:'mh_ext_day',n:'Gartenseite',fl:'eg',m:[.5,.97],txt:'Holzfassade, dreieckiger Erker mit Balkon, Terrasse vor dem Wohnzimmer, Kreuzhaus mit drittem Giebel.',amp:.6},
 {k:'mh_dining',n:'Essplatz',fl:'eg',m:[.45,.3],txt:'Essplatz unter dem Luftraum: raumhohe Sprossenfenster, Seilsystem-Leuchten, Altholz-Regal, offene Küche.',amp:.7},
 {k:'mh_kitchen',n:'Küche',fl:'eg',m:[.63,.3],txt:'Offene Küche mit Halbinsel und Dunstabzug, Hochglanzfronten, Fenster zum Garten.',amp:.65},
 {k:'mh_gallery_top',n:'Blick von der Galerie',fl:'og',m:[.42,.28],txt:'Von der Galerie hinunter auf den Essplatz – zwei Geschoße Luftraum.',amp:.8},
 {k:'mh_gallery',n:'Flur Obergeschoß',fl:'og',m:[.42,.55],txt:'Flur im OG mit Glasgeländer, Altholz-Ablage und Giebelfenster.',amp:.6},
 {k:'mh_bed',n:'Schlafzimmer',fl:'og',m:[.22,.3],txt:'Elternschlafzimmer unter der Dachschräge, Eichenparkett, Giebelfenster.',amp:.6},
 {k:'mh_bath',n:'Wellness-Bad',fl:'og',m:[.62,.62],txt:'10,3 m² Bad: freistehende Wanne, Walk-in-Dusche, Doppelwaschtisch mit beleuchtetem Spiegel.',amp:.6},
 {k:'mh_ext_night',n:'Abendstimmung',fl:'eg',m:[.15,.9],txt:'Das Haus bei Nacht – beleuchtete Fenster, Gartenlicht, Holzfassade.',amp:.5}
];
function initPhotoTour(){
  const el=$('#ptour');if(!el||!window.THREE)return;
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.outputEncoding=THREE.sRGBEncoding;el.prepend(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x0a0d0b);
  const cam=new THREE.PerspectiveCamera(38,16/9,.1,50);
  const ldr=new THREE.TextureLoader();const tex={};const get=k=>{if(!tex[k]){const t=ldr.load(k.endsWith('_d')||innerWidth<760?im(k):imx(k),t2=>{if(PT[idx].k===k)applyScale()});t.encoding=THREE.sRGBEncoding;t.minFilter=THREE.LinearFilter;tex[k]=t}return tex[k]};
  const applyScale=()=>{const t=tex[PT[idx].k];const a=(t&&t.image&&t.image.width)?t.image.width/t.image.height:1.78;mesh.scale.set(a/1.78,1,1)};
  const mat=new THREE.ShaderMaterial({uniforms:{map:{value:null},dep:{value:null},amp:{value:.6},fade:{value:1}},vertexShader:`uniform sampler2D dep;uniform float amp;varying vec2 vUv;void main(){vUv=uv;float d=texture2D(dep,uv).r;vec3 p=position;p.z+=d*amp;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`uniform sampler2D map;uniform float fade;varying vec2 vUv;void main(){vec4 c=texture2D(map,vUv);gl_FragColor=vec4(c.rgb*fade,1.);}`});
  const geo=new THREE.PlaneGeometry(1.78,1,256,144);const mesh=new THREE.Mesh(geo,mat);scene.add(mesh);
  let idx=0,tx=0,ty=0,mx=0,my=0,tt=0,alive=true,visible=true,auto=true,fadeT=1;
  const cap=$('#ptCap'),name=$('#ptName'),plan=$('#ptPlan'),dot=$('#ptDot'),count=$('#ptCount');
  const pl=$('.pt-plan',el);
  function planDots(){pl.querySelectorAll('.pt-pin').forEach(b=>b.remove());PT.forEach((s,i)=>{if(s.fl!==PT[idx].fl||i===idx)return;const b=document.createElement('button');b.type='button';b.className='pt-pin';b.style.left=(s.m[0]*100)+'%';b.style.top=(s.m[1]*100)+'%';b.title=s.n;b.setAttribute('aria-label',s.n);b.onclick=e=>{e.stopPropagation();auto=false;$('#ptAuto').textContent='▶ Automatik';show(i)};pl.appendChild(b)})}
  function show(i){idx=(i+PT.length)%PT.length;const s=PT[idx];
    mat.uniforms.map.value=get(s.k);mat.uniforms.dep.value=get(s.k+'_d');mat.uniforms.amp.value=s.amp*.45;applyScale();get(PT[(idx+1)%PT.length].k);get(PT[(idx+1)%PT.length].k+'_d');
    name.textContent=s.n;cap.textContent=s.txt;const cb=$('#ptCapBelow');if(cb)cb.textContent=s.txt;count.textContent=(idx+1)+' / '+PT.length;plan.src=im(s.fl==='eg'?'mh_plan_eg':'mh_plan_og');dot.style.left=(s.m[0]*100)+'%';dot.style.top=(s.m[1]*100)+'%';$('#ptFloor').textContent=s.fl==='eg'?'Erdgeschoß':'Obergeschoß';
    fadeT=0;$$('[data-pt]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.pt===idx));planDots();const rb=$('#ptRooms [data-pt="'+idx+'"]');if(rb&&rb.parentElement){const r=rb.parentElement;r.scrollTo({left:rb.offsetLeft-r.clientWidth/2+rb.clientWidth/2,behavior:'smooth'})}}
  const dom=renderer.domElement;let drag=false,lx=0,ly=0,moved=0;
  dom.addEventListener('pointermove',e=>{const r=dom.getBoundingClientRect();mx=((e.clientX-r.left)/r.width-.5)*2;my=((e.clientY-r.top)/r.height-.5)*2;if(drag){moved+=Math.abs(e.movementX)+Math.abs(e.movementY)}});
  dom.addEventListener('pointerdown',e=>{drag=true;moved=0;auto=false;lx=e.clientX});
  dom.addEventListener('pointerup',e=>{drag=false;const dx=e.clientX-lx;if(Math.abs(dx)>60)show(idx+(dx<0?1:-1));else if(moved<6)show(idx+1)});
  dom.addEventListener('pointerleave',()=>{mx=0;my=0});
  if(window.DeviceOrientationEvent){const ori=e=>{if(e.gamma==null)return;mx=Math.max(-1,Math.min(1,e.gamma/25));my=Math.max(-1,Math.min(1,(e.beta-50)/25))};addEventListener('deviceorientation',ori);cleanup.push(()=>removeEventListener('deviceorientation',ori));
    if(typeof DeviceOrientationEvent.requestPermission==='function'){let asked=false;dom.addEventListener('click',()=>{if(asked)return;asked=true;DeviceOrientationEvent.requestPermission().catch(()=>{})})}}
  $('#ptPrev').onclick=()=>{auto=false;$('#ptAuto').textContent='▶ Automatik';show(idx-1)};$('#ptNext').onclick=()=>{auto=false;$('#ptAuto').textContent='▶ Automatik';show(idx+1)};$('#ptAuto').onclick=()=>{auto=!auto;$('#ptAuto').textContent=auto?'⏸ Automatik':'▶ Automatik'};
  $$('[data-pt]').forEach(b=>b.onclick=()=>{auto=false;$('#ptAuto').textContent='▶ Automatik';show(+b.dataset.pt)});
  const fs=$('#ptFs');if(fs)fs.onclick=()=>{try{document.fullscreenElement?document.exitFullscreen():el.requestFullscreen().catch(()=>{})}catch(e){}};
  addEventListener('keydown',kp);function kp(e){if(!el.isConnected)return;if(e.key==='ArrowRight'){auto=false;show(idx+1)}else if(e.key==='ArrowLeft'){auto=false;show(idx-1)}}
  cleanup.push(()=>removeEventListener('keydown',kp));
  function resize(){const r=el.getBoundingClientRect();renderer.setSize(r.width,r.height,false);cam.aspect=r.width/r.height;cam.updateProjectionMatrix()}
  addEventListener('resize',resize);resize();
  const io=new IntersectionObserver(es=>visible=es[0].isIntersecting,{threshold:.05});io.observe(el);
  let last=performance.now(),autoT=0;
  function loop(now){if(!alive)return;requestAnimationFrame(loop);const dt=Math.min(.1,(now-last)/1000);last=now;if(!visible)return;tt+=dt;
    if(auto){autoT+=dt;if(autoT>7){autoT=0;show(idx+1)}}
    const ax=auto?Math.sin(tt*.5)*.7:mx,ay=auto?Math.cos(tt*.37)*.4:my;tx+=(ax-tx)*.05;ty+=(ay-ty)*.05;
    const th=Math.tan(cam.fov*Math.PI/360),w=1.78*mesh.scale.x,fit=Math.min(.5/th,(w/2)/(th*cam.aspect))/1.12;
    const dist=fit*(1-(auto?Math.sin(tt*.25)*.025:0));cam.position.set(tx*.06,-ty*.04,dist);cam.lookAt(tx*.02,-ty*.012,0);
    fadeT=Math.min(1,fadeT+dt*2.2);mat.uniforms.fade.value=fadeT<.5?fadeT*2:1;
    renderer.render(scene,cam)}
  show(0);loop(performance.now());
  cleanup.push(()=>{alive=false;io.disconnect();removeEventListener('resize',resize);renderer.dispose()});
}
/* ---------- 3D RUNDGANG v2 (begehbares Musterhaus mit echten Esterbauer-Fotos) ---------- */
const TOUR={
 eg:{name:'Erdgeschoß',h:2.75,rooms:[
   {n:'Wohnzimmer',m2:31,c:[2.2,4.8],look:[-2,4.5],txt:'Wohnzimmer mit dem dreieckigen Erker – das Markenzeichen unseres Musterhauses. Drei Fensterseiten, darüber der Balkon. Eichenparkett, Sichtholz und Blick in den Garten.',photo:'mh_ext_day',cap:'Musterhaus: Holzfassade, Erker mit Balkon und Terrasse vor dem Wohnzimmer.'},
   {n:'Essen',m2:16,c:[5.4,1.7],look:[5.4,0],txt:'Essplatz unter dem Luftraum – zwei Geschoße hoch, mit raumhohen Sprossenfenstern und Seilsystem-Leuchten. Von der Galerie oben schaut man auf den Tisch.',photo:'mh_dining',cap:'Musterhaus: Essplatz mit Luftraum, Altholz-Regal und offener Küche.'},
   {n:'Küche',m2:12,c:[8.8,1.8],look:[10.5,1.6],txt:'Offene Küche mit Halbinsel und Dunstabzug, Hochglanzfronten, Speis direkt daneben. Alle Anschlüsse liegen bereits im vorgefertigten Wandelement.',photo:'mh_kitchen',cap:'Musterhaus: die offene Küche mit Halbinsel.'},
   {n:'Speis',m2:3,c:[9.3,3.9],look:[10.5,3.9],txt:'Speisekammer mit Fenster – direkt neben der Küche, kühl und trocken.'},
   {n:'Flur & Stiege',m2:12,c:[6.3,8.5],look:[5.8,4.6],txt:'Eingang, Garderobe und die Stiege zur Galerie. Der Windfang schützt den Wohnbereich vor Kälte.',photo:'mh_ext_flag',cap:'Musterhaus: Eingangsseite mit Esterbauer-Fahne, Balkon und Erker.'},
   {n:'Technik',m2:9,c:[9,7.5],look:[10.5,7.5],txt:'Technikraum mit Wärmepumpe, Warmwasserspeicher und Lüftung – Platz für Photovoltaik-Wechselrichter und Batterie.'},
   {n:'WC',m2:3,c:[1.5,8.6],look:[0,8.6],txt:'Gäste-WC neben dem Eingang, mit Fenster.'}],
  walls:[[0,0,2.6,0,''],[2.6,0,4.2,0,'w'],[4.2,0,7,0,'G'],[7,0,8.6,0,'w'],[8.6,0,10.5,0,''],
   [10.5,0,10.5,1.4,''],[10.5,1.4,10.5,2.8,'w'],[10.5,2.8,10.5,4.2,''],[10.5,4.2,10.5,5.4,'w'],[10.5,5.4,10.5,7,''],[10.5,7,10.5,8.2,'w'],[10.5,8.2,10.5,9.5,''],
   [10.5,9.5,5.6,9.5,''],[5.6,9.5,4.4,9.5,'D'],[4.4,9.5,3.2,9.5,''],[3.2,9.5,2.2,9.5,'w'],[2.2,9.5,0,9.5,''],
   [0,9.5,0,7.6,''],[0,7.6,0,6.5,'w'],[0,6.5,-2,4.5,'w'],[-2,4.5,0,2.5,'w'],[0,2.5,0,0,'w'],
   [7,3.2,8.2,3.2,''],[8.2,3.2,10.5,3.2,''],[8.2,3.2,8.2,4.6,''],[8.2,4.6,9.2,4.6,'t'],[9.2,4.6,10.5,4.6,''],
   [7.5,5.4,10.5,5.4,''],[7.5,5.4,7.5,6.6,''],[7.5,6.6,7.5,7.6,'t'],[7.5,7.6,7.5,9.5,''],
   [0,7.6,3,7.6,''],[3,7.6,3,8.2,''],[3,8.2,3,9.1,'t'],[3,9.1,3,9.5,''],
   [5,4.2,5,7.2,''],[5,3.2,7,3.2,'d']],
  stairs:[5.2,4.2,6.4,7.4],
  pics:[[1.3,0,1.6,'mh_ext_night',Math.PI,1.1],[3,8.6,1.5,'r_werni',-Math.PI/2,.8],[10.5,7.6,1.5,'modern',-Math.PI/2,.9]],
  photos:[[1.2,3.4,'Wohnzimmer'],[4.6,2.4,'Essen'],[9.6,2.4,'Küche'],[4.8,8.6,'Flur & Stiege']]},
 og:{name:'Obergeschoß',h:2.5,knee:true,rooms:[
   {n:'Schlafen',m2:17,c:[2.1,2.2],look:[0,2.5],txt:'Elternschlafzimmer im Giebel mit Dachschräge, Sprossenfenster und Eichenboden.',photo:'mh_bed',cap:'Musterhaus: Schlafzimmer unter der Dachschräge, Eichenparkett, Giebelfenster.'},
   {n:'Kinderzimmer',m2:16,c:[2.1,7.2],look:[0,7],txt:'Kinderzimmer mit Tür auf den Balkon über dem Erker – zwei Fenster, Dachflächenfenster, Platz für Hochbett und Schreibtisch.',photo:'mh_gallery',cap:'Musterhaus: Flur im Obergeschoß mit Glasgeländer und Altholz-Ablage.'},
   {n:'Zimmer 3',m2:14,c:[8.7,2.3],look:[10.5,2.2],txt:'Drittes Zimmer – Kind, Gast oder Büro. Giebelfenster nach Osten, morgens Sonne.'},
   {n:'Bad',m2:10.3,c:[8.7,7.4],look:[8.7,9.5],txt:'Wellness-Bad mit 10,3 m²: freistehende Wanne unter der Schräge, bodengleiche Walk-in-Dusche, Doppelwaschtisch mit beleuchtetem Spiegel.',photo:'mh_bath',cap:'Musterhaus: das Wellness-Bad mit freistehender Wanne und Glasdusche.'},
   {n:'Galerie',m2:9,c:[5.6,4.2],look:[5.6,0],txt:'Galerie über dem Essplatz: Glasgeländer, Blick hinunter auf den Tisch und durch die hohen Fenster in den Garten.',photo:'mh_gallery_top',cap:'Musterhaus: Blick von der Galerie auf den Essplatz – Luftraum über zwei Geschoße.'}],
  walls:[[0,0,10.5,0,''],[10.5,9.5,0,9.5,''],
   [10.5,0,10.5,1.4,''],[10.5,1.4,10.5,3,'w'],[10.5,3,10.5,6.6,''],[10.5,6.6,10.5,7.8,'w'],[10.5,7.8,10.5,9.5,''],
   [0,9.5,0,7.8,''],[0,7.8,0,6.2,'w'],[0,6.2,0,5.4,''],[0,5.4,0,3.6,'B'],[0,3.6,0,3.4,''],[0,3.4,0,1.6,'w'],[0,1.6,0,0,''],
   [4.2,0,4.2,3.2,''],[4.2,3.2,4.2,3.6,''],[4.2,3.6,4.2,4.5,'t'],[0,4.4,4.2,4.4,''],[0,4.8,4.2,4.8,''],[4.2,4.4,4.2,4.8,''],
   [4.2,4.8,4.2,6,''],[4.2,6,4.2,6.9,'t'],[4.2,6.9,4.2,9.5,''],
   [7,0,7,3.2,''],[7,3.2,7,3.6,''],[7,3.6,7,4.5,'t'],[7,4.5,10.5,4.6,''],[7,4.6,7,5.2,''],[7,5.2,10.5,5.2,''],[7,5.2,7,6.2,''],[7,6.2,7,7.1,'t'],[7,7.1,7,9.5,'']],
  stairs:null,void:[4.2,0,7,3.2],stairHole:[5.2,4.2,6.4,7.4],skylights:[[2.1,8.7],[8.7,8.7],[8.7,.8]],
  pics:[[4.2,7.8,1.4,'block',Math.PI/2,.8],[10.5,3.8,1.5,'r_schally2',-Math.PI/2,1.0]],
  photos:[[2.8,1.2,'Schlafen'],[5.6,3.0,'Galerie'],[8.7,8.9,'Bad'],[3.2,7.9,'Kinderzimmer']]}
};
P.rundgang=()=>`<section class="tourpage rg"><div class="tourwrap">
  <div class="rg-head"><div><span class="eyebrow">Fotorundgang · Musterhaus 179 m²</span><h1 class="h-l">Raum für Raum<br><em>durch echtes Holz.</em></h1></div>
  <p class="lead mute">Erleben Sie ein gebautes Esterbauer-Holzhaus in neun Originalaufnahmen direkt am Grundriss entlang – vom zweigeschoßigen Luftraum über dem Essplatz bis zum Wellness-Bad im Obergeschoß.</p></div>
  <div class="ptour" id="ptour">
    <div class="pt-ui top"><div><span class="eyebrow" style="margin:0 0 4px"><span id="ptFloor">Erdgeschoß</span> · <span id="ptCount">1 / 9</span></span><b id="ptName">Eingangsseite</b></div><div class="tour-ctl"><button class="tour-auto" id="ptAuto" type="button">⏸ Automatik</button><button class="tour-fs" id="ptFs" type="button" aria-label="Vollbild">⛶</button></div></div>
    <div class="pt-cap" id="ptCapBox"><p id="ptCap">Unser Musterhaus – Eingangsseite.</p></div>
    <div class="pt-ui bottom"><div class="pt-plan"><img id="ptPlan" alt="Grundriss"><i id="ptDot"></i></div>
      <div class="pt-nav"><button id="ptPrev" type="button" aria-label="Voriger Raum">‹</button><button id="ptNext" type="button" aria-label="Nächster Raum">›</button></div></div>
    <div class="tour-hint pt-hint"><i>↔</i> Maus bewegen oder Handy neigen &nbsp;·&nbsp; <i>Klick</i> oder Wischen: nächster Raum &nbsp;·&nbsp; <i>●</i> Grundriss: Raum wählen</div>
  </div>
  <p class="pt-below" id="ptCapBelow" aria-live="polite"></p>
  <div class="pt-rooms" id="ptRooms" aria-label="Räume">${PT.map((s,i)=>`<button type="button" data-pt="${i}" aria-pressed="${i===0}"><img src="${im(s.k)}" alt=""><span>${s.n}</span><small>${s.fl==='eg'?'Erdgeschoß':'Obergeschoß'}</small></button>`).join('')}</div>
</div></section>
<section class="section light"><div class="wrap grid2" style="align-items:start">
  <div class="reveal"><span class="eyebrow">Musterhaus</span><h2 class="h-l">Das Haus im Rundgang.</h2><p class="lead mute">Satteldach-Klassiker mit Holzfassade, dreieckigem Erker und Balkon darüber, Essplatz unter einem Luftraum über zwei Geschoße. Grundriss, Ausstattung und Ausbaustufe planen wir im Erstgespräch mit Ihnen – auf Wunsch mit Karl-Heinz Esterbauer.</p>
  <div class="specs"><div><b>179 m²</b><small>Wohnfläche</small></div><div><b>4 Zimmer</b><small>+ Wellness-Bad 10,3 m²</small></div><div><b>2 Geschoße</b><small>mit Galerie und Luftraum</small></div><div><b>9 Fotos</b><small>Originalaufnahmen</small></div></div>
  <div class="btns" style="margin-top:26px"><a class="btn solid" href="/kontakt" data-want="Erstgespräch">Erstgespräch vereinbaren ${arr}</a><a class="btn" href="/konfigurator">Dieses Haus konfigurieren</a></div></div>
  <div class="reveal"><div class="gal" style="grid-template-columns:1fr 1fr;grid-auto-rows:minmax(140px,14vw)"><div class="img" data-zoom="mh_night" style="grid-column:span 2"><img src="${im('mh_night')}" alt="Musterhaus bei Nacht"></div><div class="img" data-zoom="mh_plan_eg"><img src="${im('mh_plan_eg')}" alt="Grundriss Erdgeschoß" style="object-fit:contain;background:#fff"></div><div class="img" data-zoom="mh_plan_og"><img src="${im('mh_plan_og')}" alt="Grundriss Obergeschoß" style="object-fit:contain;background:#fff"></div></div>
  <p class="todo">Nächster Schritt: echter 3D-Scan eines fertigen Hauses (Gaussian Splatting aus einem Handyvideo, ca. 20 Minuten Aufnahme). Damit wird der Rundgang frei begehbar und fotorealistisch. Der alte Matterport-Scan ist deaktiviert und deshalb nicht mehr verlinkt.</p></div>
</div></section>
${ctaBlock(false)}`;

function initTour(){
  const el=$('#tour');if(!el||!window.THREE)return;
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.0;
  el.prepend(renderer.domElement);
  const scene=new THREE.Scene();
  const skyMat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{top:{value:new THREE.Color(0x4f86c9)},mid:{value:new THREE.Color(0xa9c7e6)},bot:{value:new THREE.Color(0xe8eef2)}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 top,mid,bot;varying vec3 p;void main(){float h=clamp(p.y,-.05,1.);vec3 c=h<.25?mix(bot,mid,h/.25):mix(mid,top,(h-.25)/.75);gl_FragColor=vec4(c,1.);}'});
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(200,32,16),skyMat));
  scene.environment=makeEnv(renderer,[[0,'#dfe8f2'],[.5,'#f4f1ea'],[.55,'#c9b58f'],[1,'#8a7355']]);
  scene.add(new THREE.HemisphereLight(0xf4f1ea,0x6a5a45,.85));
  const sun=new THREE.DirectionalLight(0xfff3e0,2.2);sun.position.set(6,14,-9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:60});sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;scene.add(sun);
  const fill=new THREE.DirectionalLight(0xdfe8ff,.5);fill.position.set(-8,10,12);scene.add(fill);
  // garden outside
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(160,160),new THREE.MeshStandardMaterial({map:T.grass(),roughness:1}));ground.rotation.x=-Math.PI/2;ground.position.set(5.25,-.06,4.75);ground.receiveShadow=true;scene.add(ground);
  const ldr=new THREE.TextureLoader();const bill=(key,x,z,rot,wd)=>{const t=ldr.load(im(key));t.encoding=THREE.sRGBEncoding;const m=new THREE.Mesh(new THREE.PlaneGeometry(wd,wd*.66),new THREE.MeshBasicMaterial({map:t}));m.position.set(x,wd*.33-1,z);m.rotation.y=rot;scene.add(m)};
  bill('hero',5.25,-26,0,44);bill('kid',-24,4.75,Math.PI/2,30);bill('bung6',36,4.75,-Math.PI/2,30);bill('r_bergheim2',5.25,34,Math.PI,36);
  const trunkM=new THREE.MeshStandardMaterial({color:0x5a4030}),leafM=new THREE.MeshStandardMaterial({color:0x4f8a34,roughness:1}),leaf2=new THREE.MeshStandardMaterial({color:0x6aa43f,roughness:1});
  const tree=(x,z,s)=>{const t=new THREE.Mesh(new THREE.CylinderGeometry(.18*s,.28*s,3*s,8),trunkM);t.position.set(x,1.5*s,z);scene.add(t);[[0,3.6,0,1.8],[.9,3,.5,1.3],[-.9,3.2,-.4,1.2],[.2,4.5,.2,1.1]].forEach(([dx,dy,dz,r],i)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r*s,12,9),i%2?leaf2:leafM);m.position.set(x+dx*s,dy*s,z+dz*s);m.castShadow=true;scene.add(m)})};
  tree(-4,-4,1.2);tree(14.5,-3,1);tree(-3.5,12,1.1);tree(15,12.5,1.2);
  const deckM=new THREE.MeshStandardMaterial({map:T.deck(),roughness:.85});const deck=new THREE.Mesh(new THREE.BoxGeometry(7,.12,3.4),deckM);deck.position.set(4.6,-.06,-1.75);deck.receiveShadow=true;scene.add(deck);
  // materials
  const wallTex=T.plaster();const M={
    floor:new THREE.MeshStandardMaterial({map:canvasTex('parkett',1024,512,(c,w,h)=>{c.fillStyle='#b8905e';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=32){let x=-Math.random()*200;while(x<w){const L=180+Math.random()*120;const l=165+Math.random()*40;c.fillStyle=`rgb(${l},${l*.72|0},${l*.45|0})`;c.fillRect(x+1,y+1,L-2,30);for(let k=0;k<12;k++){c.fillStyle=`rgba(90,55,25,${Math.random()*.18})`;c.fillRect(x+2+Math.random()*(L-4),y+2+Math.random()*28,40+Math.random()*80,1)}c.fillStyle='rgba(50,30,10,.55)';c.fillRect(x+L-1,y,1.5,32);x+=L}c.fillStyle='rgba(50,30,10,.45)';c.fillRect(0,y,w,1)}},[3,3]),roughness:.55,envMapIntensity:.5}),
    wall:new THREE.MeshStandardMaterial({map:wallTex,bumpMap:T.plasterBump(),bumpScale:.01,color:0xf3f1eb,roughness:.95}),
    ceil:new THREE.MeshStandardMaterial({color:0xf7f5f0,roughness:1}),beam:new THREE.MeshStandardMaterial({map:T.larch(),roughness:.8}),
    glass:new THREE.MeshPhysicalMaterial({color:0xcfe0ec,transmission:.85,transparent:true,opacity:.28,roughness:.03,envMapIntensity:1}),frame:new THREE.MeshStandardMaterial({color:0x2b2f2c,roughness:.5}),sillM:new THREE.MeshStandardMaterial({color:0xe6e4df,roughness:.6}),
    tile:new THREE.MeshStandardMaterial({color:0xd9d7d2,roughness:.35,envMapIntensity:.6}),stair:new THREE.MeshStandardMaterial({map:T.larch(),roughness:.7}),base:new THREE.MeshStandardMaterial({color:0xffffff,roughness:.8}),
    doorM:new THREE.MeshStandardMaterial({color:0x9c7a52,roughness:.6}),white:new THREE.MeshStandardMaterial({color:0xf4f2ee,roughness:.7}),fabric:new THREE.MeshStandardMaterial({color:0x7d8a86,roughness:1}),fabric2:new THREE.MeshStandardMaterial({color:0xd8cfc0,roughness:1}),
    oak:new THREE.MeshStandardMaterial({color:0xb08a5a,roughness:.7}),dark:new THREE.MeshStandardMaterial({color:0x2e3330,roughness:.6}),steel:new THREE.MeshStandardMaterial({color:0xc9ccce,metalness:.9,roughness:.25}),
    plant:new THREE.MeshStandardMaterial({color:0x3f7a2c,roughness:1}),pot:new THREE.MeshStandardMaterial({color:0x8c8c88,roughness:.9}),rug:new THREE.MeshStandardMaterial({map:canvasTex('rug',256,256,(c,w,h)=>{c.fillStyle='#e7e2d6';c.fillRect(0,0,w,h);c.strokeStyle='#2b2f2c';c.lineWidth=6;for(let i=-h;i<w;i+=48){c.beginPath();c.moveTo(i,0);c.lineTo(i+h,h);c.stroke()}},[2,2]),roughness:1}),
    lampM:new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xfff0d0,emissiveIntensity:.9}),mirror:new THREE.MeshStandardMaterial({color:0xffffff,metalness:1,roughness:.02,envMapIntensity:1.5}),bed:new THREE.MeshStandardMaterial({color:0xf1ecdf,roughness:1}),blanket:new THREE.MeshStandardMaterial({color:0x6e7c78,roughness:1})
  };
  const bx=(w,h,d,mat,x,y,z,parent,rot=0)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.rotation.y=rot;m.castShadow=m.receiveShadow=true;parent.add(m);return m};
  const hotspots=[],photoSpots=[];
  function furnish(key,g,H){
    const sofa=(x,z,rot)=>{const s=new THREE.Group();s.position.set(x,0,z);s.rotation.y=rot;bx(2.6,.42,1,M.fabric,0,.21,0,s);bx(2.6,.5,.25,M.fabric,0,.7,-.4,s);bx(.25,.55,1,M.fabric,-1.2,.5,0,s);bx(.25,.55,1,M.fabric,1.2,.5,0,s);bx(1.1,.16,.75,M.fabric2,-.6,.5,.05,s);bx(1.1,.16,.75,M.fabric2,.6,.5,.05,s);g.add(s)};
    const table=(x,z,w,d,h,mat)=>{bx(w,.05,d,mat,x,h,z,g);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>bx(.06,h,.06,M.dark,x+a*(w/2-.08),h/2,z+b*(d/2-.08),g))};
    const chair=(x,z,rot)=>{const c=new THREE.Group();c.position.set(x,0,z);c.rotation.y=rot;bx(.44,.04,.44,M.oak,0,.46,0,c);bx(.44,.5,.04,M.oak,0,.72,-.2,c);[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]].forEach(([a,b])=>bx(.04,.46,.04,M.dark,a,.23,b,c));g.add(c)};
    const plant=(x,z,s=1)=>{bx(.4*s,.45*s,.4*s,M.pot,x,.22*s,z,g);[[0,.9,0,.4],[.2,1.1,.1,.32],[-.2,1.15,-.1,.3],[0,1.4,.15,.28]].forEach(([dx,dy,dz,r])=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r*s,8,6),M.plant);m.position.set(x+dx*s,dy*s,z+dz*s);m.castShadow=true;g.add(m)})};
    const pendant=(x,z,y=H-.5)=>{bx(.02,H-y,.02,M.dark,x,(H+y)/2,z,g);const l=new THREE.Mesh(new THREE.SphereGeometry(.16,14,10),M.lampM);l.position.set(x,y,z);g.add(l);const p=new THREE.PointLight(0xfff0d0,.35,7,2);p.position.set(x,y-.1,z);g.add(p)};
    const bed=(x,z,w,rot)=>{const b=new THREE.Group();b.position.set(x,0,z);b.rotation.y=rot;bx(w,.3,2.1,M.oak,0,.15,0,b);bx(w-.1,.22,2.0,M.bed,0,.4,0,b);bx(w-.2,.12,1.2,M.blanket,0,.55,.35,b);bx(w*.42,.14,.5,M.white,-w*.22,.56,-.65,b);bx(w*.42,.14,.5,M.white,w*.22,.56,-.65,b);bx(w,.9,.08,M.oak,0,.75,-1.05,b);g.add(b)};
    const wardrobe=(x,z,w,rot)=>{const m=bx(w,2.3,.6,M.white,x,1.15,z,g,rot);bx(.02,1.6,.01,M.dark,x,1.15,z+.31,g,rot)};
    if(key==='eg'){
      // Wohnzimmer (mit Erker)
      bx(3.2,.02,2.4,M.rug,1.9,.012,4.8,g);sofa(2.2,6.2,Math.PI);table(1.9,4.6,1.1,.6,.4,M.oak);plant(-1.2,4.5,1.0);plant(.6,2.7,.8);
      bx(.06,.9,1.6,M.dark,4.9,1.5,5.4,g); // TV an Flurwand
      // Essen unter dem Luftraum: Eichentisch, 6 Lederstühle, Seilsystem-Pendel, Altholz-Regal
      table(5.6,1.7,2.2,.95,.75,M.oak);[[4.9,1.1,Math.PI],[5.6,1.1,Math.PI],[6.3,1.1,Math.PI],[4.9,2.3,0],[5.6,2.3,0],[6.3,2.3,0]].forEach(([x,z,r])=>chair(x,z,r));
      [[5.0,1.7],[6.2,1.7]].forEach(([x,z])=>{bx(.01,3.6,.01,M.dark,x,H+1.3,z,g);const l=new THREE.Mesh(new THREE.ConeGeometry(.12,.22,16,1,true),new THREE.MeshStandardMaterial({color:0xffffff,side:THREE.DoubleSide,emissive:0xfff0d0,emissiveIntensity:.6}));l.position.set(x,1.55,z);g.add(l);const p=new THREE.PointLight(0xfff0d0,.4,6,2);p.position.set(x,1.5,z);g.add(p)});
      bx(1.2,2.4,.4,M.beam,3.4,1.2,.35,g);for(let i=0;i<4;i++)bx(1.1,.04,.36,M.oak,3.4,.5+i*.55,.35,g);
      const ball=new THREE.Mesh(new THREE.SphereGeometry(.22,16,12),M.lampM);ball.position.set(4.3,.22,.5);g.add(ball);
      // Küche: Halbinsel + Zeile, Hochglanz
      bx(3.4,.9,.62,M.white,8.8,.45,.32,g);bx(3.4,.05,.66,M.dark,8.8,.925,.33,g);bx(3.4,.8,.36,M.white,8.8,1.9,.18,g);bx(.7,2.0,.62,M.white,10.1,1.0,.32,g);
      bx(.62,.9,2.2,M.white,7.3,.45,1.9,g);bx(.66,.05,2.3,M.dark,7.3,.925,1.9,g);bx(.5,.06,.5,M.steel,7.3,.96,1.5,g);
      bx(.5,.5,.5,M.steel,7.3,H-.45,1.5,g);bx(.06,.6,.06,M.steel,7.3,H-.95,1.5,g);
      bx(1.6,.35,.03,M.dark,8.5,1.6,.02,g);
      // Speis Regale
      for(let i=0;i<4;i++)bx(.3,.03,1.2,M.white,10.3,.5+i*.5,3.9,g);
      // Flur: Garderobe, Sideboard; Technik: Wärmepumpe
      bx(1.4,1.8,.35,M.oak,8.5,.9,9.3,g);bx(.9,.03,.35,M.oak,3.9,1.0,9.3,g);
      bx(.7,1.8,.7,M.white,9.9,.9,6.2,g);bx(.6,1.5,.6,M.steel,8.2,.75,8.8,g);
      // WC
      bx(.4,.45,.6,M.white,.5,.22,8.6,g);bx(.55,.18,.4,M.white,2.6,.9,8.0,g);bx(.5,.7,.03,M.mirror,2.6,1.5,7.62,g);
      // Stiege gerade, Massivholz mit Glasgeländer
      const [sx1,sz1,sx2,sz2]=TOUR.eg.stairs;const n=16,dz=(sz2-sz1)/n;for(let i=0;i<n;i++){bx(sx2-sx1,.19,dz,M.stair,(sx1+sx2)/2,.095+i*.19,sz2-dz/2-i*dz,g)}
      const rl=new THREE.Mesh(new THREE.BoxGeometry(.03,1.0,(sz2-sz1)*1.05),M.glass);rl.position.set(sx2+.02,.95+n*.19/2,(sz1+sz2)/2);rl.rotation.x=-Math.atan2(n*.19,sz2-sz1);g.add(rl);const hr=new THREE.Mesh(new THREE.BoxGeometry(.05,.05,(sz2-sz1)*1.08),M.oak);hr.position.set(sx2+.02,1.45+n*.19/2,(sz1+sz2)/2);hr.rotation.x=-Math.atan2(n*.19,sz2-sz1);g.add(hr);
    }else{
      // Schlafen: Metallbett wie im Musterhaus, Nachtkästchen mit Lampen, Flokati
      bed(2.1,2.0,1.8,0);[[.9,.9],[3.3,.9]].forEach(([x,z])=>{bx(.5,.5,.4,M.oak,x,.25,z,g);const l=new THREE.Mesh(new THREE.ConeGeometry(.14,.18,12,1,true),new THREE.MeshStandardMaterial({color:0xf2c98a,side:THREE.DoubleSide,emissive:0xffc070,emissiveIntensity:.5}));l.position.set(x,.72,z);g.add(l)});bx(1.8,.02,1.3,M.fabric2,2.1,.012,3.4,g);wardrobe(1.4,4.1,2.4,0);
      // Kinderzimmer
      bed(1.5,7.6,1.2,0);table(3.2,6.0,1.2,.6,.72,M.oak);chair(3.2,6.6,0);plant(.5,5.3,.9);bx(1.0,1.6,.3,M.white,3.0,.8,9.2,g);
      // Zimmer 3
      bed(8.3,1.6,1.4,0);table(9.6,3.8,1.2,.6,.72,M.oak);chair(9.6,3.2,Math.PI);wardrobe(8.5,.35,2.2,0);
      // Wellness-Bad: freistehende Wanne, Walk-in-Dusche, Doppelwaschtisch mit Spiegel, Fliesen
      bx(3.3,.02,4.1,M.tile,8.75,.011,7.35,g);
      const tub=new THREE.Mesh(new THREE.CylinderGeometry(.5,.42,.58,24),M.white);tub.scale.set(1.75,1,1);tub.position.set(9.3,.29,8.3);tub.castShadow=true;g.add(tub);const tubIn=new THREE.Mesh(new THREE.CylinderGeometry(.42,.35,.5,24),new THREE.MeshStandardMaterial({color:0xeef2f4,roughness:.2}));tubIn.scale.set(1.7,1,1);tubIn.position.set(9.3,.36,8.3);g.add(tubIn);
      bx(1.8,.5,.55,M.white,8.0,.85,5.5,g);bx(1.8,.03,.6,M.tile,8.0,1.11,5.5,g);[[7.55],[8.45]].forEach(([x])=>bx(.45,.02,.35,new THREE.MeshStandardMaterial({color:0xf8f8f8,roughness:.1}),x,1.13,5.5,g));bx(1.7,.7,.02,M.mirror,8.0,1.75,5.24,g);
      bx(.03,2.0,1.1,M.glass,9.6,1.0,5.85,g);bx(1.1,2.0,.03,M.glass,10.15,1.0,6.4,g);bx(.4,.03,.4,M.steel,10.0,2.05,5.7,g);
      bx(.5,1.2,.1,M.steel,7.1,1.1,8.5,g);
      // Galerie: Altholz-Ablage mit Vase (wie im Foto), Leseecke
      bx(1.4,.06,.35,M.beam,5.6,1.05,3.4,g);const vase=new THREE.Mesh(new THREE.SphereGeometry(.16,16,12),M.steel);vase.position.set(5.6,1.22,3.4);g.add(vase);const fl2=new THREE.Mesh(new THREE.SphereGeometry(.2,10,8),new THREE.MeshStandardMaterial({color:0xe8a0b0,roughness:1}));fl2.position.set(5.6,1.5,3.4);g.add(fl2);
      plant(4.6,9.0,1.0);bx(1.2,.02,.8,M.rug,5.6,.012,8.4,g);
    }
  }
  const floors={};
  function buildFloor(key,yBase){
    const F=TOUR[key],g=new THREE.Group();g.position.y=yBase;const H=F.h;
    const W=10.5,D=9.5;
    const rectShape=(holes)=>{const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(W,0);s.lineTo(W,D);s.lineTo(0,D);s.lineTo(0,6.5);s.lineTo(-2,4.5);s.lineTo(0,2.5);s.closePath();(holes||[]).forEach(([x1,z1,x2,z2])=>{const p=new THREE.Path();p.moveTo(x1,z1);p.lineTo(x2,z1);p.lineTo(x2,z2);p.lineTo(x1,z2);p.closePath();s.holes.push(p)});return s};
    const slab=(shape,thick,y,mat)=>{const geo=new THREE.ExtrudeGeometry(shape,{depth:thick,bevelEnabled:false});geo.rotateX(Math.PI/2);geo.translate(0,y+thick,0);const m=new THREE.Mesh(geo,mat);m.receiveShadow=true;g.add(m);return m};
    if(key==='eg'){const fl=slab(rectShape(),.1,-.1,M.floor);fl.userData.isFloor=true;const t=new THREE.Mesh(new THREE.BoxGeometry(2.4,.02,1.8),M.tile);t.position.set(1.5,.011,8.55);g.add(t);const t2=new THREE.Mesh(new THREE.BoxGeometry(3.5,.02,2.2),M.tile);t2.position.set(6.7,.011,8.4);g.add(t2);
      // ceiling with Luftraum over Essen
      slab(rectShape([[4.2,0,7,3.2],[5.2,4.2,6.4,7.4]]),.1,H,M.ceil);
      for(let x=.7;x<W;x+=1.4){if(x>4.0&&x<7.2){bx(.16,.22,D-3.2,M.beam,x,H-.11,3.2+(D-3.2)/2,g)}else bx(.16,.22,D,M.beam,x,H-.11,D/2,g)}
      // Erker: sloped little roof is outside; inside plain ceiling (already in shape)
    }else{ // OG: Kniestock 1,30 m, 35°, Kehlbalkendecke 2,50 m; Boden mit Luftraum + Stiegenloch; Balkon über dem Erker
      const flS=new THREE.Shape();flS.moveTo(0,0);flS.lineTo(W,0);flS.lineTo(W,D);flS.lineTo(0,D);flS.closePath();[[4.2,0,7,3.2],[5.2,4.2,6.4,7.4]].forEach(([x1,z1,x2,z2])=>{const p=new THREE.Path();p.moveTo(x1,z1);p.lineTo(x2,z1);p.lineTo(x2,z2);p.lineTo(x1,z2);p.closePath();flS.holes.push(p)});
      const fl=slab(flS,.1,-.1,M.floor);fl.userData.isFloor=true;
      const bal=new THREE.Shape();bal.moveTo(0,2.5);bal.lineTo(-2,4.5);bal.lineTo(0,6.5);bal.closePath();slab(bal,.12,-.12,new THREE.MeshStandardMaterial({map:T.deck(),roughness:.85}));
      [[0,2.5,-2,4.5],[-2,4.5,0,6.5]].forEach(([x1,z1,x2,z2])=>{const len=Math.hypot(x2-x1,z2-z1),ang=Math.atan2(x2-x1,z2-z1);const r=new THREE.Mesh(new THREE.BoxGeometry(.05,1.0,len),M.white);r.position.set((x1+x2)/2,.5,(z1+z2)/2);r.rotation.y=ang;g.add(r);const hr=new THREE.Mesh(new THREE.BoxGeometry(.08,.06,len),M.white);hr.position.set((x1+x2)/2,1.02,(z1+z2)/2);hr.rotation.y=ang;g.add(hr)});
      // gallery glass railing around the void + stair hole
      [[4.2,3.2,7,3.2],[7,3.2,7,0.02],[4.2,3.2,4.2,0.02],[5.2,7.4,6.4,7.4],[6.4,4.2,6.4,7.4],[5.2,4.2,5.2,7.4]].forEach(([x1,z1,x2,z2])=>{const len=Math.hypot(x2-x1,z2-z1),ang=Math.atan2(x2-x1,z2-z1);if(len<.1)return;const gl=new THREE.Mesh(new THREE.BoxGeometry(.03,1.0,len),M.glass);gl.position.set((x1+x2)/2,.5,(z1+z2)/2);gl.rotation.y=ang;g.add(gl);const hr=new THREE.Mesh(new THREE.BoxGeometry(.06,.05,len),M.oak);hr.position.set((x1+x2)/2,1.02,(z1+z2)/2);hr.rotation.y=ang;g.add(hr)});
      const kn=1.3,flat=2.5,ang=35*Math.PI/180,run=(flat-kn)/Math.tan(ang),len=Math.hypot(run,flat-kn);
      const ce=new THREE.Mesh(new THREE.BoxGeometry(W,.08,D-2*run),M.ceil);ce.position.set(W/2,flat+.04,D/2);g.add(ce);
      for(let x=.7;x<W;x+=1.4){bx(.14,.2,D-2*run,M.beam,x,flat-.1,D/2,g)}
      [[run/2,-1],[D-run/2,1]].forEach(([zc,s])=>{const p=new THREE.Mesh(new THREE.BoxGeometry(W,.08,len),M.ceil);p.position.set(W/2,(kn+flat)/2,zc);p.rotation.x=s*ang;p.receiveShadow=true;g.add(p);for(let x=.7;x<W;x+=1.4){const b=new THREE.Mesh(new THREE.BoxGeometry(.14,.18,len),M.beam);b.position.set(x,(kn+flat)/2-.1,zc);b.rotation.x=s*ang;g.add(b)}});
      F.skylights.forEach(([x,z])=>{const s=z<D/2?-1:1;const zz=z<D/2?run*.5:D-run*.5;const y=(kn+flat)/2;const fr=bx(.9,.06,1.0,M.frame,x,y+.03,zz,g);fr.rotation.x=s*ang;const gl=new THREE.Mesh(new THREE.BoxGeometry(.8,.03,.9),M.glass);gl.position.set(x,y+.06,zz);gl.rotation.x=s*ang;g.add(gl);const sl=new THREE.SpotLight(0xfff4e0,.8,9,.7,.6,1.5);sl.position.set(x,y-.05,zz);sl.target.position.set(x,0,zz-s*1.2);g.add(sl);g.add(sl.target)});
      [0,W].forEach(x=>{const sh=new THREE.Shape();sh.moveTo(-D/2,0);sh.lineTo(D/2,0);sh.lineTo(D/2-run,flat-kn);sh.lineTo(-D/2+run,flat-kn);sh.closePath();const gg=new THREE.ExtrudeGeometry(sh,{depth:.2,bevelEnabled:false});gg.rotateY(Math.PI/2);gg.translate(x-.1,kn,D/2);const m=new THREE.Mesh(gg,M.wall);m.receiveShadow=true;g.add(m)});
    }
    const wallH=(x1,z1,x2,z2)=>{if(!F.knee)return H;const outerZ=(z1===z2)&&(z1===0||z1===9.5);return outerZ?1.3:H};
    F.walls.forEach(([x1,z1,x2,z2,t])=>{const len=Math.hypot(x2-x1,z2-z1);if(len<.05)return;const cx=(x1+x2)/2,cz=(z1+z2)/2,ang=Math.atan2(x2-x1,z2-z1);const Hh=wallH(x1,z1,x2,z2);
      const seg=(y0,y1,mat)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.2,y1-y0,len),mat);m.position.set(cx,(y0+y1)/2,cz);m.rotation.y=ang;m.castShadow=m.receiveShadow=true;g.add(m)};
      const baseb=()=>{[-.11,.11].forEach(o=>{const b=new THREE.Mesh(new THREE.BoxGeometry(.02,.08,len),M.base);b.position.set(cx+Math.cos(ang)*o,.04,cz-Math.sin(ang)*o);b.rotation.y=ang;g.add(b)})};
      if(t==='d'){seg(2.1,Hh,M.wall);return}
      if(t==='t'||t==='D'){seg(2.05,Hh,M.wall);const fr=new THREE.Mesh(new THREE.BoxGeometry(.24,2.05,len+.1),M.white);fr.position.set(cx,1.025,cz);fr.rotation.y=ang;g.add(fr);const inner=new THREE.Mesh(new THREE.BoxGeometry(.3,1.95,len-.1),new THREE.MeshBasicMaterial({colorWrite:false}));inner.position.set(cx,.975,cz);inner.rotation.y=ang;g.add(inner);
        const op=t==='D'?0:.6;const pivot=new THREE.Group();pivot.position.set(x1+(x2-x1)*.03,0,z1+(z2-z1)*.03);const d2=new THREE.Mesh(new THREE.BoxGeometry(.05,1.95,len-.12),t==='D'?M.oak:M.doorM);d2.position.set(0,.975,(len-.12)/2);d2.castShadow=true;pivot.add(d2);pivot.rotation.y=ang+op;g.add(pivot);const kn=new THREE.Mesh(new THREE.SphereGeometry(.03,8,6),M.steel);kn.position.set(.05,1.0,len-.35);pivot.add(kn);return}
      if(t==='B'){const top=2.1;seg(top,Hh,M.wall);const gl=new THREE.Mesh(new THREE.BoxGeometry(.04,top-.04,len-.2),M.glass);gl.position.set(cx,top/2,cz);gl.rotation.y=ang;g.add(gl);[.03,top-.03].forEach(y=>{const f=new THREE.Mesh(new THREE.BoxGeometry(.16,.06,len),M.frame);f.position.set(cx,y,cz);f.rotation.y=ang;g.add(f)});[-1,1].forEach(s=>{const f=new THREE.Mesh(new THREE.BoxGeometry(.16,top,.06),M.frame);f.position.set(cx+Math.sin(ang)*s*(len/2-.06),top/2,cz+Math.cos(ang)*s*(len/2-.06));f.rotation.y=ang;g.add(f)});return}
      if(t==='G'){const top=2.15;seg(top,Hh,M.wall);const gl=new THREE.Mesh(new THREE.BoxGeometry(.04,top-.04,len-.2),M.glass);gl.position.set(cx,top/2,cz);gl.rotation.y=ang;g.add(gl);[.03,top-.03].forEach(y=>{const f=new THREE.Mesh(new THREE.BoxGeometry(.16,.06,len),M.frame);f.position.set(cx,y,cz);f.rotation.y=ang;g.add(f)});[-1,0,1].forEach(s=>{const f=new THREE.Mesh(new THREE.BoxGeometry(.16,top,.06),M.frame);f.position.set(cx+Math.sin(ang)*s*(len/2-.06),top/2,cz+Math.cos(ang)*s*(len/2-.06));f.rotation.y=ang;g.add(f)});return}
      if(t==='w'){const sillY=.9,top=2.15;seg(0,sillY,M.wall);seg(top,Hh,M.wall);baseb();const gl=new THREE.Mesh(new THREE.BoxGeometry(.04,top-sillY,len-.2),M.glass);gl.position.set(cx,(sillY+top)/2,cz);gl.rotation.y=ang;g.add(gl);const fr=(y,h)=>{const f=new THREE.Mesh(new THREE.BoxGeometry(.16,h,len),M.frame);f.position.set(cx,y,cz);f.rotation.y=ang;g.add(f)};fr(sillY+.03,.06);fr(top-.03,.06);[-1,1].forEach(s=>{const f=new THREE.Mesh(new THREE.BoxGeometry(.16,top-sillY,.06),M.frame);f.position.set(cx+Math.sin(ang)*s*(len/2-.06),(sillY+top)/2,cz+Math.cos(ang)*s*(len/2-.06));f.rotation.y=ang;g.add(f)});if(len>1.6){const f=new THREE.Mesh(new THREE.BoxGeometry(.16,top-sillY,.05),M.frame);f.position.set(cx,(sillY+top)/2,cz);f.rotation.y=ang;g.add(f)}const sl=new THREE.Mesh(new THREE.BoxGeometry(.32,.04,len),M.sillM);sl.position.set(cx,sillY,cz);sl.rotation.y=ang;g.add(sl);return}
      seg(0,Hh,M.wall);baseb()});
    // pictures (real Esterbauer photos)
    F.pics.forEach(([x,z,y,key,rot,wd])=>{const t=ldr.load(im(key));t.encoding=THREE.sRGBEncoding;const fr=new THREE.Mesh(new THREE.BoxGeometry(wd+.08,wd*.66+.08,.04),M.dark);fr.position.set(x,y,z);fr.rotation.y=rot;g.add(fr);const p=new THREE.Mesh(new THREE.PlaneGeometry(wd,wd*.66),new THREE.MeshStandardMaterial({map:t,roughness:.6}));p.position.set(x,y,z);p.rotation.y=rot;p.translateZ(.025);g.add(p)});
    furnish(key,g,H);
    // hotspots
    F.rooms.forEach(r=>{const ring=new THREE.Mesh(new THREE.RingGeometry(.2,.3,32),new THREE.MeshBasicMaterial({color:0x569936,side:THREE.DoubleSide,transparent:true,opacity:.9}));ring.rotation.x=-Math.PI/2;ring.position.set(r.c[0],.03,r.c[1]);ring.userData={room:r,floor:key};g.add(ring);hotspots.push(ring);const dot=new THREE.Mesh(new THREE.CircleGeometry(.09,24),new THREE.MeshBasicMaterial({color:0x569936}));dot.rotation.x=-Math.PI/2;dot.position.set(r.c[0],.031,r.c[1]);g.add(dot)});
    F.photos.forEach(([x,z,room])=>{const r=F.rooms.find(q=>q.n===room);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex('cam',128,128,(c)=>{c.fillStyle='#569936';c.beginPath();c.arc(64,64,58,0,7);c.fill();c.fillStyle='#fff';c.fillRect(30,46,68,44);c.fillRect(48,36,32,12);c.fillStyle='#569936';c.beginPath();c.arc(64,68,14,0,7);c.fill()}),transparent:true,depthTest:false}));sp.position.set(x,1.5,z);sp.scale.set(.42,.42,1);sp.userData={photo:r,floor:key};g.add(sp);photoSpots.push(sp)});
    scene.add(g);floors[key]={g,y:yBase};return g;
  }
  buildFloor('eg',0);buildFloor('og',3.0);
  // exterior shell (roof) visible from OG through skylights & outside
  const roofG=new THREE.Group();{const y0=3.0+1.3,yr=3.0+1.3+5.35*Math.tan(35*Math.PI/180),hw=5.25+.6;const v=[],uv=[];const tri=(a,b,c)=>{v.push(...a,...b,...c);uv.push(0,0,1,0,0,1)};const q=(a,b,c,dd)=>{tri(a,b,c);tri(a,c,dd)};
    q([-hw+5.25,y0,-.6],[hw+5.25,y0,-.6],[hw+5.25,yr,4.75],[-hw+5.25,yr,4.75]);q([-hw+5.25,y0,10.1],[-hw+5.25,yr,4.75],[hw+5.25,yr,4.75],[hw+5.25,y0,10.1]);
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.computeVertexNormals();roofG.add(new THREE.Mesh(geo,new THREE.MeshStandardMaterial({map:T.tiles(),side:THREE.DoubleSide,roughness:.9})))}scene.add(roofG);
  // state
  let floor='eg',pos=new THREE.Vector3(5.4,1.6,1.7),target=pos.clone(),yaw=Math.PI,pitch=0,yawT=yaw,curRoom=null;
  function clampT(){const inErker=target.z>3&&target.z<6&&floor==='eg';target.x=Math.min(10.1,Math.max(inErker?-1.2:.4,target.x));target.z=Math.min(9.1,Math.max(.4,target.z));if(floor==='og'){if(target.x>4.2&&target.x<7&&target.z<3.5)target.z=3.5;if(target.x>5.0&&target.x<6.6&&target.z>4.0&&target.z<7.6){target.x=target.x<5.8?4.8:6.8}}}
  const room=$('#tourRoom'),m2=$('#tourM2'),cap=$('#tourCap'),capP=$('#tourCap p'),photoBtn=$('#tourPhotoBtn'),fade=$('#tourFade');
  function setFloor(f){if(f===floor)return;fade.classList.add('on');setTimeout(()=>{floor=f;floors.eg.g.visible=f==='eg';floors.og.g.visible=f==='og';roofG.visible=f==='og';$$('#tourFloor button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));const r=TOUR[f].rooms[f==='eg'?1:4];pos.set(r.c[0],floors[f].y+1.6,r.c[1]);goRoom(r,f);drawMap();if(showPlan)planImg.src=im(f==='eg'?'mh_plan_eg':'mh_plan_og');fade.classList.remove('on')},420)}
  function goRoom(r,f){const y=floors[f].y+1.6;target.set(r.c[0],y,r.c[1]);yawT=Math.atan2(r.look[0]-r.c[0],r.look[1]-r.c[1]);pitch=0;showRoom(r,f)}
  function showRoom(r,f){if(curRoom===r)return;curRoom=r;room.textContent=r.n;m2.textContent=`${r.m2} m² · ${TOUR[f].name}`;capP.textContent=r.txt;photoBtn.style.display=r.photo?'':'none';cap.classList.add('on')}
  function nearestRoom(){let best=null,bd=1e9;TOUR[floor].rooms.forEach(r=>{const d=Math.hypot(r.c[0]-pos.x,r.c[1]-pos.z);if(d<bd){bd=d;best=r}});if(best)showRoom(best,floor)}
  // photo overlay
  const ov=$('#photoOv');function showPhoto(r){if(!r||!r.photo)return;ov.querySelector('img').src=im(r.photo);ov.querySelector('p').textContent=r.cap||'';ov.classList.add('open');auto=false;$('#tourAuto').textContent='▶ Führung'}
  photoBtn.onclick=()=>showPhoto(curRoom);$('#photoClose').onclick=()=>ov.classList.remove('open');ov.onclick=e=>{if(e.target===ov)ov.classList.remove('open')};
  // controls
  const dom=renderer.domElement;let drag=false,lx=0,ly=0,moved=0;
  dom.addEventListener('pointerdown',e=>{drag=true;moved=0;lx=e.clientX;ly=e.clientY;dom.setPointerCapture(e.pointerId)});
  dom.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);yawT-=dx*.005;yaw=yawT;pitch=Math.max(-1.1,Math.min(1.1,pitch-dy*.004))});
  const ray=new THREE.Raycaster();
  dom.addEventListener('pointerup',e=>{drag=false;if(moved>6)return;const r=dom.getBoundingClientRect();const v=new THREE.Vector2(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(v,cam);
    const ps=ray.intersectObjects(photoSpots.filter(s=>s.userData.floor===floor),false);if(ps.length){showPhoto(ps[0].object.userData.photo);return}
    const hits=ray.intersectObjects(floors[floor].g.children,false);for(const h of hits){if(h.object.userData.room){goRoom(h.object.userData.room,floor);return}if(h.object.userData.isFloor||h.object.material===M.tile||h.object.material===M.rug){target.set(h.point.x,floors[floor].y+1.6,h.point.z);clampT();return}}});
  const keys={};const kd=e=>{keys[e.key.toLowerCase()]=true},ku=e=>{keys[e.key.toLowerCase()]=false};addEventListener('keydown',kd);addEventListener('keyup',ku);
  $$('#tourFloor button').forEach(b=>b.onclick=()=>setFloor(b.dataset.f));
  $('#tourFs').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else el.requestFullscreen&&el.requestFullscreen()};
  $('#tourStart').onclick=()=>{$('#tourStart').classList.add('off');cap.classList.add('on')};
  // auto tour
  let auto=false,autoIdx=0,autoT=0;const seq=[...TOUR.eg.rooms.map(r=>['eg',r]),...TOUR.og.rooms.map(r=>['og',r])];
  $('#tourAuto').onclick=()=>{auto=!auto;$('#tourAuto').textContent=auto?'⏸ Führung läuft':'▶ Führung';if(auto){$('#tourStart').classList.add('off');autoIdx=-1;autoT=0}};
  // minimap
  const map=$('#tourMap');
  function drawMap(){const F=TOUR[floor];map.innerHTML=F.walls.filter(w=>w[4]!=='d'&&w[4]!=='t'&&w[4]!=='D').map(([a,b,c,d,t])=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${t==='w'?'#7bb85a':'#efeae0'}" stroke-width=".18"/>`).join('')+F.rooms.map(r=>`<circle cx="${r.c[0]}" cy="${r.c[1]}" r=".3" fill="rgba(86,153,54,.25)" stroke="#569936" stroke-width=".06" data-room="${r.n}"/>`).join('')+F.photos.map(([x,z])=>`<circle cx="${x}" cy="${z}" r=".16" fill="#fff" stroke="#569936" stroke-width=".05"/>`).join('')+`<g id="mapDot"><path d="M0 0 L-.6 -1.2 A1.3 1.3 0 0 1 .6 -1.2 Z" fill="rgba(86,153,54,.35)"/><circle cx="0" cy="0" r=".28" fill="#569936" stroke="#fff" stroke-width=".06"/></g>`;
    $$('circle[data-room]',map).forEach(c=>c.onclick=()=>goRoom(TOUR[floor].rooms.find(r=>r.n===c.dataset.room),floor))}
  const planBtn=$('#tourPlanBtn'),planImg=$('#tourPlan');let showPlan=false;planBtn.onclick=()=>{showPlan=!showPlan;planImg.hidden=!showPlan;map.style.display=showPlan?'none':'';planBtn.textContent=showPlan?'3D-Karte':'Original-Grundriss';planImg.src=im(floor==='eg'?'mh_plan_eg':'mh_plan_og')};
  drawMap();
  const cam=new THREE.PerspectiveCamera(68,4/3,.05,400);
  function resize(){const r=el.getBoundingClientRect();renderer.setSize(r.width,r.height,false);cam.aspect=r.width/r.height;cam.updateProjectionMatrix()}
  addEventListener('resize',resize);resize();
  let alive=true,visible=true;const io=new IntersectionObserver(es=>visible=es[0].isIntersecting,{threshold:.05});io.observe(el);
  const fwd=new THREE.Vector3();let last=performance.now(),tt=0;
  function loop(now){if(!alive)return;requestAnimationFrame(loop);const dt=Math.min(.1,((now||performance.now())-last)/1000);last=now||performance.now();if(!visible)return;tt+=dt;
    if(auto){autoT-=dt;if(autoT<=0){autoIdx=(autoIdx+1)%seq.length;const [f,r]=seq[autoIdx];if(f!==floor){setFloor(f);setTimeout(()=>goRoom(r,f),450)}else goRoom(r,f);autoT=7}yawT+=dt*.12}
    const sp=2.4*dt;if(keys.w||keys.arrowup)target.add(new THREE.Vector3(Math.sin(yaw),0,Math.cos(yaw)).multiplyScalar(sp));if(keys.s||keys.arrowdown)target.add(new THREE.Vector3(Math.sin(yaw),0,Math.cos(yaw)).multiplyScalar(-sp));if(keys.a||keys.arrowleft)yawT+=1.8*dt,yaw=yawT;if(keys.d||keys.arrowright)yawT-=1.8*dt,yaw=yawT;
    clampT();
    const k=1-Math.pow(.03,dt),k2=1-Math.pow(.01,dt);pos.lerp(target,k);if(!drag)yaw+=(yawT-yaw)*k2;
    hotspots.forEach(h=>{const s=1+Math.sin(tt*3+h.position.x)*.12;h.scale.set(s,s,1)});
    cam.position.copy(pos);cam.position.y+=Math.sin(tt*1.6)*.006;fwd.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch));cam.lookAt(pos.clone().add(fwd));
    renderer.render(scene,cam);if(!auto)nearestRoom();
    const d=$('#mapDot');if(d)d.setAttribute('transform',`translate(${pos.x} ${pos.z}) rotate(${180-yaw*180/Math.PI})`)}
  loop();
  cleanup.push(()=>{alive=false;io.disconnect();removeEventListener('resize',resize);removeEventListener('keydown',kd);removeEventListener('keyup',ku);renderer.dispose()});
  try{initPhotoTour()}catch(e){console.warn('Foto-Rundgang',e)}
  // Gaussian splat viewer
  const sb=$('#splat');if(sb){let sp=null;const start=$('#spStart');const msg=$('.sp-message',sb);
    // Punktwolke (uint16-quantisiert, 9 B/Punkt) -> .splat-Zeilen (32 B/Punkt)
    const sceneData=async k=>{const r=await fetch('splat/'+k+'.txt');if(!r.ok)return null;const bin=atob((await r.text()).trim());const u=new Uint8Array(bin.length);for(let i=0;i<u.length;i++)u[i]=bin.charCodeAt(i);
      const dv=new DataView(u.buffer);const n=dv.getUint32(0,true);const mn=[dv.getFloat32(4,true),dv.getFloat32(8,true),dv.getFloat32(12,true)],mx=[dv.getFloat32(16,true),dv.getFloat32(20,true),dv.getFloat32(24,true)];
      const out=new ArrayBuffer(n*32);const f=new Float32Array(out);const c=new Uint8Array(out);const px=2*Math.tan(32*Math.PI/180)/320;
      for(let i=0,o=28;i<n;i++,o+=9){const x=mn[0]+(u[o]|u[o+1]<<8)/65535*(mx[0]-mn[0]),y=mn[1]+(u[o+2]|u[o+3]<<8)/65535*(mx[1]-mn[1]),z=mn[2]+(u[o+4]|u[o+5]<<8)/65535*(mx[2]-mn[2]);const s=z*px*.85;
        f[i*8]=x;f[i*8+1]=y;f[i*8+2]=z;f[i*8+3]=s;f[i*8+4]=s;f[i*8+5]=s;c[i*32+24]=u[o+6];c[i*32+25]=u[o+7];c[i*32+26]=u[o+8];c[i*32+27]=255;c[i*32+28]=255;c[i*32+29]=128;c[i*32+30]=128;c[i*32+31]=128}
      return new Uint8Array(out)};
    const boot=(o)=>{if(sp)sp.destroy();sb.querySelectorAll('canvas').forEach(c=>c.remove());const c=document.createElement('canvas');sb.prepend(c);start.classList.add('off');msg.textContent='';sp=initSplat(sb,Object.assign({onError:()=>{msg.innerHTML='Scan konnte nicht geladen werden.'}},o));cleanup.push(()=>sp&&sp.destroy())};
    const loadScene=async k=>{msg.textContent='Raum wird geladen …';let data=null;try{data=await sceneData(k)}catch(e){}if(!data){msg.textContent='Der Raum konnte nicht geladen werden. Bitte noch einmal versuchen.';return}msg.textContent='';boot({data,carousel:true,sway:.09,view:[1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]});$$('[data-scene]',sb).forEach(b=>b.setAttribute('aria-pressed',b.dataset.scene===k));$('#spScenes').classList.add('on')};
    $$('[data-scene]',sb).forEach(b=>b.onclick=e=>{e.stopPropagation();loadScene(b.dataset.scene)});
    const fi=$('#spFile');$('#spFileBtn').onclick=e=>{e.stopPropagation();fi.click()};fi.onchange=()=>{if(!fi.files[0])return;if(!sp){boot({data:new Uint8Array(0)});}setTimeout(()=>sp&&sp.selectFile&&sp.selectFile(fi.files[0]),400)};
    sb.addEventListener('drop',e=>{if(!sp){boot({data:new Uint8Array(0)});setTimeout(()=>sp&&sp.selectFile&&sp.selectFile(e.dataTransfer.files[0]),400)}});
  }
  const mp=$('#mpLoad');if(mp)mp.onclick=()=>{const box=$('#mp');box.innerHTML='<iframe src="https://my.matterport.com/show/?m=dHjXQrjmA8m&play=1&qs=1&lang=de" allow="xr-spatial-tracking; fullscreen" allowfullscreen title="3D-Rundgang"></iframe><p class="note" style="padding:12px 16px;font-size:12px;color:var(--paper-mute)">Wird der Scan nicht angezeigt, ist das Modell auf Matterport derzeit deaktiviert – dann <a href="https://my.matterport.com/show/?m=dHjXQrjmA8m" target="_blank" rel="noopener" style="color:var(--green-deep)">direkt bei Matterport öffnen</a> oder den begehbaren Rundgang oben nutzen.</p>'};
}

/* ---------- ROUTER ---------- */
const app=$('#app'),nav=$('#nav');
let cleanup=[];
function route(){
  const raw=LIVE?(location.pathname.replace(/^\//,'')):(location.hash.replace(/^#\/?/,''));
  const [pathPart,hashPart]=raw.split('#');
  const h=pathPart.replace(/\/$/,'');
  const anchor=LIVE?(location.hash.slice(1)):(hashPart||'');
  let [a,b]=h.split('/');
  let html,key=a||'home';
  if(!a)html=P.home();
  else if(a==='privat')html=P.privat();
  else if(a==='architekten'||a==='architektur')html=P.architekten();
  else if(a==='projekte')html=P.projekte();
  else if(a==='haeuser')html=b?P.haus(b):P.haeuser();
  else if(a==='konfigurator')html=P.konfigurator();
  else if(a==='weg-zum-haus'){a='ablauf';key='ablauf';html=P.ablauf();}
  else if(a==='rundgang')html=P.rundgang();
  else if(a==='ablauf')html=P.ablauf();
  else if(a==='referenzen')html=b?P.referenz(b):P.referenzen();
  else if(a==='holzbau-4-0'){a='projekte';key='projekte';html=P.projekte();}
  else if(a==='ueber-uns')html=P.ueberuns();
  else if(a==='jobs')html=P.jobs();
  else if(a==='kontakt')html=P.kontakt();
  else if(a==='impressum')html=P.impressum();
  else if(a==='datenschutz')html=P.datenschutz();
  else html=P.notfound();
  if(NEXT[a]&&!b)html+=nextB(NEXT[a][0],'Weiter',NEXT[a][1],NEXT[a][2]);
  cleanup.forEach(f=>f());cleanup=[];
  app.innerHTML=html.replace(/<img (?![^>]*(?:loading=|fetchpriority=))/g,'<img loading="lazy" decoding="async" ').replace(/<img [^>]*>/g,tag=>{const mm=tag.match(/src="media\/([\w-]+)\.webp"/);if(!mm||!XLK.has(mm[1]))return tag;const k=mm[1],full=/fetchpriority|class="poster"|data-parallax|data-par|data-full/.test(tag);const w=IMW[k],set=[`media/${k}.webp ${w[0]}w`];if(w[1])set.push(`media/${k}-l.webp ${w[1]}w`);set.push(`media/${k}-xl.webp ${w[2]}w`);return tag.replace('<img ',`<img srcset="${set.join(', ')}" sizes="${full?'100vw':'(max-width:760px) 100vw, (max-width:1360px) 50vw, 680px'}" `)});
  $$('img',app).forEach(i=>{const k=(i.getAttribute('src')||'').replace(/^media\/|\.webp$/g,'');const t=STOCK.has(k)?'Stockfoto':RENDER.has(k)?'Visualisierung':'';if(t&&i.parentElement){i.parentElement.classList.add('flag-img');i.parentElement.dataset.flag=t}});
  app.className=key;
  window.__PENDING_ANCHOR=anchor||'';
  if(!anchor){
    if(typeof lenis!=='undefined'&&lenis){try{lenis.scrollTo(0,{immediate:true})}catch(e){}}
    window.scrollTo({top:0,left:0,behavior:'instant'});
  }
  if(navigated){const h1=app.querySelector('h1');if(h1){h1.tabIndex=-1;h1.focus({preventScroll:true})}}navigated=true;
  $('#mbar').classList.toggle('hide',a==='kontakt');
  $$('#navList a').forEach(x=>x.classList.toggle('active',x.dataset.r===a));
  nav.classList.remove('away');
  nav.classList.toggle('solid',['kontakt','impressum','datenschutz','konfigurator','rundgang'].includes(a));
  $$('.segs a, .nav-dd > .nav-dd-head > a, .segs-m a').forEach(x=>x.classList.toggle('on',x.dataset.seg===SEGOF(a,b)));
  $$('.nav-dd .dd-panel a').forEach(x=>x.classList.toggle('active',(x.getAttribute('href')||'').replace(/^#/,'')==='/'+(b?a+'/'+b:a)));
  if(typeof injectSubnav==='function')injectSubnav(a,b);
  if(typeof rewriteLinks==='function')rewriteLinks(app);
  setMenu(false);
  if(!window.__PRE)init();
  if(anchor){
    const scrollToAnchor=()=>{const el=document.getElementById(anchor);if(!el)return;const y=Math.max(0,el.getBoundingClientRect().top+scrollY-140);if(typeof lenis!=='undefined'&&lenis){try{lenis.scrollTo(y,{immediate:true})}catch(e){window.scrollTo({top:y,behavior:'instant'})}}else window.scrollTo({top:y,behavior:'instant'});window.__PENDING_ANCHOR=''};
    requestAnimationFrame(()=>{scrollToAnchor();setTimeout(scrollToAnchor,180)});
  }
  setMeta(key,a,b);
}
addEventListener('hashchange',()=>{if(LIVE&&location.hash.startsWith('#/')){history.replaceState({},'','/'+location.hash.slice(2));}route()});
if('scrollRestoration' in history)history.scrollRestoration='manual';
if(LIVE){addEventListener('popstate',e=>{route();const y=e.state&&e.state.y;if(y)requestAnimationFrame(()=>requestAnimationFrame(()=>scrollTo(0,y)))});if(location.hash.startsWith('#/'))history.replaceState({},'','/'+location.hash.slice(2));}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"],a[href^="/"]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||a.target==='_blank')return;const h=a.getAttribute('href');if(h.startsWith('#/')||(h.startsWith('/')&&!h.startsWith('//')&&!/\.[a-z0-9]{2,4}$/i.test(h))){e.preventDefault();if(a.dataset.want)want=a.dataset.want;goB(h.replace(/^#?\//,''))}else if(h==='#app'){e.preventDefault();const m=$('#app h1')||$('#app');m.tabIndex=-1;m.focus()}});
let navigated=false;
const DESC={
 home:'Holzhaus bauen in Salzburg, Oberösterreich & Bayern: Esterbauer Holzbau aus Moosdorf plant, fertigt in eigener Halle vor und baut als Generalunternehmer schlüsselfertig – FSC-zertifiziert seit 2006.',
 privat:'Schlüsselfertiges Holzhaus aus Moosdorf: Einfamilienhaus, Bungalow, Blockhaus, Individualhaus oder Aufstockung – trocken vorgefertigt, wohngesund & in Tagen montiert.',
 architekten:'Holzbau-Partner für Architekten in Salzburg, OÖ & Bayern: Werkplanung, Vorfertigung in eigener Halle, Holzhybridbau und Aufstockung – präzise Umsetzung Ihres Entwurfs.',
 projekte:'Serieller Holzbau für Bauträger, Gemeinden & Gewerbe: Doppelhäuser, mehrgeschoßiger Wohnbau, Firmengebäude, Holzhybrid & serielle Sanierung termingenau aus Furkern.',
 haeuser:'Alle Holzhaus-Typen von Esterbauer: Holzbau Modern, Bungalow, Individualhaus, Blockhaus, Doppel- & Reihenhaus sowie Firmengebäude – individuell geplant und vorgefertigt.',
 konfigurator:'Holzhaus online in 3D konfigurieren: Haustyp, Wohnfläche, Dachform, Fassade, Fenster & Sonnenausrichtung testen und direkt ans Erstgespräch übergeben.',
 'weg-zum-haus':'Holzhaus Kosten, Bauzeit, Grundstück & Wohnbauförderung in Salzburg und Oberösterreich: Alle Antworten und Ihr klarer Weg ins eigene Holzhaus.',
 rundgang:'Musterhaus im virtuellen Fotorundgang: 179 m² Holzhaus von Esterbauer mit 9 Originalfotos und Grundriss – Raum für Raum erleben.',
 ablauf:'Ihr Weg zum Holzhaus in Salzburg & Oberösterreich: Grundstück, Budget, Wohnbauförderung, 5 Phasen als Generalunternehmer, 3D-Montage und 9 Bauherren-FAQs.',
 referenzen:'10 gebaute Holzbau-Referenzen von Esterbauer: Einfamilienhäuser, Blockhaus-Aufstockung, 14 Doppelhaushälften in Palting & 4-geschoßiger Wohnbau in Oberndorf.',
 'holzbau-4-0':'Projekte & Holzbau 4.0 aus Oberösterreich: Serielle Sanierung, Holzhybridbau, Aufstockung, Modulbau, Doppelhäuser & Firmengebäude ab Werk Furkern.',
 'ueber-uns':'Esterbauer Holzbau GmbH in Moosdorf: Familienbetrieb seit 1992, 25 Mitarbeiter, eigene Fertigungshalle in Furkern & erster FSC-zertifizierter Holzbaubetrieb Europas.',
 jobs:'Jobs im Holzbau in Moosdorf (OÖ / Salzburg): Produktionsleiter, Senior Holzbautechniker (AV & Produktionssteuerung) sowie Senior Kalkulant & Technischer Einkäufer (m/w/d) in Vollzeit.',
 kontakt:'Kontakt zu Esterbauer Holzbau in Furkern 15, 5141 Moosdorf: Unverbindliches Erstgespräch, Katalog oder Rückruf anfragen · Tel. +43 7748 20 199.',
 impressum:'Impressum der Esterbauer Holzbau GmbH, Furkern 15, 5141 Moosdorf, Österreich.',
 datenschutz:'Datenschutzerklärung der Esterbauer Holzbau GmbH, Moosdorf.'
};
const TITLE={
 home:'Holzhaus bauen in Salzburg, OÖ & Bayern | Esterbauer Holzbau',
 privat:'Holzhaus bauen & aufstocken · Privatkunden',
 architekten:'Architektur in Holz · Werkplanung & Holzhybrid',
 projekte:'Projekte & Holzbau 4.0 · Wohnbau, Gewerbe & Sanierung',
 haeuser:'Holzhaus-Typen: Modern, Bungalow, Blockhaus & mehr',
 konfigurator:'3D-Holzhaus-Konfigurator · Online planen',
 'weg-zum-haus':'Ihr Weg zum Holzhaus · Ablauf, Kosten & FAQ',
 rundgang:'Musterhaus Fotorundgang · 179 m² im Detail',
 ablauf:'Ihr Weg zum Holzhaus · Ablauf, 3D-Montage & FAQ',
 referenzen:'Holzhaus Referenzen in Salzburg, OÖ & Bayern',
 'holzbau-4-0':'Holzbau 4.0 · Serielle Sanierung, Hybrid & Aufstockung',
 'ueber-uns':'Über uns · Familienbetrieb & FSC-Holzbau seit 1992',
 jobs:'Jobs im Holzbau · Moosdorf (OÖ / Salzburg)',
 kontakt:'Kontakt & Erstberatung · Moosdorf',
 impressum:'Impressum',
 datenschutz:'Datenschutzerklärung'
};
function metaTag(sel,attr,name){let m=document.head.querySelector(sel);if(!m){m=document.createElement(sel.startsWith('link')?'link':'meta');m.setAttribute(attr,name);document.head.appendChild(m)}return m}
function setMeta(key,a,b){const nf=!!app.querySelector('[data-nf]');const clean=t=>(t||'').replace(/\s+/g,' ').trim();
  const h1=app.querySelector('h1');const h1t=h1?(()=>{const x=document.createElement('div');x.innerHTML=h1.innerHTML.replace(/\s*<br\s*\/?>\s*/gi,a==='referenzen'?', ':' ');return clean(x.textContent)})():'';
  let t=nf?'Seite nicht gefunden':b?h1t+(a==='haeuser'?' · Häuser':' · Referenzen'):(TITLE[key]||'Esterbauer');
  if(key!=='home')t+=' · Esterbauer Holzbau';document.title=t;
  let d=DESC[key];if(b||!d){const pp=app.querySelector('.phero p, .lead, .prose p');d=clean(pp&&pp.textContent)||DESC.home}if(d.length>158)d=d.slice(0,155).replace(/\s+\S*$/,'')+' …';
  metaTag('meta[name="description"]','name','description').setAttribute('content',d);
  metaTag('meta[property="og:title"]','property','og:title').setAttribute('content',t);
  metaTag('meta[property="og:description"]','property','og:description').setAttribute('content',d);
  if(LIVE){const path=nf?'':location.pathname;metaTag('link[rel="canonical"]','rel','canonical').setAttribute('href',location.origin+(path||'/'));metaTag('meta[property="og:url"]','property','og:url').setAttribute('content',location.origin+(path||'/'))}
  metaTag('meta[name="robots"]','name','robots').setAttribute('content','noindex,nofollow')}
document.addEventListener('click',e=>{const w=e.target.closest('[data-want]');if(w)want=w.dataset.want});
const mbar=$('#mbar');const mb2=()=>mbar.classList.toggle('on',scrollY>innerHeight*.6&&!mbar.classList.contains('hide'));addEventListener('scroll',mb2,{passive:true});
const nb=$('#notesBtn');let notesUI=false;try{if(new URLSearchParams(location.search).has('notes'))sessionStorage.setItem('ebNotesUI','1');notesUI=!!sessionStorage.getItem('ebNotesUI')}catch(e){}if(!notesUI)nb.hidden=true;
const setNotes=on=>{document.body.classList.toggle('notes',on);nb.setAttribute('aria-pressed',on);try{localStorage.setItem('ebNotes',on?'1':'')}catch(e){}};
nb.onclick=()=>setNotes(!document.body.classList.contains('notes'));
addEventListener('keydown',e=>{if(notesUI&&(e.key==='n'||e.key==='N')&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))setNotes(!document.body.classList.contains('notes'))});
try{if(notesUI&&localStorage.getItem('ebNotes'))setNotes(true)}catch(e){}

/* ---------- NAV ---------- */
addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>40),{passive:true});
const ov=$('#overlay'),mb=$('#menuBtn');
function setMenu(o){ov.classList.toggle('open',o);document.body.classList.toggle('menu-open',o);ov.setAttribute('aria-hidden',!o);mb.setAttribute('aria-expanded',o)}
mb.onclick=()=>setMenu(true);$('#menuClose').onclick=()=>setMenu(false);$$('a',ov).forEach(a=>a.addEventListener('click',()=>setMenu(false)));
const toast=$('#toast');function say(t){toast.textContent=t;toast.classList.add('on');setTimeout(()=>toast.classList.remove('on'),2600)}
const lb=$('#lightbox');let lbSet=[],lbCaps=[],lbI=0,lbBack=null;
function lbShow(i){lbI=(i+lbSet.length)%lbSet.length;const img=lb.querySelector('img');img.src=imx(lbSet[lbI]);const cap=lbCaps[lbI]||'';const one=lbSet.length<2;$$('.lb-btn',lb).forEach(b=>b.hidden=one);$('.lb-count',lb).textContent=(one?'':(lbI+1)+' / '+lbSet.length)+(cap?(one?cap:'  ·  '+cap):'')}
function lbOpen(keys,i,caps){lbSet=keys;lbCaps=caps||[];lbBack=document.activeElement;lbShow(i);lb.classList.add('open');document.body.classList.add('lb-open');$('.lb-close',lb).focus({preventScroll:true})}
function lbClose(){lb.classList.remove('open');document.body.classList.remove('lb-open');if(lbBack&&lbBack.focus)lbBack.focus({preventScroll:true})}
lb.onclick=e=>{if(e.target===lb||e.target.tagName==='IMG')lbClose()};$('.lb-close',lb).onclick=lbClose;$('.lb-prev',lb).onclick=e=>{e.stopPropagation();lbShow(lbI-1)};$('.lb-next',lb).onclick=e=>{e.stopPropagation();lbShow(lbI+1)};
addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')lbClose();else if(e.key==='ArrowRight')lbShow(lbI+1);else if(e.key==='ArrowLeft')lbShow(lbI-1)});
let lbX=0;lb.addEventListener('touchstart',e=>{lbX=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-lbX;if(Math.abs(dx)>50)lbShow(lbI+(dx<0?1:-1))});

/* ---------- PAGE INIT ---------- */
function init(){
  // reveal
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.02,rootMargin:'0px 0px 100px 0px'});
  $$('.reveal').forEach(el=>io.observe(el));cleanup.push(()=>io.disconnect());
  initB();
  // Hausbau-Check
  initChecks();
  const fo=$$('[data-check]');if(fo.length){const mio=new IntersectionObserver(es=>{const on=es.some(e=>e.isIntersecting);$('#mbar').classList.toggle('form-on',on)},{threshold:.05});fo.forEach(f=>mio.observe(f));cleanup.push(()=>{mio.disconnect();$('#mbar').classList.remove('form-on')})}
  // lightbox
  $$('[data-zoom]').forEach(el=>{el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label','Bild vergrößern');const open=()=>{const els=$$('[data-zoom]',el.closest('.gal,.eb-gal,.stat6')||el.parentElement);const grp=els.map(x=>x.dataset.zoom);const caps=els.map(x=>x.dataset.cap||'');lbOpen(grp,Math.max(0,grp.indexOf(el.dataset.zoom)),caps)};el.onclick=open;el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}}});
  // rail
  const rail=$('#rail');if(rail){$$('[data-rail]').forEach(b=>b.onclick=()=>rail.scrollBy({left:(rail.querySelector('.card').getBoundingClientRect().width+18)*+b.dataset.rail,behavior:'smooth'}))}
  // statement
  const st=$('#statement');if(st){const acc=['Holz,','kühl','warm.','Selbstverständlichkeit.'];st.innerHTML=st.textContent.split(' ').map(w=>`<span class="w${acc.includes(w)?' acc':''}">${w} </span>`).join('');const words=$$('.w',st);const f=()=>{const r=st.getBoundingClientRect();const p=Math.min(1,Math.max(0,(innerHeight*.95-r.top)/(r.height*.55+innerHeight*.2)));const n=Math.max(hi,Math.round(p*words.length));hi=n;words.forEach((w,i)=>w.classList.toggle('on',i<n))};let hi=0;addEventListener('scroll',f,{passive:true});f();cleanup.push(()=>removeEventListener('scroll',f))}
  // parallax
  const px=$('[data-parallax]');if(px){const f=()=>{const r=px.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const p=(r.top+r.height/2-innerHeight/2)/innerHeight;px.style.transform=`scale(1.08) translateY(${p*-40}px)`};addEventListener('scroll',f,{passive:true});cleanup.push(()=>removeEventListener('scroll',f))}
  // build canvas
  if($('#b3Stage'))initBuild();
  // konfig
  if($('[data-konfig]'))initKonfig();
  if($('#ptour')){const nogl=()=>{const t=$('#ptour');if(t&&!t.querySelector('canvas,.pt-fallback'))t.insertAdjacentHTML('afterbegin','<img class="pt-fallback" src="'+im(PT[0].k)+'" alt="Musterhaus">')};loadThree().then(()=>{const t=$('#ptour');if(t&&!t.querySelector('canvas'))try{initPhotoTour()}catch(e){console.warn('Foto-Rundgang',e);nogl()}}).catch(nogl)}
  // filters
  const fl=$('[data-filters]');if(fl){$$('button',fl).forEach(b=>b.onclick=()=>{$$('button',fl).forEach(x=>x.setAttribute('aria-pressed',x===b));$$('#refgrid .refc').forEach(c=>c.style.display=(!b.dataset.f||c.dataset.typ===b.dataset.f)?'':'none')})}
  // roof picks on Häuser page
  $$('[data-roofpick]').forEach(b=>b.onclick=()=>{cfg.touched=true;cfg.roof=b.dataset.roofpick;go('konfigurator')});
  // Videos: erst laden und abspielen, wenn sie sichtbar sind; außerhalb pausieren
  const vids=$$('video[data-src]');if(vids.length){const vio=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){if(reduce||v.dataset.paused)return;if(!v.src){v.src=v.dataset.src}v.muted=true;const p=v.play();if(p&&p.catch)p.catch(()=>{})}else if(v.src)v.pause()}),{threshold:.15});vids.forEach(v=>vio.observe(v));cleanup.push(()=>vio.disconnect())}
  const hf=$('#heroFilm'),vm=$('#vmodal');if(hf&&vm){const vv=$('video',vm);const close=()=>{vv.pause();vm.hidden=true;document.body.style.overflow='';hf.focus({preventScroll:true})};hf.onclick=()=>{if(!vv.src)vv.src='media/hero.mp4';vm.hidden=false;document.body.style.overflow='hidden';vv.play().catch(()=>{});$('.vm-close',vm).focus({preventScroll:true})};$('.vm-close',vm).onclick=close;vm.onclick=e=>{if(e.target===vm)close()};const esc=e=>{if(e.key==='Escape'&&!vm.hidden)close()};addEventListener('keydown',esc);cleanup.push(()=>{removeEventListener('keydown',esc);document.body.style.overflow=''})}
  const hp=$('#heroPause');if(hp){const v=$('video[data-hero]');const set=on=>{hp.setAttribute('aria-label',on?'Film anhalten':'Film abspielen');hp.firstElementChild.textContent=on?'❚❚':'▶'};if(reduce)set(false);hp.onclick=()=>{if(v.paused){delete v.dataset.paused;if(!v.src)v.src=v.dataset.src;v.play().catch(()=>{});set(true)}else{v.dataset.paused='1';v.pause();set(false)}}}
}

/* ---------- BUILD CANVAS ---------- */
function initBuild(){
  const stage=$('#b3Stage'),box=$('#b3'),btn=$('#buildPlay'),steps=$$('#steps li'),nN=$('#b3N'),nT=$('#b3T'),nP=$('#b3P');
  const TOT=BT[6];let t=TOT,target=TOT,playing=false,last=0,seen=false,alive=true,vis=false,cur=-1,s3=null,raf=0,lbl='';
  function ui(){let c=BT.findIndex((b,i)=>i>0&&t<b)-1;if(c<0)c=5;
    if(c!==cur){cur=c;nN.textContent='0'+(c+1);nT.textContent=BSTEPS[c][0];nP.textContent=BSTEPS[c][1];steps.forEach((li,i)=>{const b=li.firstElementChild;if(i===c)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')})}
    steps.forEach((li,i)=>{li.querySelector('i').style.transform=`scaleX(${Math.max(0,Math.min(1,(t-BT[i])/(BT[i+1]-BT[i])))})`});
    const nl=playing?'<span aria-hidden="true">❚❚</span> Pause':t>=TOT-.01?'<span aria-hidden="true">↺</span> Nochmal ansehen':'<span aria-hidden="true">▶</span> '+(t>0?'Weiter':'Abspielen');if(nl!==lbl){lbl=nl;btn.innerHTML=nl}}
  function loop(now){raf=0;if(!alive||!vis)return;const dt=Math.min(.1,(now-last)/1000);last=now;
    if(playing){t=Math.min(target,t+dt);if(t>=target)playing=false}
    ui();if(s3)s3.frame(t,dt);
    if(playing||s3)raf=requestAnimationFrame(loop)}
  const kick=()=>{if(!raf&&vis){last=performance.now();raf=requestAnimationFrame(loop)}};
  btn.onclick=()=>{if(playing){playing=false}else{if(t>=TOT-.01)t=0;if(reduce){t=TOT}else{target=TOT;playing=true}}ui();kick()};
  steps.forEach((li,i)=>li.firstElementChild.onclick=()=>{if(reduce){t=BT[i+1]-.02;playing=false}else{t=BT[i];target=BT[i+1];playing=true}ui();kick()});
  const io=new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis&&!seen){seen=true;if(!reduce){const g3=()=>{if(!alive)return;if(!box.classList.contains('b3-ready')&&!box.classList.contains('b3-fail')){setTimeout(g3,300);return}setTimeout(()=>{if(!alive||playing||t<TOT-.01)return;t=0;target=TOT;playing=true;ui();kick()},1800)};g3()}}if(vis)kick()},{threshold:.25});io.observe(stage);
  const giveUp=()=>{s3=null;box.classList.add('b3-fail');const l=stage.querySelector('.b3-load');if(l)l.textContent='3D-Ansicht auf diesem Gerät nicht verfügbar'};
  const start=lite=>{if(!alive||!stage.isConnected)return;try{s3=makeBuildScene(stage,{lite,onReady:()=>box.classList.add('b3-ready'),onFail:()=>{s3=null;if(!lite)start(true);else giveUp()}});kick()}catch(e){console.warn('3D-Bauablauf',e);s3=null;if(!lite)start(true);else giveUp()}};
  whenNear(stage,()=>loadThree().then(()=>start(false)).catch(giveUp));
  const bc=$('#buildCam');if(bc)bc.onclick=()=>{s3&&s3.resetCam();kick()};
  stage._seek=x=>{t=Math.max(0,Math.min(TOT,x));playing=false;ui();kick()};
  ui();
  cleanup.push(()=>{alive=false;io.disconnect();if(s3)s3.dispose()});
}
/* ---------- gemeinsame 3D-Bausteine: weiches Umgebungslicht, Laub aus Blattkarten ---------- */
const AO_F='uniform sampler2D tD;uniform mat4 P,iP;uniform vec2 px;varying vec2 vUv;vec3 pos(vec2 uv){float d=texture2D(tD,uv).x;vec4 p=iP*vec4(uv*2.-1.,d*2.-1.,1.);return p.xyz/p.w;}float hh(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}void main(){float d=texture2D(tD,vUv).x;if(d>=.99995){gl_FragColor=vec4(1.);return;}vec3 p=pos(vUv),pl=pos(vUv-vec2(px.x,0.)),pr=pos(vUv+vec2(px.x,0.)),pd=pos(vUv-vec2(0.,px.y)),pu=pos(vUv+vec2(0.,px.y));vec3 dx=abs(pl.z-p.z)<abs(pr.z-p.z)?p-pl:pr-p,dy=abs(pd.z-p.z)<abs(pu.z-p.z)?p-pd:pu-p;vec3 n=normalize(cross(dx,dy));if(n.z<0.)n=-n;vec3 t=normalize(abs(n.y)<.9?cross(n,vec3(0.,1.,0.)):cross(n,vec3(1.,0.,0.))),b=cross(n,t);float rnd=hh(gl_FragCoord.xy)*6.2832,R=.7*clamp(-p.z/16.,.6,2.2),occ=0.;for(int i=0;i<12;i++){float fi=float(i),a=rnd+fi*2.399,r=sqrt((fi+.5)/12.),z=sqrt(max(0.,1.-r*r))*.85+.15;vec3 sp=p+(t*cos(a)*r+b*sin(a)*r+n*z)*R*(.35+.65*hh(vec2(fi,rnd)));vec4 c=P*vec4(sp,1.);vec2 su=c.xy/c.w*.5+.5;float sz=pos(su).z;occ+=step(sp.z+.05,sz)*smoothstep(0.,1.,R/max(1e-3,abs(p.z-sz)));}gl_FragColor=vec4(vec3(1.-occ/12.),1.);}',
  AO_C='uniform sampler2D tA;uniform vec2 px;uniform float k;varying vec2 vUv;void main(){float a=0.;for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++)a+=texture2D(tA,vUv+(vec2(float(i),float(j))-.5)*px*1.3).x;a=mix(1.,a/16.,k);gl_FragColor=vec4(vec3(a*a*(3.-2.*a)*.15+a*.85),1.);}';
function mkAO(renderer){try{if(!renderer.capabilities.isWebGL2&&!renderer.extensions.get('WEBGL_depth_texture'))return null;
  const dt=new THREE.DepthTexture(4,4);dt.type=THREE.UnsignedIntType;const rtD=new THREE.WebGLRenderTarget(4,4,{depthTexture:dt,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter}),rtA=new THREE.WebGLRenderTarget(4,4,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false});
  const oc=new THREE.OrthographicCamera(-1,1,1,-1,0,1),geo=new THREE.PlaneGeometry(2,2),vs='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
  const mA=new THREE.ShaderMaterial({vertexShader:vs,fragmentShader:AO_F,uniforms:{tD:{value:dt},P:{value:new THREE.Matrix4()},iP:{value:new THREE.Matrix4()},px:{value:new THREE.Vector2()}},depthTest:false,depthWrite:false}),
    mC=new THREE.ShaderMaterial({vertexShader:vs,fragmentShader:AO_C,uniforms:{tA:{value:rtA.texture},px:{value:new THREE.Vector2()},k:{value:.9}},depthTest:false,depthWrite:false,transparent:true,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.DstColorFactor,blendDst:THREE.ZeroFactor});
  const sA=new THREE.Scene(),sC=new THREE.Scene(),qa=new THREE.Mesh(geo,mA),qc=new THREE.Mesh(geo,mC);qa.frustumCulled=qc.frustumCulled=false;sA.add(qa);sC.add(qc);
  return{size(w,h){const a=Math.max(2,w>>1),b=Math.max(2,h>>1);rtD.setSize(a,b);rtA.setSize(a,b);mA.uniforms.px.value.set(1/a,1/b);mC.uniforms.px.value.set(1/a,1/b)},dispose(){rtD.dispose();rtA.dispose();dt.dispose()},
    render(scene,cam,hide){renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
      try{const hv=hide&&hide.visible;if(hv)hide.visible=false;renderer.setRenderTarget(rtD);renderer.render(scene,cam);if(hv)hide.visible=true;mA.uniforms.P.value.copy(cam.projectionMatrix);mA.uniforms.iP.value.copy(cam.projectionMatrixInverse);renderer.setRenderTarget(rtA);renderer.render(sA,oc);renderer.setRenderTarget(null);renderer.render(scene,cam);const ac=renderer.autoClear;renderer.autoClear=false;renderer.render(sC,oc);renderer.autoClear=ac}
      finally{renderer.setRenderTarget(null);renderer.shadowMap.autoUpdate=true}}}}catch(e){return null}}
function leafGeo(lobes,dens,smin,smax,seed){let sd=seed||7;const R=()=>(sd=sd*16807%2147483647)/2147483647,P=[],N=[],C=[],U=[],I=[],V=(x,y,z)=>new THREE.Vector3(x,y,z),up=V(0,1,0);
  lobes.forEach(([cx,cy,cz,r])=>{const c=V(cx,cy,cz),n=Math.round(dens*r*r);for(let i=0;i<n;i++){const dir=V(R()-.5,R()-.5,R()-.5).normalize(),f=.45+.55*Math.sqrt(R()),p=c.clone().add(V(dir.x*r*f,dir.y*r*f*.85,dir.z*r*f)),s=Math.min(smax,Math.max(smin,r*(.5+.35*R())))/2,d2=dir.clone().add(V(R()-.5,R()-.5,R()-.5).multiplyScalar(1.1)).normalize(),u=new THREE.Vector3().crossVectors(d2,V(R()-.5,R()-.5,R()-.5)).normalize(),v=new THREE.Vector3().crossVectors(d2,u).normalize();if(!(u.lengthSq()>.5&&v.lengthSq()>.5))continue;const nr=dir.clone().multiplyScalar(.75).addScaledVector(up,.45).normalize(),l=(.38+.62*f)*(.7+.3*(dir.y*.5+.5))*(.85+.3*R()),col=[l*(.92+.16*R()),l,l*(.78+.3*R())],k=P.length/3;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,b])=>{const q=p.clone().addScaledVector(u,a*s).addScaledVector(v,b*s);P.push(q.x,q.y,q.z);N.push(nr.x,nr.y,nr.z);C.push(col[0],col[1],col[2])});U.push(0,0,1,0,1,1,0,1);I.push(k,k+1,k+2,k,k+2,k+3,k,k+2,k+1,k,k+3,k+2)}});
  const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(P,3));ge.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));ge.setAttribute('color',new THREE.Float32BufferAttribute(C,3));ge.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));ge.setIndex(I);return ge}
function firGeoG(seed){let sd=seed||9;const R=()=>(sd=sd*16807%2147483647)/2147483647,P=[],N=[],C=[],U=[],I=[],add=(a,b,c,d,n,cols,uv)=>{const i=P.length/3;[a,b,c,d].forEach((p,k)=>{P.push(p[0],p[1],p[2]);N.push(n[0],n[1],n[2]);const cl=cols[k]||cols[0];C.push(cl[0],cl[1],cl[2])});U.push(uv[0],uv[1],uv[2],uv[1],uv[2],uv[3],uv[0],uv[3]);I.push(i,i+1,i+2,i,i+2,i+3,i,i+2,i+1,i,i+3,i+2)},TN=13;
  for(let i=0;i<TN;i++){const y=.14+i*.066,r=.34*(1-i/(TN+.5))+.03,nbr=i<9?7:5,l=.6+.4*i/TN;for(let k=0;k<nbr;k++){const a=k/nbr*6.283+i*1.3+R()*.3,ox=Math.cos(a),oz=Math.sin(a),tx=-oz,tz=ox,wd=r*.62,dr=r*.4,yi=y+dr*.3,yo=y-dr,nl=Math.hypot(ox*.55,.83,oz*.55),ci=[l*.4,l*.45,l*.4],co=[l*(.9+.2*R()),l,l*.9];add([ox*.01-tx*wd*.5,yi,oz*.01-tz*wd*.5],[ox*.01+tx*wd*.5,yi,oz*.01+tz*wd*.5],[ox*r+tx*wd,yo,oz*r+tz*wd],[ox*r-tx*wd,yo,oz*r-tz*wd],[ox*.55/nl,.83/nl,oz*.55/nl],[ci,ci,co,co],[.1,0,1,1])}}
  [[1,0],[0,1]].forEach(([ax,az])=>{add([-ax*.06,.88,-az*.06],[ax*.06,.88,az*.06],[ax*.012,1.05,az*.012],[-ax*.012,1.05,-az*.012],[az*.93,.37,ax*.93],[[1,1,1]],[.25,.45,.85,1]);add([-ax*.022,0,-az*.022],[ax*.022,0,az*.022],[ax*.02,.3,az*.02],[-ax*.02,.3,-az*.02],[az*.98,.2,ax*.98],[[.8,.8,.8]],[.01,.1,.05,.9])});
  const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(P,3));ge.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));ge.setAttribute('color',new THREE.Float32BufferAttribute(C,3));ge.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));ge.setIndex(I);return ge}
/* ---------- BAUABLAUF 3D: Baustelle als Modell, Elemente am Kran ---------- */
function makeBuildScene(el,opt){
  const lite=!!opt.lite,coarse=matchMedia('(pointer:coarse)').matches;let dead=false,ok=false,frames=0;
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'default'});
  renderer.setPixelRatio(Math.min(lite||coarse?1.5:2,devicePixelRatio));renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.0;
  renderer.shadowMap.enabled=!lite;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.localClippingEnabled=true;renderer.setClearColor(0,0);
  const dom=renderer.domElement;dom.setAttribute('role','img');dom.setAttribute('aria-label','3D-Animation: Ein Holzhaus wird aus vorgefertigten Elementen mit dem Kran zusammengesetzt');el.prepend(dom);
  const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1.6,.5,620);
  if(!lite){try{scene.environment=makeEnv(renderer,[[0,'#6f9bd0'],[.45,'#dfe9f2'],[.5,'#efeee8'],[.56,'#77735f'],[1,'#3a3a30']])}catch(e){}}
  scene.add(new THREE.HemisphereLight(0xdfeaff,0x6a6252,lite?1:.6));
  const sun=new THREE.DirectionalLight(0xfff0d8,2.0);sun.position.set(-16,28,20);sun.castShadow=!lite;const sm=coarse?1024:2048;sun.shadow.mapSize.set(sm,sm);Object.assign(sun.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:1,far:90});sun.shadow.bias=-.0004;sun.shadow.normalBias=.04;scene.add(sun);
  const S=o=>new THREE.MeshStandardMaterial(o),ss=x=>x*x*(3-2*x),cl=x=>Math.max(0,Math.min(1,x)),pop=k=>{k=cl(k);return 1+2.2*Math.pow(k-1,3)+1.2*Math.pow(k-1,2)},V=(x,y,z)=>new THREE.Vector3(x,y,z);
  const boardsTex=(key,a,b)=>canvasTex(key,512,512,(c,w,h)=>{for(let x=0;x<w;x+=32){const l=a+Math.random()*b;c.fillStyle=`rgb(${l|0},${l*.7|0},${l*.42|0})`;c.fillRect(x,0,32,h);for(let k=0;k<26;k++){c.fillStyle=`rgba(70,42,16,${Math.random()*.16})`;c.fillRect(x+2+Math.random()*28,Math.random()*h,1,30+Math.random()*130)}c.fillStyle='rgba(35,22,8,.75)';c.fillRect(x,0,2,h)}},[.45,.45]);
  const grassTex=new THREE.CanvasTexture(T.grass().image);grassTex.wrapS=grassTex.wrapT=THREE.RepeatWrapping;grassTex.repeat.set(9,9);grassTex.encoding=THREE.sRGBEncoding;grassTex.anisotropy=8;
  const earthTex=canvasTex('b3earth',512,512,(c,w,h)=>{noise(c,w,h,'#7d6c57',.1,14000);for(let i=0;i<70;i++){c.fillStyle=`rgba(58,46,34,${.12+Math.random()*.2})`;c.beginPath();c.ellipse(Math.random()*w,Math.random()*h,8+Math.random()*30,4+Math.random()*10,Math.random()*3,0,7);c.fill()}},[7,7]);
  const M={
    conc:S({map:canvasTex('b3conc',256,256,(c,w,h)=>noise(c,w,h,'#bdbbb4',.07,5000),[.4,.4]),roughness:.9}),
    gravel:S({map:canvasTex('b3grav',256,256,(c,w,h)=>noise(c,w,h,'#9c958a',.16,9000),[.5,.5]),roughness:1}),
    osb:S({map:canvasTex('b3osb',256,256,(c,w,h)=>{c.fillStyle='#c9a36a';c.fillRect(0,0,w,h);for(let i=0;i<900;i++){const l=150+Math.random()*80;c.fillStyle=`rgba(${l+30|0},${l|0},${l*.55|0},.55)`;c.save();c.translate(Math.random()*w,Math.random()*h);c.rotate(Math.random()*3.14);c.fillRect(0,0,6+Math.random()*16,2+Math.random()*4);c.restore()}},[.8,.8]),roughness:.85}),
    ins:S({map:canvasTex('b3ins',256,256,(c,w,h)=>noise(c,w,h,'#dcc48c',.1,9000),[.7,.7]),roughness:1}),
    fib:S({map:canvasTex('b3fib',256,256,(c,w,h)=>noise(c,w,h,'#6f5540',.08,7000),[.6,.6]),roughness:.95}),
    larch:S({map:boardsTex('b3larch',176,44),roughness:.8}),deck:S({map:boardsTex('b3deck',150,36),roughness:.85}),
    plaster:S({map:canvasTex('b3pl',256,256,(c,w,h)=>noise(c,w,h,'#f1eee6',.035,5000),[.5,.5]),roughness:.95}),
    wood:S({color:0xd9b47c,roughness:.8}),white:S({color:0xf2f0ea,roughness:.9}),frame:S({color:0x2c3032,roughness:.5,metalness:.2}),dark:S({color:0x24272a,roughness:.7}),
    glass:S({color:0x6d8794,roughness:.06,metalness:.8,emissive:0xffd49a,emissiveIntensity:0}),
    steel:S({color:0xb9bec2,roughness:.35,metalness:.85}),zinc:S({color:0x8f979c,roughness:.4,metalness:.8}),
    crane:S({color:0xd99a12,roughness:.5,metalness:.15}),truck:S({color:0x2c5a1b,roughness:.45,metalness:.2}),tyre:S({color:0x18191a,roughness:.9}),
    earth:S({map:earthTex,color:0xf0ebe2,roughness:1}),side:S({color:0x3a3128,roughness:1}),grass:S({map:grassTex,color:0xb4c2a0,roughness:1}),lawn:S({map:grassTex,color:0xb4c2a0,roughness:1,transparent:true,opacity:0}),
    leaf:S({map:T.leaf(),alphaTest:.4,vertexColors:true,roughness:.85}),leaf2:S({map:T.leaf(),color:0xe6f0c4,alphaTest:.4,vertexColors:true,roughness:.85}),trunk:S({color:0x5b4632,roughness:1}),pipe:S({color:0xc7662b,roughness:.6})
  };
  Object.values(M).forEach(m=>{m.envMapIntensity=.4;m.color.convertSRGBToLinear()});M.glass.envMapIntensity=1;M.steel.envMapIntensity=M.zinc.envMapIntensity=.9;
  function ubox(w,h,d,mat,sh=true){const g=new THREE.BoxGeometry(w,h,d);if(mat.map){const f=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]],uv=g.attributes.uv;for(let i=0;i<24;i++){const ab=f[i>>2];uv.setXY(i,uv.getX(i)*ab[0],uv.getY(i)*ab[1])}}const m=new THREE.Mesh(g,mat);m.castShadow=sh;m.receiveShadow=true;return m}
  const put=(m,x,y,z,parent)=>{m.position.set(x,y,z);parent.add(m);return m};
  function plate(pts,holes,depth,mat){const sh=new THREE.Shape(pts.map(p=>new THREE.Vector2(p[0],p[1])));(holes||[]).forEach(o=>{const hp=new THREE.Path();hp.moveTo(o.x-o.w/2,o.y);hp.lineTo(o.x+o.w/2,o.y);hp.lineTo(o.x+o.w/2,o.y+o.h);hp.lineTo(o.x-o.w/2,o.y+o.h);hp.closePath();sh.holes.push(hp)});const m=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth,bevelEnabled:false}),mat);m.castShadow=m.receiveShadow=true;return m}
  function inst(geo,mat,items){const im=new THREE.InstancedMesh(geo,mat,items.length),o=new THREE.Object3D();items.forEach((it,i)=>{o.position.set(it[0],it[1],it[2]);o.scale.set(it[3],it[4],it[5]);o.rotation.set(0,it[6]||0,0);o.updateMatrix();im.setMatrixAt(i,o.matrix)});im.castShadow=!coarse;im.receiveShadow=true;im.frustumCulled=false;return im}
  const cyl=(r,h,mat,seg=12)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,seg),mat);m.castShadow=true;m.receiveShadow=true;return m};
  const site=new THREE.Group();scene.add(site);
  // Modellplatte: Baugrube in der Wiese
  const disc=new THREE.Mesh(new THREE.CylinderGeometry(19.5,19.5,1.2,96),[M.side,M.earth,M.side]);disc.position.y=-.6;disc.receiveShadow=true;site.add(disc);
  const ring=new THREE.Mesh(new THREE.RingGeometry(14.5,19.5,96),M.grass);ring.rotation.x=-Math.PI/2;ring.position.y=.012;ring.receiveShadow=true;site.add(ring);
  const lawn=new THREE.Mesh(new THREE.CircleGeometry(19.5,96),M.lawn);lawn.rotation.x=-Math.PI/2;lawn.position.y=.02;lawn.receiveShadow=true;lawn.visible=false;site.add(lawn);
  const anims=[],A=(t0,t1,fn)=>anims.push([t0,t1,fn]);
  const popIn=(o,t0,d=.9)=>A(t0,t0+d,k=>{o.visible=k>0;o.scale.setScalar(Math.max(.001,pop(k)))});
  // ---- Schritt 1: Plan, Schotter, Bodenplatte
  const gravel=put(ubox(12,.06,10,M.gravel,false),0,.03,0,site);A(0,1.2,k=>{gravel.visible=k>0;gravel.scale.set(Math.max(.001,ss(k)),1,Math.max(.001,ss(k)))});
  const lp=[];const seg=(a,b,c,d)=>lp.push(a,.09,b,c,.09,d);seg(-5,-4,5,-4);seg(5,-4,5,4);seg(5,4,-5,4);seg(-5,4,-5,-4);seg(1,-4,1,4);seg(-5,4.6,5,4.6);seg(-5,4.4,-5,4.8);seg(5,4.4,5,4.8);seg(5.6,-4,5.6,4);seg(5.4,-4,5.8,-4);seg(5.4,4,5.8,4);
  const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(lp,3));const plan=new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:0x8fd167}));site.add(plan);
  A(.6,2,k=>{plan.visible=k>0;plan.scale.set(Math.max(.001,ss(k)),1,1)});
  const form=new THREE.Group();[[0,-4.33,10.7,.05],[0,4.33,10.7,.05],[-5.33,0,.05,8.7],[5.33,0,.05,8.7]].forEach(([x,z,w,d])=>put(ubox(w,.36,d,M.wood),x,.18,z,form));site.add(form);
  const slab=put(ubox(10.6,.3,8.6,M.conc),0,.15,0,site);[[-2.6,-1.2],[2.4,-2.3],[3.2,1.8]].forEach(([x,z])=>put(cyl(.06,.5,M.pipe,10),x,.2,z,slab));
  A(1.8,2.6,k=>{form.visible=k>0&&form.userData.keep!==false;form.scale.y=Math.max(.001,ss(k))});
  A(2.6,5,k=>{slab.visible=k>0;const s=Math.max(.001,ss(k));slab.scale.y=s;slab.position.y=.15*s;if(k>=1)plan.visible=false});
  A(5,5.7,k=>{if(k>0){form.visible=k<1;form.scale.setScalar(Math.max(.001,1-ss(k)*.999))}});
  // ---- Wandelement mit Schichten
  const TA=Math.tan(38*Math.PI/180),CA=Math.cos(38*Math.PI/180),SA=Math.sin(38*Math.PI/180),AA=38*Math.PI/180;
  function panel(len,h,o={}){const G=new THREE.Group(),top=o.top||(()=>h),L=-len/2,R=len/2,ops=o.ops||[],sk=o.skirt?-.27:0;
    const out=(b)=>o.top?[[L,b],[R,b],[R,top(R)],[0,top(0)],[L,top(L)]]:[[L,b],[R,b],[R,h],[L,h]];
    const fac=new THREE.Group(),core=new THREE.Group(),inner=new THREE.Group();
    put(plate(out(sk),ops,.045,o.fac==='larch'?M.larch:o.fac==='osb'?M.osb:M.plaster),0,0,.105,fac);
    ops.forEach(p=>{put(plate([[p.x-p.w/2,p.y],[p.x+p.w/2,p.y],[p.x+p.w/2,p.y+p.h],[p.x-p.w/2,p.y+p.h]],[{x:p.x,w:p.w-.14,y:p.y+.07,h:p.h-.14}],.11,M.frame),0,0,.02,fac);
      put(ubox(p.w-.14,p.h-.14,.03,p.solid?M.larch:M.glass,false),p.x,p.y+p.h/2,.07,fac);if(p.w>1.7)put(ubox(.06,p.h-.14,.07,M.frame,false),p.x,p.y+p.h/2,.085,fac);if(!p.door)put(ubox(p.w+.1,.035,.14,M.zinc,false),p.x,p.y-.02,.2,fac)});
    put(plate(out(0),ops,.16,M.ins),0,0,-.08,core);
    if(!lite){const stud=(x,y0,y1)=>{if(y1-y0>.08)put(ubox(.06,y1-y0,.2,M.wood),x,(y0+y1)/2,0,core)},inOp=x=>ops.find(p=>x>p.x-p.w/2-.02&&x<p.x+p.w/2+.02);
      for(let x=L+.03;x<R-.05;x+=.625){const p=inOp(x);if(p){stud(x,0,p.y);stud(x,p.y+p.h,top(x))}else stud(x,0,top(x))}stud(R-.03,0,top(R-.03));
      ops.forEach(p=>{stud(p.x-p.w/2-.03,0,top(p.x-p.w/2));stud(p.x+p.w/2+.03,0,top(p.x+p.w/2));put(ubox(p.w+.12,.1,.2,M.wood),p.x,p.y+p.h+.05,0,core);if(p.y>.1)put(ubox(p.w+.12,.06,.2,M.wood),p.x,p.y-.03,0,core)});
      put(ubox(len,.06,.2,M.wood),0,.03,0,core);
      if(!o.top)put(ubox(len,.06,.2,M.wood),0,h-.03,0,core);else[-1,1].forEach(s=>{const dy=top(0)-top(L),sl=Math.hypot(len/2,dy),b=put(ubox(sl,.06,.2,M.wood),s*len/4,(top(0)+top(L))/2-.03,0,core);b.rotation.z=-s*Math.atan2(dy,len/2)})}
    put(plate(out(0),ops,.022,o.fac==='osb'?M.osb:M.osb),0,0,-.125,inner);
    G.add(fac,core,inner);G.userData={len,facK:o.fac||'plaster',fac,core,inner,hh:o.top?top(0):h,anch:[V(L+len*.22,top(L+len*.22),0),V(R-len*.22,top(R-len*.22),0)]};return G}
  // ---- Kran-Hübe
  const lifts=[],TR=V(-13.4,1.75,5.4),TRROT=Math.PI/2;
  function addLift(obj,pos,rotY,t0,dur,name){const hh=obj.userData.hh||.4;if(!obj.userData.anch)obj.userData.anch=[V(-1.6,hh,0),V(1.6,hh,0)];const l={obj,pos:pos.clone(),rotY,t0,dur,name,hh,carry:Math.max(pos.y+hh+2.4,8.6)};lifts.push(l);site.add(obj);return l}
  function path(o,from,fr,to,tr,carry,k){const a=ss(cl(k/.24)),b=ss(cl((k-.16)/.62)),c=ss(cl((k-.76)/.24));o.position.set(from.x+(to.x-from.x)*b,from.y+(carry-from.y)*a-(carry-to.y)*c,from.z+(to.z-from.z)*b);o.rotation.y=fr+(tr-fr)*b}
  const E0=6,HV=V(3.2,2.3,10);let expl=0;
  function poseLift(l,t){const o=l.obj;if(l.first){ // erstes Element: kurz anhalten und Schichten zeigen
      o.visible=t>E0;if(t<E0+1.7)path(o,TR,TRROT,HV,-.15,7.5,(t-E0)/1.7);else if(t<13.4){o.position.copy(HV);o.rotation.y=-.15}else path(o,HV,-.15,l.pos,l.rotY,l.carry,(t-13.4)/1.8);
      expl=ss(cl((t-(E0+1.7))/1.1))*(1-ss(cl((t-12.3)/1)));o.userData.fac.position.z=expl*1.7;o.userData.inner.position.z=-expl*1.7;return t>E0&&t<15.2}
    const k=(t-l.t0)/l.dur;o.visible=k>0;if(k>=1){o.position.copy(l.pos);o.rotation.y=l.rotY;return false}if(k>0){path(o,TR,TRROT,l.pos,l.rotY,l.carry,k);return true}return false}
  const Y0=.3,HE=2.8;let tl=15.45;const DUR=1.7,GAP=.7,nxt=()=>{const v=tl;tl+=DUR+GAP;return v};
  const W=(len,ops,fac)=>panel(len,HE,{ops,fac});
  const p0=addLift(W(5,[{x:0,w:2.6,y:.02,h:2.25,door:true}]),V(-2.5,Y0,4-.19),0,E0,9.2,'Wandelement 1 von 8');p0.first=true;
  [[W(3.66,[{x:0,w:.8,y:1.5,h:.8}]),V(-5+.19,Y0,-1.83),-Math.PI/2],[W(3.66,[{x:0,w:1.2,y:.9,h:1.35}]),V(-5+.19,Y0,1.83),-Math.PI/2],
   [W(5,[{x:0,w:1.4,y:.9,h:1.35}]),V(-2.5,Y0,-4+.19),Math.PI],[W(5,[{x:0,w:1.4,y:.9,h:1.35}]),V(2.5,Y0,-4+.19),Math.PI],
   [panel(7.3,HE,{fac:'osb'}),V(1,Y0,0),Math.PI/2,'Innenwand'],
   [W(3.66,[{x:0,w:1.2,y:.9,h:1.35}]),V(5-.19,Y0,-1.83),Math.PI/2],[W(3.66,[{x:.3,w:1.1,y:.02,h:2.15,door:true,solid:true}]),V(5-.19,Y0,1.83),Math.PI/2],
   [W(5,[{x:.2,w:1.8,y:.9,h:1.35}]),V(2.5,Y0,4-.19),0]].forEach((a,i)=>{let n=0;addLift(a[0],a[1],a[2],nxt(),DUR,a[3]||'')});
  let wn=1;lifts.forEach(l=>{if(!l.name)l.name='Wandelement '+(++wn)+' von 8'});
  // ---- Decke
  const YC=Y0+HE;tl=BT[2]+.2;
  function ceil(){const G=new THREE.Group(),w=2.4,d=7.6;put(ubox(w,.02,d,M.white),0,.01,0,G);put(ubox(w-.06,.2,d-.06,M.ins),0,.12,0,G);if(!lite)for(let x=-w/2+.04;x<=w/2;x+=.58)put(ubox(.08,.22,d,M.wood),x,.13,0,G);put(ubox(w,.025,d,M.osb),0,.25,0,G);G.userData={hh:.3,anch:[V(0,.27,-2.4),V(0,.27,2.4)]};return G}
  [-3.6,-1.2,1.2,3.6].forEach((x,i)=>addLift(ceil(),V(x,YC,0),0,nxt(),DUR,'Deckenelement '+(i+1)+' von 4'));
  // ---- Gerüst
  const scaf=new THREE.Group();{const posts=[],bars=[],planks=[],unit=new THREE.BoxGeometry(1,1,1);
    [[[-6.2,5.6],[6.2,5.6],[0,1],4.2,6],[[-6.2,-5.6],[6.2,-5.6],[0,-1],4.2,6],[[6.1,5.6],[6.1,-5.6],[1,0],6.3,5],[[-6.1,5.6],[-6.1,-5.6],[-1,0],6.3,5]].forEach(([a,b,n,top,ns])=>{const alongX=n[0]===0,len=Math.hypot(b[0]-a[0],b[1]-a[1])/ns,rot=alongX?0:Math.PI/2;
      for(let i=0;i<=ns;i++){const x=a[0]+(b[0]-a[0])*i/ns,z=a[1]+(b[1]-a[1])*i/ns,h=top+1.1;posts.push([x,h/2,z,.05,h,.05],[x-n[0]*.7,h/2,z-n[1]*.7,.05,h,.05]);
        if(i<ns){const mx=x+(b[0]-a[0])/ns/2,mz=z+(b[1]-a[1])/ns/2;for(let L=2.1;L<=top+.01;L+=2.1){planks.push([mx-n[0]*.35,L,mz-n[1]*.35,len,.045,.62,rot]);bars.push([mx,L+.5,mz,len,.04,.04,rot],[mx,L+1,mz,len,.04,.04,rot],[mx-n[0]*.7,L-.1,mz-n[1]*.7,len,.04,.04,rot])}}}});
    scaf.add(inst(unit,M.steel,posts),inst(unit,M.steel,bars),inst(unit,M.wood,planks))}
  site.add(scaf);A(BT[3]-2.4,BT[3]-.2,k=>{if(k<1||scaf.userData.up!==false){scaf.visible=k>0;scaf.scale.y=Math.max(.001,ss(k))}});
  // ---- Obergeschoß, Giebel, First, Dachelemente
  const YO=YC+.26,KN=1.3,Y1=YO+KN+4*TA;tl=BT[3]+.2;
  const knee=()=>panel(5,KN,{fac:'larch',skirt:true}),gable=()=>panel(7.3,KN,{fac:'larch',skirt:true,top:x=>KN+(4-Math.abs(x))*TA,ops:[{x:0,w:1.5,y:.8,h:1.4}]});
  [[knee(),V(-2.5,YO,-4+.19),Math.PI,'Kniestock 1 von 4'],[knee(),V(2.5,YO,-4+.19),Math.PI,'Kniestock 2 von 4'],[gable(),V(-5+.19,YO,0),-Math.PI/2,'Giebelelement 1 von 2'],[gable(),V(5-.19,YO,0),Math.PI/2,'Giebelelement 2 von 2'],[knee(),V(-2.5,YO,4-.19),0,'Kniestock 3 von 4'],[knee(),V(2.5,YO,4-.19),0,'Kniestock 4 von 4']].forEach(a=>addLift(a[0],a[1],a[2],nxt(),DUR,a[3]));
  {const rb=new THREE.Group();put(ubox(10.5,.3,.16,M.wood),0,.15,0,rb);rb.userData={hh:.3,anch:[V(-3,.3,0),V(3,.3,0)]};addLift(rb,V(0,Y1-.34,0),0,nxt(),DUR,'Firstpfette')}
  const ZE=4.72,SL=ZE/CA;
  function roofEl(){const G=new THREE.Group(),Tg=new THREE.Group(),w=5.3;Tg.rotation.x=AA;G.add(Tg);put(ubox(w,.02,SL,M.white),0,-.11,0,Tg);put(ubox(w-.08,.18,SL-.08,M.ins),0,0,0,Tg);put(ubox(w,.035,SL,M.fib),0,.115,0,Tg);
    if(!lite){for(let x=-w/2+.04;x<=w/2;x+=.652)put(ubox(.08,.2,SL,M.wood),x,0,0,Tg);for(let z=-SL/2+.1;z<SL/2;z+=.36)put(ubox(w,.03,.05,M.wood,false),0,.148,z,Tg)}
    G.userData={hh:1.9,anch:[V(-1.6,1.2,-1.5),V(1.6,1.2,-1.5)]};return G}
  [[-2.65,-1],[2.65,-1],[-2.65,1],[2.65,1]].forEach(([x,s],i)=>{const e=roofEl();addLift(e,V(x,Y1-ZE/2*TA+.12*CA,s*(ZE/2+.12*SA)),s>0?0:Math.PI,nxt(),1.85,'Dachelement '+(i+1)+' von 4');tl+=.15});
  // ---- Eindeckung, First, Ortgang, Rinnen
  const tiles=[1,-1].map(s=>{const n=[0,CA,s*SA],off=.3,X=5.34,P=z=>[Y1-z*TA+n[1]*off,s*z+n[2]*off],e=P(ZE+.04),r=P(-.235),sl=(ZE+.275)/CA;
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-X,e[0],e[1], X,e[0],e[1], X,r[0],r[1], -X,e[0],e[1], X,r[0],r[1], -X,r[0],r[1]],3));g.setAttribute('uv',new THREE.Float32BufferAttribute([0,0, 2*X/2.6,0, 2*X/2.6,sl/2.6, 0,0, 2*X/2.6,sl/2.6, 0,sl/2.6],2));g.computeVertexNormals();
    const u=V(0,SA,-s*CA),base=u.dot(V(0,e[0],e[1])),pl=new THREE.Plane(u.clone().negate(),base);const m=new THREE.Mesh(g,S({map:T.tiles('anthrazit'),normalMap:T.tilesN(),roughness:.8,side:THREE.DoubleSide,clippingPlanes:[pl]}));m.material.envMapIntensity=.4;m.castShadow=m.receiveShadow=true;m.visible=false;site.add(m);
    return{m,pl,base,sl}});
  A(BT[4]+.4,BT[4]+4.8,k=>tiles.forEach(o=>{o.m.visible=k>0;o.pl.constant=o.base+o.sl*ss(k)+.02}));
  const trim=new THREE.Group();{const rc=cyl(.17,10.7,M.dark,4);rc.rotation.z=Math.PI/2;put(rc,0,Y1+.36,0,trim);
    [1,-1].forEach(s=>{[-5.36,5.36].forEach(x=>{const b=put(ubox(.05,.34,SL+.3,M.dark),x,Y1-ZE/2*TA+.2,s*(ZE/2+.1),trim);b.rotation.x=s*AA});
      const gy=Y1-ZE*TA+.06,gz=s*(ZE+.2);const gt=cyl(.085,10.8,M.zinc,10);gt.rotation.z=Math.PI/2;put(gt,0,gy,gz,trim);
      [-4.7,4.7].forEach(x=>{put(cyl(.05,gy-.25,M.zinc,8),x,(gy+.25)/2,s*4.08,trim);const el=cyl(.05,.8,M.zinc,8);el.rotation.x=s*-.95;put(el,x,gy-.22,s*(4.08+.33),trim)})})}
  site.add(trim);A(BT[4]+4.6,BT[4]+6.6,k=>{trim.visible=k>0;trim.scale.set(1,Math.max(.001,ss(cl(k*1.5))),1);trim.position.y=(1-ss(cl(k*1.5)))*Y1});
  // ---- Kran
  // ---- Fahrzeuge: Räder mit Felgen, Fahrerhäuser mit Scheiben, Warnstreifen
  Object.assign(M,{red:S({color:0xb5121b,roughness:.4,emissive:0x400000}),amber:S({color:0xf0a020,roughness:.4}),lampW:S({color:0xf4f4ee,roughness:.2,emissive:0x555548}),rim:S({color:0xc9ccce,roughness:.3,metalness:.9}),cab:S({color:0x0f1418,roughness:.08,metalness:.85}),chassis:S({color:0x2a2d30,roughness:.6,metalness:.3}),cw:S({color:0x3b3f43,roughness:.7}),
    hazard:S({map:canvasTex('b3haz',64,64,(c,w,h)=>{c.fillStyle='#e9b10c';c.fillRect(0,0,w,h);c.fillStyle='#17181a';for(let i=-64;i<128;i+=32){c.beginPath();c.moveTo(i,64);c.lineTo(i+16,64);c.lineTo(i+80,0);c.lineTo(i+64,0);c.fill()}},[1,1]),roughness:.6})});
  ['red','amber','lampW','rim','cab','chassis','cw'].forEach(k=>{M[k].color.convertSRGBToLinear();M[k].envMapIntensity=k==='cab'||k==='rim'?1:.4});M.hazard.envMapIntensity=.4;
  const wheel=(r,w)=>{const G=new THREE.Group(),t=cyl(r,w,M.tyre,22),ri=cyl(r*.6,w+.02,M.rim,14),hb=cyl(r*.2,w+.06,M.chassis,8);[t,ri,hb].forEach(m=>{m.rotation.z=Math.PI/2;G.add(m)});return G};
  const prof=(pts,width,mat,bev=.05)=>{const sh=new THREE.Shape(pts.map(p=>new THREE.Vector2(p[0],p[1]))),ge=new THREE.ExtrudeGeometry(sh,{depth:width-2*bev,bevelEnabled:true,bevelThickness:bev,bevelSize:bev,bevelSegments:2,curveSegments:1});ge.rotateY(-Math.PI/2);ge.translate(width/2-bev,0,0);const m=new THREE.Mesh(ge,mat);m.castShadow=m.receiveShadow=true;return m};
  // ---- Autokran
  const CP=V(-12.6,0,-6.8),TY=18,crane=new THREE.Group();crane.position.copy(CP);site.add(crane);
  put(ubox(2.5,.6,8.7,M.crane),0,1.12,0,crane);put(ubox(2.62,.07,8.7,M.chassis),0,1.46,0,crane);[-1,1].forEach(s=>put(ubox(.1,.3,8.3,M.chassis),s*.5,.75,0,crane));
  put(prof([[3.3,1.45],[3.3,2.05],[5.0,2.05],[5.22,1.9],[5.25,1.45]],2.5,M.crane),0,0,0,crane);put(prof([[3.38,2.05],[3.38,2.72],[4.75,2.72],[5.02,2.05]],2.42,M.cab,.03),0,0,0,crane);put(ubox(2.5,.09,1.5,M.crane),0,2.77,4.07,crane);
  [5.3,-4.4].forEach((z,i)=>{put(ubox(2.6,.34,.16,M.hazard),0,1.0,z,crane);[-1,1].forEach(s=>{put(ubox(.34,.16,.06,i?M.red:M.lampW,false),s*.95,1.3,z+(i?-.06:.06),crane);put(ubox(.14,.14,.06,M.amber,false),s*1.22,1.3,z+(i?-.06:.06),crane)})});
  [-1,1].forEach(s=>put(ubox(.1,.5,.14,M.chassis),s*1.33,2.3,5.0,crane));
  [-3,-1.6,1.4,2.8].forEach(z=>[-1,1].forEach(s=>put(wheel(.58,.5),s*1.12,.58,z,crane)));[[-2.3,3.0],[2.1,3.0]].forEach(([z,l])=>[-1,1].forEach(s=>put(ubox(.56,.07,l,M.chassis),s*1.12,1.24,z,crane)));
  [-3.9,3.25].forEach(z=>[-1,1].forEach(s=>{put(ubox(2.4,.24,.32,M.crane),s*2.3,1,z,crane);put(cyl(.09,.9,M.steel,10),s*3.4,.5,z,crane);put(ubox(.9,.09,.9,M.chassis),s*3.4,.05,z,crane)}));
  const turret=new THREE.Group();turret.position.y=1.8;crane.add(turret);put(cyl(1.05,.3,M.chassis,24),0,-.16,0,turret);put(ubox(2.2,.95,3.4,M.crane),0,.5,-.4,turret);
  [0,1,2].forEach(i=>put(ubox(2.6,.3,1.25,M.cw),0,.2+i*.31,-2.55,turret));put(ubox(2.62,.92,.04,M.hazard),0,.5,-3.19,turret);
  put(ubox(.95,.5,1.5,M.crane),-.95,.4,1.3,turret);put(prof([[.6,.65],[.6,1.75],[1.75,1.75],[2.08,.65]],.92,M.cab,.03),-.95,0,0,turret);put(ubox(.98,.07,1.3,M.crane),-.95,1.8,1.2,turret);
  const boom=new THREE.Group();boom.position.set(0,1.25,-.6);turret.add(boom);const b1=ubox(.8,.8,1,M.crane);b1.geometry.translate(0,0,.5);b1.scale.z=11;boom.add(b1);const b2=ubox(.55,.55,1,M.crane);b2.geometry.translate(0,0,.5);boom.add(b2);
  put(ubox(.9,.9,.5,M.chassis),0,0,10.8,boom);put(ubox(.86,.86,.9,M.chassis),0,0,.3,boom);
  const ram=cyl(.13,1,M.steel,10);turret.add(ram);const ramA=V(0,.45,1.6),ramB=V(0,0,0),ramD=V(0,0,0),UPY=V(0,1,0);
  const cable=cyl(.035,1,M.dark,6);cable.castShadow=false;site.add(cable);const hook=put(ubox(.36,.46,.22,M.hazard),0,0,0,site);{const hk=new THREE.Mesh(new THREE.TorusGeometry(.13,.035,6,14,Math.PI*1.5),M.chassis);hk.position.y=-.36;hk.rotation.z=Math.PI*.75;hook.add(hk);const sv=cyl(.16,.26,M.chassis,14);sv.rotation.x=Math.PI/2;sv.position.y=.1;hook.add(sv)}
  const slg=new THREE.BufferGeometry();slg.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(12),3));const sling=new THREE.LineSegments(slg,new THREE.LineBasicMaterial({color:0x1b1d1f}));sling.frustumCulled=false;site.add(sling);
  // ---- Lkw mit Elementen
  const truck=new THREE.Group();truck.position.set(-13.4,0,5.4);site.add(truck);
  [-1,1].forEach(s=>put(ubox(.12,.26,10.4,M.chassis),s*.45,.82,1.1,truck));put(ubox(2.5,.12,8.2,M.chassis),0,1.24,0,truck);[-3.6,-1.8,0,1.8,3.6].forEach(z=>put(ubox(2.4,.12,.1,M.chassis),0,1.1,z,truck));[-1,1].forEach(s=>put(ubox(.06,.1,8.2,M.steel),s*1.24,1.33,0,truck));
  put(prof([[4.35,.95],[4.35,3.3],[5.95,3.3],[6.22,3.12],[6.4,2.25],[6.42,.95]],2.45,M.truck,.07),0,0,0,truck);
  {const ws=put(ubox(2.15,.86,.05,M.cab,false),0,2.69,6.325,truck);ws.rotation.x=-.2;[-1,1].forEach(s=>{put(ubox(.05,.72,.95,M.cab,false),s*1.215,2.62,5.6,truck);put(ubox(.1,.52,.16,M.chassis),s*1.4,2.7,6.2,truck);put(ubox(.2,.05,.05,M.chassis,false),s*1.3,2.5,6.2,truck)})}
  put(ubox(2.3,.13,.4,M.chassis),0,3.33,6.18,truck);put(ubox(1.9,.72,.06,M.chassis),0,1.62,6.43,truck);[1.42,1.62,1.82].forEach(y=>put(ubox(1.8,.04,.03,M.steel,false),0,y,6.47,truck));put(ubox(2.5,.36,.3,M.chassis),0,.8,6.36,truck);
  [-1,1].forEach(s=>{put(ubox(.42,.17,.06,M.lampW,false),s*.9,1.08,6.5,truck);put(ubox(.16,.17,.06,M.amber,false),s*1.16,1.08,6.5,truck);put(ubox(.03,.2,1.5,M.white,false),s*1.235,1.9,5.3,truck);put(ubox(.24,.14,.05,M.red,false),s*.95,1.02,-4.12,truck);put(ubox(.55,.07,1.25,M.chassis),s*1.02,1.12,5.25,truck);put(ubox(.55,.07,2.6,M.chassis),s*1.02,1.12,-2.55,truck)});
  put(ubox(2.4,.12,.1,M.hazard),0,.72,-4.1,truck);put(ubox(.5,.12,.03,M.white,false),0,.82,6.52,truck);
  {const tk=cyl(.33,1.4,M.rim,16);tk.rotation.x=Math.PI/2;put(tk,1.02,.78,2.6,truck);const bx=put(ubox(.5,.5,.8,M.chassis),-1.02,.8,2.6,truck)}
  [-3.2,-1.9,5.25].forEach(z=>[-1,1].forEach(s=>put(wheel(.52,z<0?.62:.36),s*(z<0?.94:1.04),.52,z,truck)));
  const rack=new THREE.Group();truck.add(rack);[-3,3].forEach(z=>{put(ubox(.1,2.9,.1,M.steel),0,2.8,z,rack);[-1,1].forEach(s=>{const b=put(ubox(.08,3,.08,M.steel),s*.5,2.75,z,rack);b.rotation.z=s*.17});put(ubox(1.9,.08,.12,M.steel),0,1.36,z,rack)});
  const tin=new THREE.Group();while(truck.children.length)tin.add(truck.children[0]);truck.add(tin);
  /* Ladung: jede Fuhre bringt genau die Elemente des nächsten Abschnitts, jedes gehobene Teil fehlt danach auf der Pritsche */
  const PH=[[0,8,1],[9,12,0],[13,19,1],[20,23,0]],lst=l=>l.first?E0:l.t0,prox=[];
  PH.forEach(([a,b,up],p)=>{const n=b-a+1;for(let i=a;i<=b;i++){const l=lifts[i],u=l.obj.userData,k=n-1-(i-a);let m;
    if(up){if(u.len){const s=k%2?1:-1,j=k>>1;m=ubox(.2,l.hh,u.len,u.facK==='larch'?M.larch:u.facK==='osb'?M.osb:M.plaster);m.position.set(s*(.4+j*.215),1.32+l.hh/2,0);m.rotation.z=s*.1}else{m=ubox(.16,.3,8,M.wood);m.position.set(1.08,1.46,0)}}
    else{const rf=p===3;m=ubox(2.44,.27,rf?6:7.6,rf?M.fib:M.osb);m.position.set(0,1.46+k*.29,rf?-.8:0)}
    tin.add(m);prox.push([m,i,p])}});
  const SW=PH.slice(1).map((ph,i)=>{const o=lst(lifts[PH[i][1]])+.55;return[o,o+.75]});
  function updTruck(t){let cur=0,sc=1,off=0;SW.forEach(([o,n],i)=>{if(t>=n)cur=i+1;if(t>=o&&t<n){const k=ss((t-o)/.75);sc=1-k;off=7*k}else if(t>=n&&t<n+.85){const k=(t-n)/.85;sc=pop(k);off=-7*(1-ss(k))}});tin.scale.setScalar(Math.max(.001,sc));tin.position.z=off;rack.visible=!!PH[cur][2];prox.forEach(([m,i,p])=>{m.visible=p===cur&&t<lst(lifts[i])+.05})}
  A(4.3,5.6,k=>{[crane,truck].forEach(o=>{if(o.userData.gone)return;o.visible=k>0;o.scale.setScalar(Math.max(.001,pop(k)))});cable.visible=hook.visible=k>=1&&!crane.userData.gone});
  // ---- Schritt 6: Gerüst weg, Kran weg, Garten
  A(BT[5]+.2,BT[5]+2,k=>{if(k>0){scaf.userData.up=false;scaf.visible=k<1;scaf.scale.y=Math.max(.001,1-ss(k))}else scaf.userData.up=true});
  A(BT[5]+.6,BT[5]+2.2,k=>{const g=k>0;crane.userData.gone=truck.userData.gone=g;if(g){[crane,truck].forEach(o=>{o.visible=k<1;o.scale.setScalar(Math.max(.001,1-ss(k)))});cable.visible=hook.visible=false}});
  A(BT[5]+1.8,BT[5]+5,k=>{lawn.visible=k>0;M.lawn.opacity=ss(k);if(M.lawn.transparent!==(k<1)){M.lawn.transparent=k<1;M.lawn.needsUpdate=true}});
  const terr=new THREE.Group();put(ubox(6.4,.14,3.2,M.deck),-1.6,.23,5.75,terr);put(ubox(1.5,.05,.9,M.wood),-1.8,.95,5.7,terr);[[-.55,-.3],[.55,-.3],[-.55,.3],[.55,.3]].forEach(([x,z])=>put(ubox(.06,.65,.06,M.dark),-1.8+x,.62,5.7+z,terr));[-1,1].forEach(s=>put(ubox(.45,.45,.45,M.white),-1.8+s*1.25,.52,5.7,terr));
  put(ubox(1.6,.08,1.6,M.conc),6,.04,1.83,terr);for(let i=0;i<9;i++)put(ubox(.75,.06,1.2,M.conc),7.35+i*.95,.03,1.83,terr);site.add(terr);popIn(terr,BT[5]+3,1);
  const leafDep=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:T.leaf(),alphaTest:.4}),TLOB=[[0,3.2,0,1.5],[.7,2.7,.3,1.1],[-.6,2.8,-.4,1.15],[.1,4.1,.1,1]],treeG=[leafGeo(TLOB,lite?10:24,.6,1.15,11),leafGeo(TLOB,lite?10:24,.6,1.15,29)],bushG=leafGeo([[0,.55,0,.75],[.4,.45,.2,.5],[-.4,.5,-.25,.55]],lite?20:44,.3,.55,5);let tn=0;
  const tree=(x,z,s)=>{const G=new THREE.Group();put(cyl(.16,2.2,M.trunk,8),0,1.1,0,G);TLOB.slice(1).forEach(([a,b,c])=>{const br=cyl(.05,1,M.trunk,6),d0=V(a,b-2,c),len=d0.length();br.scale.y=len;br.position.set(a/2,2+(b-2)/2,c/2);br.quaternion.setFromUnitVectors(V(0,1,0),d0.normalize());G.add(br)});const lf=new THREE.Mesh(treeG[tn%2],tn++%2?M.leaf2:M.leaf);lf.castShadow=lf.receiveShadow=true;lf.customDepthMaterial=leafDep;G.add(lf);G.position.set(x,0,z);G.rotation.y=tn*1.7;G.scale.setScalar(s);G.userData.s=s;site.add(G);return G};
  [[-9.5,9.5,1.25,4],[11,-7,1.4,4.4],[-12,-8,1.1,4.8],[9.5,11,.85,5.2]].forEach(([x,z,s,t0])=>{const g=tree(x,z,s);A(BT[5]+t0,BT[5]+t0+1,k=>{g.visible=k>0;g.scale.setScalar(Math.max(.001,pop(k)*s))})});
  const bushes=new THREE.Group();[[-6.5,6.2,.7],[-7.4,4.6,.55],[6.8,5.6,.6],[-5.2,-6.2,.65],[3.5,-6,.5]].forEach(([x,z,r],i)=>{const sp=new THREE.Mesh(bushG,i%2?M.leaf:M.leaf2);sp.castShadow=sp.receiveShadow=true;sp.customDepthMaterial=leafDep;sp.scale.setScalar(r*1.5);sp.rotation.y=i*2.1;put(sp,x,0,z,bushes)});site.add(bushes);popIn(bushes,BT[5]+5.4,1);
  A(BT[5]+5.5,BT[5]+9,k=>{M.glass.emissiveIntensity=ss(k)*.1;sun.intensity=2.0-ss(k)*.7;sun.color.setRGB(1,.94-ss(k)*.1,.85-ss(k)*.22)});
  // ---- Menschen: Monteure auf der Baustelle, am Ende die Familie; Photovoltaik auf dem Dach
  Object.assign(M,{vest:S({color:0xf26a1b,roughness:.8}),skin:S({color:0xd9a77e,roughness:.8}),jeans:S({color:0x2f3f55,roughness:.9}),helm:S({color:0xf4f4f0,roughness:.4}),shirt:S({color:0x3d6e9c,roughness:.9}),dress:S({color:0xb8463c,roughness:.9}),pvm:S({map:T.pv(),roughness:.25,metalness:.4})});['vest','skin','jeans','helm','shirt','dress'].forEach(k=>{M[k].color.convertSRGBToLinear();M[k].envMapIntensity=.4});
  const person=(top,helmet,sc=1)=>{const G=new THREE.Group();[-1,1].forEach(s=>{put(ubox(.15,.82,.17,M.jeans),s*.09,.41,0,G);const a=put(ubox(.1,.6,.12,top),s*.26,1.12,0,G);a.rotation.z=s*.12});put(ubox(.4,.62,.24,top),0,1.13,0,G);const hd=new THREE.Mesh(new THREE.SphereGeometry(.125,14,10),M.skin);hd.castShadow=true;put(hd,0,1.6,0,G);const cap=new THREE.Mesh(new THREE.SphereGeometry(helmet?.15:.135,14,8,0,6.3,0,helmet?1.6:1.75),helmet?M.helm:M.dark);cap.castShadow=true;put(cap,0,1.62,helmet?0:-.015,G);G.scale.setScalar(sc);site.add(G);return G};
  const crew=[[-10.6,8.3],[-7.6,2.4],[7.9,-2.2],[-9.8,-3.2]].map(([x,z],i)=>{const g=person(M.vest,true);g.position.set(x,0,z);A(5.3+i*.25,6.1+i*.25,k=>{if(!g.userData.off){g.visible=k>0;g.scale.setScalar(Math.max(.001,pop(k)))}});A(BT[5]+.3,BT[5]+1.3,k=>{g.userData.off=k>0;if(k>0){g.visible=k<1;g.scale.setScalar(Math.max(.001,1-ss(k)))}});return g});
  [[4.4,7.6,M.shirt,1],[5.2,7.9,M.dress,.95],[4.9,6.9,M.amber,.58]].forEach(([x,z,m,sc],i)=>{const g=person(m,false,sc);g.position.set(x,0,z);g.rotation.y=Math.atan2(-x,-z);A(BT[5]+6.4+i*.25,BT[5]+7.3+i*.25,k=>{g.visible=k>0;g.scale.setScalar(Math.max(.001,pop(k)*sc))})});
  const pvG=new THREE.Group();{const off=.37,zc=ZE*.45;pvG.position.set(0,Y1-zc*TA+CA*off,zc+SA*off);pvG.rotation.x=AA;for(let i=0;i<5;i++)for(let j=0;j<2;j++)put(ubox(1.0,.04,1.62,M.pvm),-2.1+i*1.05,0,-.84+j*1.68,pvG);site.add(pvG);popIn(pvG,BT[5]+4.6,.9)}
  // ---- Schluss: die Modellplatte wächst in die Landschaft – Wiesen, Hügel, Wald, Himmel
  const land=new THREE.Group();land.visible=false;site.add(land);scene.fog=new THREE.Fog(0xe2e9ee,90,380);
  const landTex=new THREE.CanvasTexture(T.grass().image);landTex.wrapS=landTex.wrapT=THREE.RepeatWrapping;landTex.repeat.set(97,97);landTex.encoding=THREE.sRGBEncoding;landTex.anisotropy=8;
  M.land=S({map:landTex,color:0xb4c2a0,vertexColors:true,roughness:1,transparent:true,opacity:0});M.land.color.convertSRGBToLinear();M.land.envMapIntensity=.4;
  const skyM=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,transparent:true,uniforms:{op:{value:0},tm:{value:0}},vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'precision highp float;uniform float op,tm;varying vec3 p;float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}float fbm(vec2 q){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(q);q=q*2.03+vec2(1.7,9.2);a*=.5;}return s;}void main(){vec3 d=normalize(p);float y=clamp(d.y,-.05,1.);vec3 bot=vec3(.93,.9,.84),mid=vec3(.62,.76,.9),top=vec3(.25,.47,.77);vec3 c=y<.2?mix(bot,mid,max(y,0.)/.2):mix(mid,top,pow((y-.2)/.8,.7));if(d.y>.02){vec2 q=d.xz/(d.y+.14)*1.3;float f=smoothstep(.5,.8,fbm(q+vec2(3.1+tm*.012,1.7+tm*.004)));c=mix(c,vec3(1.,.97,.93),f*smoothstep(.02,.22,d.y)*.8);}gl_FragColor=vec4(c,op);}'});
  const skyS=new THREE.Mesh(new THREE.SphereGeometry(270,32,16),skyM);skyS.frustumCulled=false;land.add(skyS);
  const forest=new THREE.Group();land.add(forest);
  {const vn=(x,z)=>{const xi=Math.floor(x),zi=Math.floor(z),fx=x-xi,fz=z-zi,hq=(a,b)=>{const q=Math.sin(a*127.1+b*311.7)*43758.5453;return q-Math.floor(q)},u=fx*fx*(3-2*fx),v=fz*fz*(3-2*fz);return(hq(xi,zi)*(1-u)+hq(xi+1,zi)*u)*(1-v)+(hq(xi,zi+1)*(1-u)+hq(xi+1,zi+1)*u)*v},hill=(x,z)=>{const r=Math.hypot(x,z),k=cl((r-34)/70),q=k*k*(3-2*k);return q*(2.5+7.5*vn(x*.022+3,z*.022+9)+2.5*vn(x*.07,z*.07))};
    const gg=new THREE.PlaneGeometry(460,460,92,92);gg.rotateX(-Math.PI/2);const gp=gg.attributes.position,col=new Float32Array(gp.count*3);for(let i=0;i<gp.count;i++){const x=gp.getX(i),z=gp.getZ(i),r=Math.hypot(x,z),y=hill(x,z);gp.setY(i,y-.04);const f=cl((r-24)/20),l=1-f*(.26*(1-vn(x*.05+11,z*.05+5))),fd=vn(x*.012,z*.012+40)>.6&&y>1.5?f:0;col[i*3]=l*(1+.22*fd);col[i*3+1]=l*(1+.06*fd);col[i*3+2]=l*(1-.3*fd)}gg.setAttribute('color',new THREE.BufferAttribute(col,3));gg.computeVertexNormals();const gm=new THREE.Mesh(gg,M.land);gm.receiveShadow=true;land.add(gm);
    let sd=4711;const R=()=>(sd=sd*16807%2147483647)/2147483647,dm=new THREE.Object3D(),cc=new THREE.Color();
    const scat=(geo,mat,N,place)=>{const im=new THREE.InstancedMesh(geo,mat,N);let k=0,g=0;while(k<N&&g++<N*30){const a=R()*6.283,r=30+R()*140,x=Math.cos(a)*r,z=Math.sin(a)*r;if(!place(x,z,r))continue;dm.rotation.y=R()*6;dm.updateMatrix();im.setMatrixAt(k,dm.matrix);im.setColorAt(k,cc);k++}im.count=k;im.frustumCulled=false;forest.add(im);return im};
    scat(firGeoG(9),S({map:T.needle(),alphaTest:.35,vertexColors:true,roughness:.9,envMapIntensity:.2}),lite?120:coarse?220:360,(x,z,r)=>{if(r<50||vn(x*.03+20,z*.03)<.45)return false;const s=8+R()*7;dm.position.set(x,hill(x,z)-.2,z);dm.scale.set(s*.95,s,s*.95);cc.setHSL(.27+R()*.07,.22,.62+R()*.3).convertSRGBToLinear();return true});
    const far=[];scat(treeG[0],M.leaf,lite?24:70,(x,z,r)=>{if(r<27||r>120||vn(x*.04+3,z*.04+8)<.42)return false;const s=1.1+R()*.9;dm.position.set(x,hill(x,z),z);dm.scale.setScalar(s);far.push([x,hill(x,z),z,s]);cc.setHSL(.2+R()*.1,.3,.6+R()*.3).convertSRGBToLinear();return true});
    const tr=new THREE.InstancedMesh(new THREE.CylinderGeometry(.13,.2,1,7),M.trunk,far.length);far.forEach(([x,y,z,s],i)=>{dm.position.set(x,y+1.1*s,z);dm.scale.set(s,2.2*s,s);dm.rotation.y=0;dm.updateMatrix();tr.setMatrixAt(i,dm.matrix)});tr.frustumCulled=false;forest.add(tr)}
  A(BT[5]+1.8,BT[5]+5.6,k=>{land.visible=k>0;const e=ss(k);M.land.opacity=e;skyM.uniforms.op.value=e;if(M.land.transparent!==(k<1)){M.land.transparent=k<1;M.land.needsUpdate=true}const g=Math.max(.001,ss(cl(k*1.5-.35)));forest.scale.set(1,g,1)});
  // ---- Beschriftungen
  const LB=el.querySelector('.b3-labels');LB.innerHTML='';const mk=(txt,cls)=>{const d=document.createElement('span');d.className='b3-lab'+(cls?' '+cls:'');d.textContent=txt;LB.appendChild(d);return d};
  const xl=[[mk('Fassade'),V(2.3,2.7,.15),'fac'],[mk('Fenster ab Werk'),V(.9,.45,.2),'fac'],[mk('Holzrahmen mit Dämmung'),V(2.35,1.95,.1),'core'],[mk('Innenbeplankung'),V(2.35,1.15,-.12),'inner']],liftLab=mk('','lift');
  const pv=new THREE.Vector3();let cw=1,ch=1;
  const proj=(d,v,on)=>{pv.copy(v).project(cam);const vis=on&&pv.z<1;d.style.opacity=vis?1:0;if(vis)d.style.transform=`translate(${((pv.x+1)/2*cw).toFixed(1)}px,${((1-pv.y)/2*ch).toFixed(1)}px)`};
  // ---- Kamera
  const KF=[[0,.78,.66,54,.5,0,0],[5.2,.7,.6,52,.8,0,0],[7.8,.5,.2,21,3,3.2,10,1],[12.4,.72,.22,21,3,3.2,10,1],[15.6,.85,.5,50,2,-2,0],[BT[2],1,.6,50,2.4,-2,0],[BT[3],.35,.48,52,3,-2,0],[BT[3]+9,-.6,.4,52,3.4,-2,0],[BT[3]+17,.45,.4,52,3.8,-2,0],[BT[4],.62,.46,50,4,-1.5,0],[BT[5],.7,.32,46,3.2,0,0],[BT[5]+6,.95,.22,40,3,0,0],[BT[6],1.2,.18,38,2.8,0,0]];
  let yo=0,po=0,drift=0,zo=1,free=false,tFree=0,tNow=0;const pan=new THREE.Vector3(),tgt=new THREE.Vector3();
  function camAt(t){tNow=t;if(free)t=tFree;let i=0;while(i<KF.length-2&&t>KF[i+1][0])i++;const a=KF[i],b=KF[i+1],k=ss(cl((t-a[0])/(b[0]-a[0]))),L=j=>a[j]+(b[j]-a[j])*k;
    const yaw=L(1)+yo+drift,pitch=Math.max(.06,Math.min(1.25,L(2)+po)),asp=cam.aspect,dist=zo*L(3)*(1+((asp<1.5?Math.min(2,1.62/asp):1)-1)*(1-((a[7]||0)+((b[7]||0)-(a[7]||0))*k)*.75)),ty=L(4)+pan.y,txx=pan.x+L(5)+(asp<1.2?1.7*((a[7]||0)+((b[7]||0)-(a[7]||0))*k):0),tz=L(6)+pan.z;tgt.set(txx,ty,tz);
    cam.position.set(txx+Math.sin(yaw)*Math.cos(pitch)*dist,ty+Math.sin(pitch)*dist,tz+Math.cos(yaw)*Math.cos(pitch)*dist);cam.lookAt(txx,ty,tz)}
  dom.style.touchAction='pan-y';let drag=0,lx=0,ly=0,act=false,pinch0=0,zo0=1;const pts=new Map();
  const grab=()=>{if(!free){free=true;tFree=tNow;el.classList.add('b3-free')}};
  dom.addEventListener('contextmenu',e=>e.preventDefault());
  dom.addEventListener('pointerdown',e=>{pts.set(e.pointerId,[e.clientX,e.clientY]);try{dom.setPointerCapture(e.pointerId)}catch(x){}act=true;if(pts.size===1){drag=e.button===2||e.shiftKey?2:1;lx=e.clientX;ly=e.clientY}else if(pts.size===2){drag=0;const[a,b]=[...pts.values()];pinch0=Math.hypot(a[0]-b[0],a[1]-b[1]);zo0=zo}});
  dom.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2){const[a,b]=[...pts.values()],dd=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch0>0&&dd>0){grab();zo=Math.max(.3,Math.min(1.8,zo0*pinch0/dd))}return}if(!drag)return;const dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;if(!dx&&!dy)return;grab();
    if(drag===2){const k=cam.position.distanceTo(tgt)*.0016;cam.updateMatrixWorld();pan.addScaledVector(new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld,0),-dx*k).addScaledVector(new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld,1),dy*k);pan.y=Math.max(-3,Math.min(12,pan.y))}
    else{yo-=dx*.006;if(e.pointerType!=='touch')po=Math.max(-.6,Math.min(.9,po+dy*.004))}});
  const up=e=>{pts.delete(e.pointerId);if(!pts.size){drag=0;pinch0=0}else if(pts.size===1){const[q]=[...pts.values()];lx=q[0];ly=q[1];drag=1;pinch0=0}};dom.addEventListener('pointerup',up);dom.addEventListener('pointercancel',up);
  dom.addEventListener('pointerleave',()=>{if(!pts.size)act=false});
  dom.addEventListener('wheel',e=>{if(!act&&!e.ctrlKey)return;e.preventDefault();grab();zo=Math.max(.3,Math.min(1.8,zo*(1+e.deltaY*.0012)))},{passive:false});
  function resetCam(){free=false;yo=po=0;zo=1;pan.set(0,0,0);el.classList.remove('b3-free')}
  let post=(!lite&&!coarse)?mkAO(renderer):null,wT=0,wS=0,wN=0,wStep=0;const pinQ=/[?&]q=high/.test(location.search);
  function size(){const r=el.getBoundingClientRect();cw=Math.max(1,r.width);ch=Math.max(1,r.height);renderer.setSize(cw,ch,false);cam.aspect=cw/ch;cam.updateProjectionMatrix();if(post){const sz=renderer.getDrawingBufferSize(new THREE.Vector2());post.size(sz.x,sz.y)}}
  function watch(){const now=performance.now();if(wT){const d=now-wT;if(d<400){wS+=d;wN++}}wT=now;if(wN>=45){const avg=wS/wN;wS=0;wN=0;if(avg>40){wStep++;if(wStep===1){if(post){post.dispose();post=null}renderer.setPixelRatio(Math.min(1.25,devicePixelRatio));size()}else{renderer.setPixelRatio(1);sun.shadow.mapSize.set(1024,1024);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}size()}}else wStep=9}}
  const ro=new ResizeObserver(size);ro.observe(el);size();
  // ---- Bild für Zeitpunkt t
  const hp=V(0,0,0),hq=V(0,0,0),w1=V(0,0,0),w2=V(0,0,0),IDLE=V(-7,11,-1),TRH=V(TR.x,TR.y+4.2,TR.z);
  function lit(){const gl=renderer.getContext(),px=new Uint8Array(4);let sum=0;[[.5,.3],[.35,.25],[.65,.25],[.5,.45]].forEach(([x,y])=>{gl.readPixels(Math.floor(dom.width*x),Math.floor(dom.height*y),1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);sum+=px[0]+px[1]+px[2]});return sum>40}
  function fail(){if(dead)return;dispose();setTimeout(()=>opt.onFail&&opt.onFail())}
  dom.addEventListener('webglcontextlost',e=>{e.preventDefault();fail()});
  function frame(t,dt){if(dead)return;
    anims.forEach(([a,b,fn])=>fn(cl((t-a)/(b-a))));
    let act=null,prev=null,next=null;lifts.forEach(l=>{if(poseLift(l,t))act=l;const end=l.first?15.2:l.t0+l.dur,st=l.first?E0:l.t0;if(t>=end&&(!prev||end>prev.e))prev={l,e:end};if(t<st&&(!next||st<next.s))next={l,s:st}});
    updTruck(t);
    // Haken: am Element, sonst unterwegs zum nächsten
    if(act){hp.copy(act.obj.position);hp.y+=act.hh+1.5}
    else{const from=prev?hq.copy(prev.l.pos).setY(prev.l.pos.y+prev.l.hh+1.5):IDLE;if(next){const g=prev?cl((t-prev.e)/(next.s-prev.e)):cl((t-4.6)/(next.s-4.6)),k=ss(g);hp.lerpVectors(from,TRH,k);hp.y+=Math.sin(Math.PI*g)*3.5;if(g>.85)hp.y+=(TR.y+(next.l.hh||2.8)+1.5-TRH.y)*ss((g-.85)/.15)}else hp.lerpVectors(from,IDLE,ss(cl((t-(prev?prev.e:0))/2)))}
    hook.position.copy(hp);crew.forEach(g=>{if(g.visible)g.rotation.y=Math.atan2(hp.x-g.position.x,hp.z-g.position.z)});skyM.uniforms.tm.value=performance.now()/1000;const dx=hp.x-CP.x,dz=hp.z-(CP.z),yaw=Math.atan2(dx,dz);turret.rotation.y=yaw;const bx=CP.x+Math.sin(yaw)*-.6,bz=CP.z+Math.cos(yaw)*-.6,hor=Math.hypot(hp.x-bx,hp.z-bz),ver=TY-3.05;boom.rotation.x=-Math.atan2(ver,hor);b2.scale.z=Math.hypot(hor,ver);{const a=boom.rotation.x,ca=Math.cos(a),sa=Math.sin(a);ramB.set(0,1.25-.42*ca-4.2*sa,-.6-.42*sa+4.2*ca);ramD.subVectors(ramB,ramA);const rl=ramD.length();ram.position.copy(ramA).addScaledVector(ramD,.5);ram.scale.y=rl;ram.quaternion.setFromUnitVectors(UPY,ramD.normalize())}
    const cl2=TY-hp.y;cable.position.set(hp.x,hp.y+cl2/2,hp.z);cable.scale.y=Math.max(.01,cl2);
    sling.visible=!!act&&hook.visible;if(act){const o=act.obj;o.updateMatrixWorld();w1.copy(o.userData.anch[0]);w2.copy(o.userData.anch[1]);o.localToWorld(w1);o.localToWorld(w2);site.worldToLocal(w1);site.worldToLocal(w2);const p=slg.attributes.position;p.setXYZ(0,hp.x,hp.y-.2,hp.z);p.setXYZ(1,w1.x,w1.y,w1.z);p.setXYZ(2,hp.x,hp.y-.2,hp.z);p.setXYZ(3,w2.x,w2.y,w2.z);p.needsUpdate=true}
    if(t>=BT[6]-.01&&!drag)drift+=dt*.05;
    camAt(t);cam.updateMatrixWorld();
    const o0=p0.obj;o0.updateMatrixWorld();xl.forEach(([d,v,layer])=>{w1.copy(v);o0.userData[layer].localToWorld(w1);proj(d,w1,expl>.75)});
    if(act&&!(act.first&&expl>.3)){if(liftLab.textContent!==act.name)liftLab.textContent=act.name;w1.copy(hp);w1.y+=1.1;proj(liftLab,w1,true)}else liftLab.style.opacity=0;
    try{if(post)post.render(scene,cam);else renderer.render(scene,cam)}catch(e){if(post){post=null;return}fail();return}
    if(ok&&!pinQ&&wStep<2)watch();
    if(!ok&&++frames===3){if(lit()){ok=true;opt.onReady&&opt.onReady()}else fail()}}
  function dispose(){if(dead)return;dead=true;ro.disconnect();scene.traverse(o=>{if(o.geometry)o.geometry.dispose()});tiles.forEach(o=>o.m.material.dispose());grassTex.dispose();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}dom.remove();LB.innerHTML=''}
  return{frame,dispose,resetCam};
}

/* ---------- 3D KONFIGURATOR ---------- */
const facCol={laerche:0xb98a55,weiss:0xe6e2d8,anthrazit:0x3a3f42};
function dims(){const A=cfg.model==='bung'?cfg.size:cfg.size/2;const w=Math.sqrt(A*1.3),d=A/w;return{w,d}}
function initKonfig(){
  const box=$('[data-konfig]');
  const sizes=()=>cfg.model==='efh'?[116,139,164]:[95,105];
  if(!sizes().includes(cfg.size))cfg.size=sizes()[1]||sizes()[0];
  const save=()=>{try{const {touched,...c}=cfg;localStorage.setItem('ebCfg',JSON.stringify(c))}catch(e){}};
  function renderSizes(){$('[data-sizes]',box).innerHTML=sizes().map(s=>`<button type="button" aria-pressed="${cfg.size===s}" data-v="${s}">${s} m²</button>`).join('');$$('[data-sizes] button',box).forEach(b=>b.onclick=()=>{cfg.touched=true;cfg.size=+b.dataset.v;update()})}
  const BOOL={voll:1,keller:1};
  function update(){
    if(!sizes().includes(cfg.size))cfg.size=sizes()[1]||sizes()[0];
    renderSizes();
    $$('.seg[data-key]',box).forEach(s=>{const k=s.dataset.key;if(k==='size')return;$$('button',s).forEach(b=>b.setAttribute('aria-pressed',k==='ex'?String(cfg.ex.includes(b.dataset.v)):String(cfg[k])===b.dataset.v))});
    const efh=cfg.model==='efh',steil=cfg.roof!=='flach';const vis={efh,steil,efhsteil:efh&&steil,gaube:exOk('gaube'),dff:exOk('dff'),holz:isHolz()};
    $$('[data-only]',box).forEach(el=>{el.hidden=!vis[el.dataset.only]});
    const s=shape(),f=n=>n.toFixed(1).replace('.',',');$('[data-ro=w]',box).textContent=f(s.w);$('[data-ro=d]',box).textContent=f(s.d);$('[data-ro=e]',box).textContent=s.bung?'1':(steil&&!cfg.voll?'1½':'2');$('[data-ro=h]',box).textContent=f(s.top);
    const ex=exList(),KG={1:[efh?'Einfamilienhaus':'Bungalow',cfg.size+' m²',efh&&steil?(cfg.voll?'Vollgeschoß':'Kniestock'):'',cfg.keller?'Keller':'Bodenplatte','Garten nach '+ausrName[cfg.ausr]],2:[roofName[cfg.roof],steil?'ca. '+s.deg+'°':'',steil?dachName[cfg.dach]:'',ex.filter(x=>['pv','gaube','dff'].includes(x)).map(x=>exName[x]).join(', ')],3:[facName[cfg.fac],'Fenster '+fensterName[cfg.fenster].toLowerCase(),cfg.schutz!=='keiner'?schutzName[cfg.schutz]:'','Tür '+tuerName[cfg.tuer].toLowerCase()],4:[terrName[cfg.terr],cfg.stell!=='keiner'?stellName[cfg.stell]:'',zaunName[cfg.zaun]]};
    $$('[data-kgs]',box).forEach(e=>e.textContent=KG[e.dataset.kgs].filter(Boolean).join(' · '));
    const ks=$('[data-ksum]',box);if(ks)ks.innerHTML=cfgRows().map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('');
    $$('.cfgField').forEach(i=>i.value=cfgText());const bd=$('#vBadge');if(bd)bd.textContent=`${cfg.model==='efh'?'Einfamilienhaus':'Bungalow'} ${cfg.size} m²`;const ph=$('#viewer .v-ph');if(ph){const pk=`rd_${cfg.model}_${cfg.roof}`;if(im(pk)){ph.removeAttribute('srcset');ph.removeAttribute('sizes');ph.src=imx(pk)}}const rr=$('#refRender');if(rr){const key=`rd_${cfg.model}_${cfg.roof}`;$('#refThumb').hidden=!im(key);if(im(key))rr.src=im(key);$('#refThumb').onclick=()=>lbOpen([key],0)}
    save();three&&three.rebuild();
  }
  $$('.seg[data-key]',box).forEach(s=>{const k=s.dataset.key;if(k==='size')return;$$('button',s).forEach(b=>b.onclick=()=>{cfg.touched=true;const v=b.dataset.v;if(k==='ex'){cfg.ex=cfg.ex.includes(v)?cfg.ex.filter(x=>x!==v):cfg.ex.concat(v)}else cfg[k]=BOOL[k]?v==='true':v;update();$$('[data-pre]',box).forEach(x=>x.setAttribute('aria-pressed','false'));if(three&&three.focus&&(k!=='ex'||cfg.ex.includes(v)))three.focus(k,v)})});
  $$('[data-next]',box).forEach(b=>b.onclick=e=>{const dt=b.closest('details'),nx=dt.nextElementSibling;dt.open=false;if(nx&&nx.tagName==='DETAILS'){nx.open=true;const off=matchMedia('(max-width:900px)').matches?($('#viewer').getBoundingClientRect().height+80):110;scrollTo({top:scrollY+nx.getBoundingClientRect().top-off,behavior:reduce?'auto':'smooth'});if(e.detail===0)$('summary',nx).focus({preventScroll:true})}});
  const cp=$('[data-kcopy]',box);if(cp)cp.onclick=()=>{let t=cfgText().replace('Konfiguration: ','Meine Esterbauer-Konfiguration\n').split(' · ').join('\n');if(LIVE){const {touched,...c}=cfg;t+='\n'+location.origin+'/konfigurator?k='+btoa(unescape(encodeURIComponent(JSON.stringify(c))))}const ok=()=>{cp.textContent='Kopiert';setTimeout(()=>cp.textContent='Zusammenfassung kopieren',2200)};try{navigator.clipboard.writeText(t).then(ok,()=>say('Kopieren nicht möglich'))}catch(e){say('Kopieren nicht möglich')}};
  let three=null;const vw=$('#viewer');
  const giveUp=why=>{three=null;vw.classList.add('v-fail');const l=vw.querySelector('.v-load');if(l)l.textContent='3D-Ansicht auf diesem Gerät nicht verfügbar · Ansicht aus dem Projektfolder'+(document.body.classList.contains('notes')?' ('+why+')':'');console.warn('3D nicht verfügbar:',why)};
  const start=lite=>{if(!vw.isConnected)return;try{three=initThree(vw,{lite,onReady:()=>vw.classList.add('v-ready'),onFail:why=>{three=null;if(!lite)start(true);else giveUp(why)}})}catch(e){three=null;if(!lite)start(true);else giveUp('init')}};
  whenNear(vw,()=>loadThree().then(()=>start(false)).catch(()=>giveUp('laden')));
  $$('[data-view]').forEach(b=>b.onclick=()=>{three&&three.view(b.dataset.view);$$('[data-view]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  $$('[data-pre]',box).forEach(b=>b.onclick=()=>{const pr=PRESETS[b.dataset.pre];if(!pr)return;Object.assign(cfg,JSON.parse(JSON.stringify(CFGDEF)),{ausr:cfg.ausr,keller:cfg.keller},JSON.parse(JSON.stringify(pr.c)));cfg.touched=true;cfgClean();update();$$('[data-pre]',box).forEach(x=>x.setAttribute('aria-pressed',x===b));if(three){three.view('ecke');$$('[data-view]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.view==='ecke'))}});
  const sl=$('[data-sun]',vw);if(sl)sl.oninput=()=>three&&three.setTime(+sl.value);
  const vt=n=>$(`[data-vt=${n}]`,vw),bD=vt('dims'),bF=vt('full'),bS=vt('shot');
  if(bD)bD.onclick=()=>{const on=bD.getAttribute('aria-pressed')!=='true';bD.setAttribute('aria-pressed',on);three&&three.dims(on)};
  if(bF){const setFull=on=>{vw.classList.toggle('v-full',on);bF.setAttribute('aria-pressed',on);bF.setAttribute('aria-label',on?'Vollbild schließen':'Vollbild');bF.title=on?'Vollbild schließen':'Vollbild';document.body.style.overflow=on?'hidden':'';document.body.classList.toggle('vfull',on);dispatchEvent(new Event('resize'))};bF.onclick=()=>setFull(!vw.classList.contains('v-full'));const esc=e=>{if(e.key==='Escape'&&vw.classList.contains('v-full'))setFull(false)};addEventListener('keydown',esc);cleanup.push(()=>{removeEventListener('keydown',esc);document.body.style.overflow='';document.body.classList.remove('vfull')})}
  if(bS&&LIVE){bS.hidden=false;bS.onclick=()=>{if(!three)return;try{const a=document.createElement('a');a.href=three.shot(`${cfg.model==='efh'?'Einfamilienhaus':'Bungalow'} ${cfg.size} m² · ${roofName[cfg.roof]} · ${facName[cfg.fac]}`);a.download='esterbauer-konfiguration.jpg';document.body.appendChild(a);a.click();a.remove();say('Bild gespeichert')}catch(e){say('Bild konnte nicht gespeichert werden')}}}
  update();
}
/* ---------- 3D KONFIGURATOR v2/* ---------- 3D KONFIGURATOR v2 (realistisch, nach Esterbauer-Projektfoldern) ---------- */
const TEX={};
function canvasTex(key,w,h,draw,rep){if(TEX[key])return TEX[key];const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rep)t.repeat.set(rep[0],rep[1]);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;TEX[key]=t;return t}
function nrmTex(key,w,h,draw,rep,str=2){if(TEX[key])return TEX[key];const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');draw(x,w,h);const src=x.getImageData(0,0,w,h).data,out=x.createImageData(w,h),H=(i,j)=>src[(((j+h)%h)*w+((i+w)%w))*4]/255;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const dx=(H(i+1,j)-H(i-1,j))*str,dy=(H(i,j+1)-H(i,j-1))*str,l=1/Math.hypot(dx,dy,1),o=(j*w+i)*4;out.data[o]=(-dx*l*.5+.5)*255;out.data[o+1]=(dy*l*.5+.5)*255;out.data[o+2]=(l*.5+.5)*255;out.data[o+3]=255}x.putImageData(out,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rep)t.repeat.set(rep[0],rep[1]);t.anisotropy=8;TEX[key]=t;return t}
function noise(ctx,w,h,base,amp,n){ctx.fillStyle=base;ctx.fillRect(0,0,w,h);for(let i=0;i<n;i++){ctx.fillStyle=`rgba(0,0,0,${Math.random()*amp})`;ctx.fillRect(Math.random()*w,Math.random()*h,2,2);ctx.fillStyle=`rgba(255,255,255,${Math.random()*amp})`;ctx.fillRect(Math.random()*w,Math.random()*h,2,2)}}
const T={
 plaster:()=>canvasTex('plaster',256,256,(c,w,h)=>noise(c,w,h,'#ffffff',.08,6000),[4,4]),
 plasterBump:()=>canvasTex('plasterB',256,256,(c,w,h)=>noise(c,w,h,'#808080',.35,9000),[4,4]),
 larch:()=>canvasTex('larch',512,512,(c,w,h)=>{c.fillStyle='#b8894f';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=24){const l=190+Math.random()*40;c.fillStyle=`rgb(${l},${l*.72|0},${l*.42|0})`;c.fillRect(x+1,0,22,h);for(let k=0;k<30;k++){c.fillStyle=`rgba(80,50,20,${Math.random()*.15})`;c.fillRect(x+2+Math.random()*20,Math.random()*h,1,40+Math.random()*120)}c.fillStyle='rgba(40,25,10,.7)';c.fillRect(x,0,1.5,h)}},[3,1]),
 anth:()=>canvasTex('anth',256,256,(c,w,h)=>{c.fillStyle='#2f3335';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=16){c.fillStyle='#3c4143';c.fillRect(0,y+1,w,12);c.fillStyle='#1c1f21';c.fillRect(0,y+13,w,3)}},[2,3]),
 grey:()=>canvasTex('grey',256,256,(c,w,h)=>noise(c,w,h,'#a9a8a3',.07,6000),[4,4]),
 tiles:(k='anthrazit')=>{const B={anthrazit:[42,3,5],rot:[128,-66,-86],grau:[105,3,8]}[k]||[42,3,5];return canvasTex('tiles2_'+k,512,512,(c,w,h)=>{for(let r=0;r<8;r++)for(let q=-1;q<8;q++){const o=r%2?32:0,x=q*64+o,y=r*64,l=B[0]+Math.random()*16-8;c.fillStyle=`rgb(${l|0},${Math.max(0,l+B[1])|0},${Math.max(0,l+B[2])|0})`;c.fillRect(x,y,64,64);const g=c.createLinearGradient(0,y,0,y+64);g.addColorStop(0,'rgba(0,0,0,.5)');g.addColorStop(.16,'rgba(0,0,0,.12)');g.addColorStop(.8,'rgba(255,255,255,.04)');g.addColorStop(1,'rgba(255,255,255,.09)');c.fillStyle=g;c.fillRect(x,y,64,64);c.fillStyle='rgba(0,0,0,.4)';c.fillRect(x,y,1.5,64);for(let k2=0;k2<5;k2++){c.fillStyle=`rgba(${Math.random()<.5?'0,0,0':'255,255,255'},${Math.random()*.07})`;c.fillRect(x+Math.random()*60,y,2+Math.random()*4,64)}}},[1,1])},
 tilesN:()=>nrmTex('tilesN',512,512,(c,w,h)=>{const im=c.createImageData(w,h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const r=j>>6,yy=(j&63)/64,xx=((i+(r%2?32:0))&63)/64,v=(.25+.75*yy)*(.8+.2*Math.sin(Math.PI*xx))*(xx<.03?.6:1)*255,o=(j*w+i)*4;im.data[o]=im.data[o+1]=im.data[o+2]=v;im.data[o+3]=255}c.putImageData(im,0,0)},[1,1],3),
 blech:()=>canvasTex('blech',256,256,(c,w,h)=>{c.fillStyle='#3d4143';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=32){c.fillStyle='#565b5e';c.fillRect(x,0,4,h);c.fillStyle='#2b2e30';c.fillRect(x+4,0,2,h)}},[1,1]),
 pv:()=>canvasTex('pv',128,256,(c,w,h)=>{c.fillStyle='#16233a';c.fillRect(0,0,w,h);c.strokeStyle='#5c6f8c';c.lineWidth=2;for(let x=0;x<=w;x+=w/4){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}for(let y=0;y<=h;y+=h/8){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}c.strokeStyle='#cfd5dc';c.lineWidth=5;c.strokeRect(0,0,w,h)}),
 deck:()=>canvasTex('deck',512,256,(c,w,h)=>{c.fillStyle='#9a7752';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=18){const l=150+Math.random()*30;c.fillStyle=`rgb(${l},${l*.75|0},${l*.5|0})`;c.fillRect(0,y+1,w,15);c.fillStyle='rgba(30,20,10,.6)';c.fillRect(0,y+16,w,2)}},[2,3]),
 grass:()=>canvasTex('grass',512,512,(c,w,h)=>{c.fillStyle='#4f7d34';c.fillRect(0,0,w,h);for(let i=0;i<9000;i++){const g=90+Math.random()*90;c.fillStyle=`rgba(${g*.45|0},${g},${g*.3|0},.6)`;c.fillRect(Math.random()*w,Math.random()*h,1.5,3+Math.random()*5)}},[40,40]),
 asphalt:()=>canvasTex('asph',256,256,(c,w,h)=>noise(c,w,h,'#5a5b5c',.18,7000),[10,10]),
 boards:(key,horiz,grey)=>canvasTex(key+'2',512,512,(c,w,h)=>{c.fillStyle=grey?'#8f8a82':'#b8894f';c.fillRect(0,0,w,h);const Q=(a,b,ww,hh)=>horiz?c.fillRect(b,a,hh,ww):c.fillRect(a,b,ww,hh);for(let p=0;p<512;p+=32){const l=(grey?128:178)+Math.random()*(grey?34:44);c.fillStyle=grey?`rgb(${l|0},${l*.97|0},${l*.92|0})`:`rgb(${l|0},${l*.7|0},${l*.4|0})`;Q(p+1,0,30,512);for(let k=0;k<46;k++){c.fillStyle=`rgba(${grey?'40,40,40':'80,48,18'},${Math.random()*.16})`;Q(p+2+Math.random()*27,Math.random()*512,1,50+Math.random()*160)}for(let k=0;k<2;k++)if(Math.random()<.55){const kx=p+8+Math.random()*16,ky=Math.random()*512;c.fillStyle=grey?'rgba(50,48,44,.55)':'rgba(84,48,20,.6)';c.beginPath();horiz?c.ellipse(ky,kx,5,3,0,0,7):c.ellipse(kx,ky,3,5,0,0,7);c.fill()}if(Math.random()<.6){c.fillStyle='rgba(20,14,8,.55)';Q(p+1,Math.random()*512,30,1.5)}c.fillStyle=grey?'rgba(25,25,25,.75)':'rgba(34,20,8,.8)';Q(p,0,2,512)}},horiz?[1,3]:[3,1]),
 boardsN:horiz=>nrmTex('boardsN'+(horiz?'h':'v'),512,512,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);for(let p=0;p<512;p+=32){c.fillStyle='#000';horiz?c.fillRect(0,p,512,2):c.fillRect(p,0,2,512);c.fillStyle='#999';if(horiz){c.fillRect(0,p+2,512,2);c.fillRect(0,p+30,512,2)}else{c.fillRect(p+2,0,2,512);c.fillRect(p+30,0,2,512)}}},horiz?[1,3]:[3,1],2.5),
 gravel:()=>canvasTex('gravel',256,256,(c,w,h)=>{c.fillStyle='#8f8b83';c.fillRect(0,0,w,h);for(let i=0;i<2600;i++){const l=95+Math.random()*110;c.fillStyle=`rgb(${l|0},${l*.98|0},${l*.94|0})`;c.beginPath();c.arc(Math.random()*w,Math.random()*h,1+Math.random()*2.2,0,7);c.fill()}},[6,6]),
 stone:()=>canvasTex('stone',256,256,(c,w,h)=>{c.fillStyle='#8e8b85';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=64)for(let x=0;x<w;x+=128){const o=(y/64)%2?64:0,l=148+Math.random()*24;c.fillStyle=`rgb(${l},${l-3|0},${l-8|0})`;c.fillRect(x+o+2,y+2,124,60);if(x+o+128>w)c.fillRect(0,y+2,(x+o+128)%w-2,60)}},[2,3]),
 slat:()=>canvasTex('slat',64,64,(c,w,h)=>{c.fillStyle='#ffffff';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=8){c.fillStyle='rgba(0,0,0,.35)';c.fillRect(0,y+6,w,2);c.fillStyle='rgba(255,255,255,.6)';c.fillRect(0,y,w,1)}},[1,2]),
 hedge:()=>canvasTex('hedge',256,256,(c,w,h)=>{c.fillStyle='#2c5422';c.fillRect(0,0,w,h);for(let i=0;i<5000;i++){const g=70+Math.random()*90;c.fillStyle=`rgba(${g*.4|0},${g|0},${g*.3|0},.7)`;c.beginPath();c.arc(Math.random()*w,Math.random()*h,1+Math.random()*2.5,0,7);c.fill()}},[4,1]),
 gdoor:()=>canvasTex('gdoor',128,128,(c,w,h)=>{c.fillStyle='#ffffff';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=32){c.fillStyle='rgba(0,0,0,.3)';c.fillRect(0,y+30,w,2);c.fillStyle='rgba(0,0,0,.08)';c.fillRect(0,y+14,w,1)}},[1,1]),
 meadow:()=>canvasTex('meadow',512,512,(c,w,h)=>{c.fillStyle='#55793a';c.fillRect(0,0,w,h);for(let i=0;i<14000;i++){const g=70+Math.random()*80;c.fillStyle=`rgba(${g*.62|0},${g|0},${g*.36|0},.55)`;c.fillRect(Math.random()*w,Math.random()*h,1.5,3+Math.random()*6)}for(let i=0;i<260;i++){c.fillStyle=Math.random()<.5?'rgba(235,225,150,.5)':'rgba(240,240,235,.5)';c.fillRect(Math.random()*w,Math.random()*h,2,2)}},[120,120]),
 lawn:()=>canvasTex('lawn',512,512,(c,w,h)=>{for(let b=0;b<8;b++){c.fillStyle=b%2?'#4c7238':'#446a36';c.fillRect(b*64,0,64,h)}for(let i=0;i<16000;i++){const g=80+Math.random()*70;c.fillStyle=`rgba(${g*.5|0},${g|0},${g*.32|0},.5)`;c.fillRect(Math.random()*w,Math.random()*h,1.2,2+Math.random()*4)}},[2,6]),
 room:()=>canvasTex('room',128,128,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a3238');g.addColorStop(1,'#12171a');c.fillStyle=g;c.fillRect(0,0,w,h);[0,108].forEach(x=>{c.fillStyle='rgba(150,146,136,.75)';c.fillRect(x,0,20,h);for(let k=0;k<5;k++){c.fillStyle='rgba(60,58,52,.5)';c.fillRect(x+2+k*4,0,1.5,h)}})},[1,1]),
 roomE:()=>canvasTex('roomE',128,128,(c,w,h)=>{const g=c.createRadialGradient(w*.5,h*.3,4,w*.5,h*.45,w*.8);g.addColorStop(0,'#fff0c8');g.addColorStop(.5,'#f2b96c');g.addColorStop(1,'#a8672c');c.fillStyle=g;c.fillRect(0,0,w,h);[0,108].forEach(x=>{c.fillStyle='rgba(120,70,30,.55)';c.fillRect(x,0,20,h)});c.fillStyle='rgba(60,35,15,.5)';c.fillRect(0,h*.8,w,h*.2)},[1,1]),
 ao:()=>canvasTex('ao',256,256,(c,w,h)=>{c.clearRect(0,0,w,h);c.shadowColor='rgba(0,0,0,.9)';c.shadowBlur=34;c.fillStyle='rgba(0,0,0,.85)';c.fillRect(w/6,h/6,w*2/3,h*2/3)},[1,1]),
 leaf:()=>canvasTex('leaf',256,256,(c,w,h)=>{c.clearRect(0,0,w,h);c.strokeStyle='#3b2c1c';c.lineWidth=2;for(let i=0;i<6;i++){c.beginPath();c.moveTo(w/2,h/2);c.lineTo(w/2+(Math.random()-.5)*w*.8,h/2+(Math.random()-.5)*h*.8);c.stroke()}for(let i=0;i<170;i++){const a=Math.random()*6.283,r=Math.pow(Math.random(),.6)*w*.46,x=w/2+Math.cos(a)*r,y=h/2+Math.sin(a)*r,L=10+Math.random()*9,hu=86+Math.random()*30,li=15+Math.random()*18+(r/w)*22;c.save();c.translate(x,y);c.rotate(Math.random()*6.283);c.fillStyle=`hsl(${hu},${42+Math.random()*18}%,${li}%)`;c.beginPath();c.moveTo(-L,0);c.quadraticCurveTo(0,-L*.6,L,0);c.quadraticCurveTo(0,L*.6,-L,0);c.fill();c.strokeStyle=`hsla(${hu},40%,${li+14}%,.7)`;c.lineWidth=.8;c.beginPath();c.moveTo(-L,0);c.lineTo(L,0);c.stroke();c.restore()}},[1,1]),
 needle:()=>canvasTex('needle',128,256,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#3a2a1c';c.fillRect(0,0,9,h);const X=70;c.lineCap='round';for(let y=h-4;y>6;y-=6){const len=7+44*(y/h);[-1,1].forEach(sd=>{const ex=X+sd*len,ey=y-len*.38;c.strokeStyle=`hsl(${128+Math.random()*22},${30+Math.random()*12}%,${12+Math.random()*10}%)`;c.lineWidth=6.5;c.beginPath();c.moveTo(X,y);c.lineTo(ex,ey);c.stroke();for(let k=0;k<7;k++){const t=Math.random(),px=X+(ex-X)*t,py=y+(ey-y)*t;c.strokeStyle=`hsla(${118+Math.random()*25},38%,${22+Math.random()*14}%,.85)`;c.lineWidth=1.2;c.beginPath();c.moveTo(px,py);c.lineTo(px+(Math.random()-.5)*9,py-3-Math.random()*6);c.stroke()}})}c.strokeStyle='#33291c';c.lineWidth=3;c.beginPath();c.moveTo(X,h);c.lineTo(X,8);c.stroke()},[1,1]),
 bark:()=>canvasTex('bark',64,128,(c,w,h)=>{c.fillStyle='#4b3b2c';c.fillRect(0,0,w,h);for(let i=0;i<90;i++){c.fillStyle=`rgba(${Math.random()<.5?'20,14,8':'120,104,84'},${.15+Math.random()*.3})`;c.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2.5,10+Math.random()*40)}},[2,2]),
 blades:()=>canvasTex('blades',64,64,(c,w,h)=>{c.clearRect(0,0,w,h);for(let i=0;i<16;i++){const x=4+Math.random()*56,t=x+(Math.random()-.5)*16,hh=26+Math.random()*36,g=95+Math.random()*60;c.fillStyle=`rgb(${g*.55|0},${g|0},${g*.36|0})`;c.beginPath();c.moveTo(x-2.2,h);c.quadraticCurveTo(x-1,h-hh*.6,t,h-hh);c.quadraticCurveTo(x+1.5,h-hh*.5,x+2.2,h);c.fill()}},[1,1]),
 pave:()=>canvasTex('pave',256,256,(c,w,h)=>{c.fillStyle='#9d9c98';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=64){for(let x=0;x<w;x+=64){const l=150+Math.random()*25;c.fillStyle=`rgb(${l},${l},${l-3})`;c.fillRect(x+2,y+2,60,60)}}},[8,2])
};
function makeEnv(renderer,cols){const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d');const gr=x.createLinearGradient(0,0,0,128);cols.forEach(([p,col])=>gr.addColorStop(p,col));x.fillStyle=gr;x.fillRect(0,0,256,128);const t=new THREE.CanvasTexture(c);t.mapping=THREE.EquirectangularReflectionMapping;t.encoding=THREE.sRGBEncoding;const pm=new THREE.PMREMGenerator(renderer);const env=pm.fromEquirectangular(t).texture;pm.dispose();t.dispose();return env}
function initThree(el,opt={}){
  if(!window.THREE)return null;const lite=!!opt.lite,coarseQ=matchMedia('(pointer:coarse)').matches,pin=/[?&]q=high/.test(location.search),Q=lite?0:coarseQ&&!pin?1:2;let failed=false;
  let renderer;try{renderer=new THREE.WebGLRenderer({antialias:!lite,alpha:false,powerPreference:'default'})}catch(e){setTimeout(()=>opt.onFail&&opt.onFail('webgl'));return null}
  renderer.setPixelRatio(Math.min(Q===0?1.5:Q===1?1.75:2,devicePixelRatio));renderer.shadowMap.enabled=!lite;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;const EXP=lite?1.05:.96,SUN=2.0,HEMI=lite?1:.6;renderer.toneMappingExposure=EXP;
  el.prepend(renderer.domElement);const vig=document.createElement('i');vig.className='v-vig';renderer.domElement.after(vig);const dimBox=document.createElement('div');dimBox.className='dimlabs';dimBox.hidden=true;vig.after(dimBox);
  const scene=new THREE.Scene();
  // sky
  const skyMat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{top:{value:new THREE.Color(0x3f79c4)},mid:{value:new THREE.Color(0x9cc1e8)},bot:{value:new THREE.Color(0xdfe9f0)},sunC:{value:new THREE.Color(0xfff4e0)},clC:{value:new THREE.Color(0xffffff)},sunD:{value:new THREE.Vector3(.4,.7,.5)},cl:{value:.8},tm:{value:0}},vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'precision highp float;uniform vec3 top,mid,bot,sunC,clC,sunD;uniform float cl,tm;varying vec3 p;float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}float fbm(vec2 q){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(q);q=q*2.03+vec2(1.7,9.2);a*=.5;}return s;}void main(){vec3 d=normalize(p);float y=clamp(d.y,-.05,1.);vec3 c=y<.2?mix(bot,mid,max(y,0.)/.2):mix(mid,top,pow((y-.2)/.8,.7));float sd=max(dot(d,sunD),0.);c+=sunC*(pow(sd,420.)*1.4+pow(sd,26.)*.2+pow(sd,4.)*.07);if(d.y>.02){vec2 q=d.xz/(d.y+.14)*1.3;float f=smoothstep(.5,.8,fbm(q+vec2(3.1+tm*.012,1.7+tm*.004)));c=mix(c,clC,f*smoothstep(.02,.22,d.y)*cl);}gl_FragColor=vec4(c,1.);}'});
  const sky=new THREE.Mesh(new THREE.SphereGeometry(300,32,16),skyMat);scene.add(sky);
  scene.fog=new THREE.Fog(0xdfe9f0,55,330);
  if(!lite){try{scene.environment=makeEnv(renderer,[[0,'#3f6fb0'],[.42,'#b7cde0'],[.5,'#d9e2e6'],[.56,'#4c6b35'],[1,'#2c3f22']])}catch(e){}}
  const hemi=new THREE.HemisphereLight(0xcfe0ff,0x5b5a44,HEMI);scene.add(hemi);
  const sun=new THREE.DirectionalLight(0xfff2e0,SUN);sun.position.set(20,28,14);sun.castShadow=true;sun.shadow.mapSize.set(matchMedia('(pointer:coarse)').matches?1024:2048,matchMedia('(pointer:coarse)').matches?1024:2048);Object.assign(sun.shadow.camera,{left:-27,right:27,top:27,bottom:-27,near:1,far:100});sun.shadow.bias=-.0006;sun.shadow.normalBias=.02;sun.shadow.radius=3;scene.add(sun);
  // ground & surroundings
  const world=new THREE.Group();scene.add(world);
  const vn=(x,z)=>{const xi=Math.floor(x),zi=Math.floor(z),fx=x-xi,fz=z-zi,h=(a,b)=>{const q=Math.sin(a*127.1+b*311.7)*43758.5453;return q-Math.floor(q)},u=fx*fx*(3-2*fx),v=fz*fz*(3-2*fz);return(h(xi,zi)*(1-u)+h(xi+1,zi)*u)*(1-v)+(h(xi,zi+1)*(1-u)+h(xi+1,zi+1)*u)*v};
  const hillH=(x,z)=>{const r=Math.hypot(x,z),k=Math.max(0,Math.min(1,(r-50)/70)),q=k*k*(3-2*k);return q*(2.5+7.5*vn(x*.022+3,z*.022+9)+2.5*vn(x*.07,z*.07))};
  const gGeo=new THREE.PlaneGeometry(520,520,104,104);gGeo.rotateX(-Math.PI/2);{const gp=gGeo.attributes.position,col=new Float32Array(gp.count*3);for(let i=0;i<gp.count;i++){const x=gp.getX(i),z=gp.getZ(i),y=hillH(x,z);gp.setY(i,y);const n1=vn(x*.05+11,z*.05+5),f=vn(x*.012,z*.012+40)>.6&&y>1.5?1:0,l=.74+.26*n1;col[i*3]=l*(f?1.22:.94);col[i*3+1]=l*(f?1.08:1);col[i*3+2]=l*(f?.66:.9)}gGeo.setAttribute('color',new THREE.BufferAttribute(col,3));gGeo.computeVertexNormals()}
  const ground=new THREE.Mesh(gGeo,new THREE.MeshStandardMaterial({map:T.meadow(),vertexColors:true,roughness:1,envMapIntensity:.25}));ground.receiveShadow=true;world.add(ground);
  const lawn=new THREE.Mesh(new THREE.PlaneGeometry(26.6,27.1),new THREE.MeshStandardMaterial({map:T.lawn(),roughness:1,envMapIntensity:.25}));lawn.rotation.x=-Math.PI/2;lawn.position.set(0,.02,2.25);lawn.receiveShadow=true;world.add(lawn);
  const box=(w,h,d,mat,x,y,z,parent=world,shadow=true)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);if(shadow){m.castShadow=true;m.receiveShadow=true}parent.add(m);return m};
  const M={
    wood:new THREE.MeshStandardMaterial({color:0xb28a5a,roughness:.8}),fence:new THREE.MeshStandardMaterial({color:0xc39a63,roughness:.85}),
    leaf:new THREE.MeshStandardMaterial({color:0x2f6b25,roughness:1}),leaf2:new THREE.MeshStandardMaterial({color:0x468a33,roughness:1}),leafD:new THREE.MeshStandardMaterial({color:0x2f5a24,roughness:1}),rose:new THREE.MeshStandardMaterial({color:0xc4324f,roughness:.9}),
    trunk:new THREE.MeshStandardMaterial({map:T.bark(),roughness:1}),lamp:new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xfff2d0,emissiveIntensity:.25,roughness:.4}),
    frame:new THREE.MeshStandardMaterial({color:0x2a2d2f,roughness:.5,metalness:.3}),sill:new THREE.MeshStandardMaterial({color:0xd9d9d6,roughness:.6}),
    glass:new THREE.MeshStandardMaterial({color:0x90a4b0,metalness:lite?.3:1,roughness:.05,transparent:true,opacity:.42,envMapIntensity:1.6,emissive:0x000000}),
    plinth:new THREE.MeshStandardMaterial({color:0x6c6f70,roughness:.9}),roof:new THREE.MeshStandardMaterial({map:T.tiles(),roughness:.85}),pv:new THREE.MeshStandardMaterial({map:T.pv(),roughness:.25,metalness:.4,envMapIntensity:1.2}),pvFrame:new THREE.MeshStandardMaterial({color:0xb9bec4,metalness:.7,roughness:.4}),roofFlat:new THREE.MeshStandardMaterial({color:0x4c4f51,roughness:.95}),
    fascia:new THREE.MeshStandardMaterial({color:0xf4f4f2,roughness:.7}),rafter:new THREE.MeshStandardMaterial({color:0xf1efe9,roughness:.8}),gutter:new THREE.MeshStandardMaterial({color:0x8c9093,metalness:.6,roughness:.35}),
    deck:new THREE.MeshStandardMaterial({map:T.deck(),roughness:.85}),door:new THREE.MeshStandardMaterial({color:0x5a3d28,roughness:.6}),chimney:new THREE.MeshStandardMaterial({color:0x8d8d89,roughness:.9}),
    asphalt:new THREE.MeshStandardMaterial({map:T.asphalt(),roughness:1}),pave:new THREE.MeshStandardMaterial({map:T.pave(),color:0xcfcdc8,roughness:.95}),car:new THREE.MeshPhysicalMaterial({color:0x8b1e2d,roughness:.38,metalness:.55,clearcoat:1,clearcoatRoughness:.08}),carG:new THREE.MeshStandardMaterial({color:0x11161a,roughness:.1,metalness:.7}),tyre:new THREE.MeshStandardMaterial({color:0x1a1a1a,roughness:.9})
  };
  // street + sidewalk (front = +z)
  box(96,.06,2.4,M.pave,0,.03,17,world,false).receiveShadow=true;box(96,.06,7,M.asphalt,0,.0,22,world,false).receiveShadow=true;box(96,.1,.14,M.plinth,0,.05,18.27,world,false);box(96,.06,1.6,M.pave,0,.03,26.3,world,false).receiveShadow=true;
  // fence around plot 26 x 22
  const lamps=[];
  function carMesh(mat){const G=new THREE.Group(),S=pts=>{const s=new THREE.Shape();pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();return s};
    const body=new THREE.Mesh(new THREE.ExtrudeGeometry(S([[-2.1,.3],[-2.14,.72],[-1.96,.9],[-1.0,1.0],[-.45,1.43],[.95,1.46],[1.72,1.08],[2.08,1.0],[2.14,.62],[2.1,.3]]),{depth:1.56,bevelEnabled:true,bevelThickness:.08,bevelSize:.06,bevelSegments:2,curveSegments:1}),mat);body.position.z=-.78;body.castShadow=true;G.add(body);
    const gh=new THREE.Mesh(new THREE.ExtrudeGeometry(S([[-1.0,1.03],[-.46,1.455],[.95,1.485],[1.7,1.1]]),{depth:1.74,bevelEnabled:false}),M.carG);gh.position.z=-.87;G.add(gh);
    box(1.3,.03,1.52,mat,.25,1.49,0,G,false);
    [[-1.32,1],[1.3,1],[-1.32,-1],[1.3,-1]].forEach(([x,s])=>{const wh=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.22,18),M.tyre);wh.rotation.x=Math.PI/2;wh.position.set(x,.34,s*.76);wh.castShadow=true;G.add(wh);const rim=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.02,12),M.steel);rim.rotation.x=Math.PI/2;rim.position.set(x,.34,s*.875);G.add(rim)});
    box(.04,.13,1.3,M.lamp,-2.2,.74,0,G,false);box(.04,.1,1.4,M.rose,2.2,.82,0,G,false);box(.08,.4,1.76,mat,.22,1.25,0,G,false);[-1,1].forEach(sd=>box(.14,.1,.18,mat,-.8,1.1,sd*.95,G,false));box(4.1,.14,1.76,M.tyre,0,.36,0,G,false);box(.02,.11,.48,M.sill,-2.23,.5,0,G,false);box(.02,.11,.48,M.sill,2.23,.55,0,G,false);return G}
  function buildWorld(){
    const R=(s=>()=>(s=s*16807%2147483647)/2147483647)(90210);
    const up=V3(0,1,0),leafT=T.leaf(),needT=T.needle();
    const QG=()=>{const P=[],N=[],C=[],U=[],I=[];return{add(a,b,c,d,n,cols,uv=[0,0,1,1]){const i=P.length/3;[a,b,c,d].forEach((p,k)=>{P.push(p.x,p.y,p.z);N.push(n.x,n.y,n.z);const cl=cols[k]||cols[0];C.push(cl[0],cl[1],cl[2])});U.push(uv[0],uv[1],uv[2],uv[1],uv[2],uv[3],uv[0],uv[3]);I.push(i,i+1,i+2,i,i+2,i+3,i,i+2,i+1,i,i+3,i+2)},geo(){const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(P,3));ge.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));ge.setAttribute('color',new THREE.Float32BufferAttribute(C,3));ge.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));ge.setIndex(I);return ge}}};
    /* Laub aus vielen kleinen Blattkarten: Krone aus mehreren Ästen, innen dunkler, außen heller */
    const crown=(lobes,dens,smin,smax)=>{const q=QG();lobes.forEach(([cx,cy,cz,r])=>{const c=V3(cx,cy,cz),n=Math.round(dens*r*r);for(let i=0;i<n;i++){const dir=V3(R()-.5,R()-.5,R()-.5).normalize(),f=.45+.55*Math.sqrt(R()),p=c.clone().add(V3(dir.x*r*f,dir.y*r*f*.85,dir.z*r*f)),s=Math.min(smax,Math.max(smin,r*(.5+.35*R())))/2,d2=dir.clone().add(V3(R()-.5,R()-.5,R()-.5).multiplyScalar(1.1)).normalize(),u=new THREE.Vector3().crossVectors(d2,V3(R()-.5,R()-.5,R()-.5)).normalize(),v=new THREE.Vector3().crossVectors(d2,u).normalize();if(!(u.lengthSq()>.5&&v.lengthSq()>.5))continue;const nr=dir.clone().multiplyScalar(.75).addScaledVector(up,.45).normalize(),l=(.38+.62*f)*(.7+.3*(dir.y*.5+.5))*(.85+.3*R()),col=[l*(.92+.16*R()),l,l*(.78+.3*R())],A=(a,b)=>p.clone().addScaledVector(u,a*s).addScaledVector(v,b*s);q.add(A(-1,-1),A(1,-1),A(1,1),A(-1,1),nr,[col])}});return q.geo()};
    const L1=[[0,4.2,0,2.0],[1.1,3.4,.5,1.45],[-1.1,3.6,-.4,1.4],[.2,5.3,.2,1.25],[-.5,3.0,1.0,1.2],[.4,3.2,-1.1,1.15]],L2=[[0,4.6,0,1.7],[.9,3.5,-.4,1.3],[-.9,3.3,.5,1.35],[.1,5.9,-.1,1.15],[-.3,6.8,.2,.8],[.5,2.9,.9,1.0]];
    const TG=[crown(L1,lite?10:22,.8,1.5),crown(L2,lite?10:22,.8,1.4)],TGlow=crown(L1,7,1.2,2.0),BG=crown([[0,.55,0,.75],[.45,.45,.2,.5],[-.4,.5,-.25,.55]],lite?22:46,.34,.6),trunkG=new THREE.CylinderGeometry(.1,.2,1,8),roseG=new THREE.SphereGeometry(.07,6,5);
    const LM=[0xffffff,0xeef0c4,0xcfe2cf,0xdff0b8].map(c=>{const m=new THREE.MeshStandardMaterial({map:leafT,color:c,alphaTest:.4,vertexColors:true,roughness:.85,envMapIntensity:.3});m.color.convertSRGBToLinear();return m}),leafDepth=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:leafT,alphaTest:.4});
    BUSHG=BG;LEAFM=LM[2];LEAFDEP=leafDepth;
    if(!reduce)LM.forEach(m=>{m.onBeforeCompile=sh=>{sh.uniforms.uT=WIND;sh.vertexShader='uniform float uT;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat sw=sin(uT*1.3+position.x*1.7+position.z*1.3)*.035+sin(uT*2.3+position.y*2.1+position.x)*.014;float swW=.25+position.y*.22;transformed.x+=sw*swW;transformed.z+=sw*.6*swW;')}});
    {const N=Q===2?15000:0;if(N){const q=QG(),hh=.15,ww=.13,nu=[V3(0,1,0)];[[1,0],[0,1]].forEach(([ax,az])=>q.add(V3(-ax*ww,0,-az*ww),V3(ax*ww,0,az*ww),V3(ax*ww,hh,az*ww),V3(-ax*ww,hh,-az*ww),up,[[.8,.8,.8],[.8,.8,.8],[1.1,1.1,1.1],[1.1,1.1,1.1]]));grassI=new THREE.InstancedMesh(q.geo(),new THREE.MeshStandardMaterial({map:T.blades(),alphaTest:.45,vertexColors:true,roughness:1,envMapIntensity:.25}),N);grassP=[];for(let i=0;i<N;i++){const x=-13.2+R()*26.4,z=-11.2+R()*26.8,band=Math.floor((x+13.3)/(26.6/16))%2,l=(band?.8:.7)*(.9+R()*.2);grassP.push([x,z,R()*3.14,.75+R()*.6]);grassI.setColorAt(i,new THREE.Color(l*.95,l,l*.9))}grassI.receiveShadow=true;grassI.frustumCulled=false;world.add(grassI)}}
    const add=(geo,mat,par,x,y,z,s,sh=true)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.scale.setScalar(s);if(sh){m.castShadow=true;m.receiveShadow=true}par.add(m);return m};
    const foliage=(geo,mat,par,x,y,z,s)=>{const m=add(geo,mat,par,x,y,z,s);m.customDepthMaterial=leafDepth;m.rotation.y=R()*6.283;return m};
    const tree=(x,z,s,mi=0)=>{const G=new THREE.Group();G.position.set(x,hillH(x,z),z);G.rotation.y=R()*6;const t=add(trunkG,M.trunk,G,0,1.6*s,0,1);t.scale.set(s*1.25,3.2*s,s*1.25);const Ls=mi%2?L2:L1;Ls.slice(1,5).forEach(([dx,dy,dz])=>bar(V3(0,2.4*s,0),V3(dx*s,dy*s,dz*s),.07*s,M.trunk,G,6));bar(V3(0,3*s,0),V3(Ls[0][0]*s,(Ls[0][1]+.6)*s,Ls[0][2]*s),.09*s,M.trunk,G,6);const f=add(TG[mi%2],LM[mi%LM.length],G,0,0,0,s);f.customDepthMaterial=leafDepth;world.add(G)};
    tree(-10.5,-7.5,1.25,0);tree(11.3,-9,.9,1);tree(-38,-40,1.6,2);tree(30,-48,1.3,3);tree(-56,8,1.4,1);tree(58,-10,1.2,3);tree(34,52,1.4,0);tree(-48,52,1.5,2);tree(46,-46,1.5,1);tree(-24,-50,1.4,0);tree(62,22,1.6,2);tree(-60,-26,1.5,0);tree(-6,58,1.3,1);tree(-12,-54,1.3,3);
    const bush=(x,z,r,rose)=>{foliage(BG,LM[rose?0:2],world,x,0,z,r*1.25);if(rose)for(let i=0;i<14;i++)add(roseG,M.rose,world,x+(R()-.5)*r*1.9,r*.5+R()*r*.8,z+(R()-.5)*r*1.9,1,false)};
    bush(11,13.6,.9,true);bush(11.6,6.2,.8,true);bush(9.8,11,1,false);bush(10.5,-6,.8,false);bush(-11.5,13.5,.9,false);
    for(let x=-12.5;x<=12.5;x+=1.55)bush(x,-12.5,.95+R()*.25,false);
    {const hx=6.4,hz=-9.5;[[0,-.42,2.2,.06],[0,.42,2.2,.06],[-1.07,0,.06,.9],[1.07,0,.06,.9]].forEach(([ox,oz,sx,sz])=>box(sx,.62,sz,M.wood,hx+ox,.31,hz+oz,world));box(2.1,.06,.8,M.soil,hx,.55,hz,world,false);[-.7,0,.7].forEach(o2=>foliage(BG,LM[3],world,hx+o2,.5,hz,.42))}
    for(let z=-3.6;z<=3.6;z+=.9){foliage(BG,LM[1],world,12.15,0,z,.4);for(let i=0;i<9;i++)add(roseG,M.lav,world,12.15+(R()-.5)*.6,.3+R()*.3,z+(R()-.5)*.6,.9,false)}
    [[-3.5,10.4],[4.6,10.8],[10.6,1]].forEach(([x,z])=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.2,16,12),M.lamp);m.position.set(x,.2,z);world.add(m);const l=new THREE.PointLight(0xffd9a0,0,9,2);l.position.set(x,.5,z);world.add(l);lamps.push(l)});
    [[-40,16.7],[41,16.7]].forEach(([x,z])=>{bar(V3(x,0,z),V3(x,5,z),.06,M.gutter,world);bar(V3(x,5,z),V3(x,5.05,z+1.3),.045,M.gutter,world);box(.26,.07,.5,M.lamp,x,5,z+1.4,world,false);const pm=new THREE.Mesh(new THREE.PlaneGeometry(11,11),M.poolR);pm.rotation.x=-Math.PI/2;pm.position.set(x,.1,z+1.4);pm.renderOrder=3;world.add(pm)});[[-3.5,10.4],[4.6,10.8],[10.6,1]].forEach(([x,z])=>{const pm=new THREE.Mesh(new THREE.PlaneGeometry(3.2,3.2),M.poolR);pm.rotation.x=-Math.PI/2;pm.position.set(x,.2,z);pm.renderOrder=3;world.add(pm)});
    // Wald: Fichten aus hängenden Astlagen, dazu Laubbäume
    const firGeo=()=>{const q=QG(),TN=13;for(let i=0;i<TN;i++){const y=.14+i*.066,r=.34*(1-i/(TN+.5))+.03,nbr=i<9?7:5,l=.6+.4*i/TN;for(let k=0;k<nbr;k++){const a=k/nbr*6.283+i*1.3+R()*.3,ox=Math.cos(a),oz=Math.sin(a),tx=-oz,tz=ox,wd=r*.62,dr=r*.4,yi=y+dr*.3,yo=y-dr,n=V3(ox*.55,.83,oz*.55).normalize(),ci=[l*.4,l*.45,l*.4],co=[l*(.9+.2*R()),l,l*.9];q.add(V3(ox*.01-tx*wd*.5,yi,oz*.01-tz*wd*.5),V3(ox*.01+tx*wd*.5,yi,oz*.01+tz*wd*.5),V3(ox*r+tx*wd,yo,oz*r+tz*wd),V3(ox*r-tx*wd,yo,oz*r-tz*wd),n,[ci,ci,co,co],[.1,0,1,1])}}
      [[1,0],[0,1]].forEach(([ax,az])=>{q.add(V3(-ax*.06,.88,-az*.06),V3(ax*.06,.88,az*.06),V3(ax*.012,1.05,az*.012),V3(-ax*.012,1.05,-az*.012),V3(az,.4,ax).normalize(),[[1,1,1]],[.25,.45,.85,1]);q.add(V3(-ax*.022,0,-az*.022),V3(ax*.022,0,az*.022),V3(ax*.02,.3,az*.02),V3(-ax*.02,.3,-az*.02),V3(az,.2,ax).normalize(),[[.8,.8,.8]],[.01,.1,.05,.9])});return q.geo()};
    const dm=new THREE.Object3D(),cc=new THREE.Color(),coarse=matchMedia('(pointer:coarse)').matches;
    const scatter=(geo,mat,N,place,after)=>{const inst=new THREE.InstancedMesh(geo,mat,N),pts=[];let k=0,guard=0;while(k<N&&guard++<N*30){const a=R()*6.283,r=56+R()*120,x=Math.cos(a)*r,z=Math.sin(a)*r;if(z>10&&z<36&&Math.abs(x)<75)continue;if(!place(x,z,r))continue;dm.rotation.y=R()*6;dm.updateMatrix();inst.setMatrixAt(k,dm.matrix);inst.setColorAt(k,cc);pts.push([dm.position.x,dm.position.y,dm.position.z,dm.scale.y]);k++}inst.count=k;inst.instanceMatrix.needsUpdate=true;if(inst.instanceColor)inst.instanceColor.needsUpdate=true;world.add(inst);return pts};
    scatter(firGeo(),new THREE.MeshStandardMaterial({map:needT,alphaTest:.35,vertexColors:true,roughness:.9,envMapIntensity:.2}),lite?140:coarse?260:420,(x,z,r)=>{if(vn(x*.03+20,z*.03)<.45)return false;const s=8+R()*7;dm.position.set(x,hillH(x,z)-.2,z);dm.scale.set(s*.95,s,s*.95);cc.setHSL(.27+R()*.07,.22,.62+R()*.3).convertSRGBToLinear();return true});
    {const pts=scatter(TGlow,LM[0].clone(),lite?40:110,(x,z,r)=>{if(r<56||r>130||vn(x*.04+3,z*.04+8)<.4)return false;const s=.9+R()*.7;dm.position.set(x,hillH(x,z),z);dm.scale.setScalar(s);cc.setHSL(.2+R()*.1,.3,.6+R()*.3).convertSRGBToLinear();return true});const tr=new THREE.InstancedMesh(trunkG,M.trunk,pts.length);pts.forEach(([x,y,z,s],i)=>{dm.position.set(x,y+1.6*s,z);dm.scale.set(s*1.3,3.2*s,s*1.3);dm.rotation.y=0;dm.updateMatrix();tr.setMatrixAt(i,dm.matrix)});world.add(tr)}
    // Nachbarhäuser
    const nbW=[0xe9e4d8,0xddd6c6,0xe6e0d6,0xcfd3d2].map(c=>new THREE.MeshStandardMaterial({map:T.plaster(),bumpMap:T.plasterBump(),bumpScale:.015,color:c,roughness:.95,envMapIntensity:.35})),nbR=['rot','anthrazit','grau'].map(k=>new THREE.MeshStandardMaterial({map:T.tiles(k),normalMap:T.tilesN(),roughness:.85,side:THREE.DoubleSide,envMapIntensity:.3})),nbG=new THREE.MeshStandardMaterial({color:0x27313a,roughness:.15,metalness:.6});nbW.concat(nbG).forEach(m=>m.color.convertSRGBToLinear());const nbL=nbG.clone();nbL.emissive.set(0xffc77d);nbL.emissiveIntensity=0,nbF=new THREE.MeshStandardMaterial({color:0xf2f1ec,roughness:.6});NBL=nbL;let nbi=0;
    const nb=(x,z,w,d,h,rot,ci,ri,pitch=.62)=>{const G=new THREE.Group();G.position.set(x,hillH(x,z),z);G.rotation.y=rot;wbox(w,h,d,nbW[ci],0,h/2,0,G);box(w+.08,.4,d+.08,M.plinth,0,.2,0,G);
      const o=.5,hw=w/2+.4,hd=d/2+o,ye=h-o*pitch,yr=h+d/2*pitch;polyMesh([[[-hw,ye,hd],[hw,ye,hd],[hw,yr,0],[-hw,yr,0]],[[hw,ye,-hd],[-hw,ye,-hd],[-hw,yr,0],[hw,yr,0]]],nbR[ri],2.6,G);polyMesh([[[w/2,h,d/2],[w/2,h,-d/2],[w/2,yr,0]],[[-w/2,h,-d/2],[-w/2,h,d/2],[-w/2,yr,0]]],nbW[ci],10,G);
      const wn=(px,py,pz,ww,wh,ry)=>{const W=new THREE.Group();W.position.set(px,py,pz);W.rotation.y=ry;box(ww+.18,wh+.18,.05,nbF,0,0,0,W,false);box(ww,wh,.08,(nbi++*7%10)<4?nbL:nbG,0,0,0,W,false);box(.05,wh,.1,nbF,0,0,0,W,false);box(ww+.3,.05,.2,nbF,0,-wh/2-.11,.06,W,false);G.add(W)};box(.6,1.5,.6,M.chimney,w*.2,yr-.3,-d*.12,G);box(1.0,2.1,.08,M.door,w*.3,1.45,d/2+.02,G,false);box(1.5,.08,.9,M.roofFlat,w*.3,2.65,d/2+.45,G);
      [-.3,0,.3].forEach(f=>{if(f<.2)wn(f*w,1.5,d/2+.01,1.1,1.3,0);wn(f*w,1.5,-d/2-.01,1.1,1.3,0);if(h>4.5){wn(f*w,4.2,d/2+.01,1.1,1.2,0);wn(f*w,4.2,-d/2-.01,1.1,1.2,0)}});[-.22,.22].forEach(f=>[1,-1].forEach(s=>{wn(s*(w/2+.01),1.5,f*d,1.1,1.3,Math.PI/2);if(h>4.5)wn(s*(w/2+.01),4.2,f*d,1.1,1.2,Math.PI/2)}));
      world.add(G)};
    nb(-46,-26,10,8,5.8,.3,0,0);nb(44,-30,11,8.5,5.6,-.2,1,1);nb(55,6,10,8,5.7,1.45,3,0);nb(4,-55,12,9,5.9,.05,1,1);nb(-30,46,9,8,3.1,0,2,2,.45);nb(20,50,11,8.5,5.8,.08,0,1);nb(58,42,10,8,5.6,-.1,3,0);nb(-62,38,10,8,5.6,.15,1,2);
    const c=carMesh(M.car);c.position.set(10,.03,21.2);world.add(c);
  }
  const g=new THREE.Group();scene.add(g);
  const wallMats={};
  const roofMats={};function roofMat(k){if(roofMats[k])return roofMats[k];roofMats[k]=k==='blech'?new THREE.MeshStandardMaterial({map:T.blech(),roughness:.45,metalness:.35,side:THREE.DoubleSide}):new THREE.MeshStandardMaterial({map:T.tiles(k),normalMap:T.tilesN(),roughness:.8,side:THREE.DoubleSide});roofMats[k].envMapIntensity=.45;return roofMats[k]}
  const roofCol={anthrazit:0x34383a,rot:0x7a2e1d,grau:0x6e7276,blech:0x3d4143};
  function facMat(kind){if(wallMats[kind])return wallMats[kind];let m;const hz=kind.endsWith('_h'),b=kind.replace('_h','');if(b==='laerche'||b==='holzgrau')m=new THREE.MeshStandardMaterial({map:T.boards('b_'+kind,hz,b==='holzgrau'),normalMap:T.boardsN(hz),roughness:.8});else if(kind==='anthrazit')m=new THREE.MeshStandardMaterial({map:T.anth(),roughness:.6,metalness:.05});else if(kind==='grau')m=new THREE.MeshStandardMaterial({map:T.grey(),bumpMap:T.plasterBump(),bumpScale:.015,roughness:.95});else m=new THREE.MeshStandardMaterial({map:T.plaster(),color:0xf0ede5,bumpMap:T.plasterBump(),bumpScale:.015,roughness:.95});m.envMapIntensity=.45;m.color.convertSRGBToLinear();wallMats[kind]=m;return m}
  Object.assign(M,{soffit:new THREE.MeshStandardMaterial({color:0xefece4,roughness:.85,side:THREE.DoubleSide}),trim:new THREE.MeshStandardMaterial({color:0x2f3335,roughness:.6}),trimD:new THREE.MeshStandardMaterial({color:0x2f3335,roughness:.6,side:THREE.DoubleSide}),cap:new THREE.MeshStandardMaterial({color:0x34383a,roughness:.7}),
    raff:new THREE.MeshStandardMaterial({map:T.slat(),color:0x8a8f93,roughness:.5,metalness:.4}),roll:new THREE.MeshStandardMaterial({map:T.slat(),color:0xd8d8d4,roughness:.6}),steel:new THREE.MeshStandardMaterial({color:0xc9ccce,metalness:.9,roughness:.25}),
    hedge:new THREE.MeshStandardMaterial({map:T.hedge(),roughness:1}),stone:new THREE.MeshStandardMaterial({map:T.stone(),roughness:.9}),gdoor:new THREE.MeshStandardMaterial({map:T.gdoor(),color:0x3a3f42,roughness:.55,metalness:.2}),
    wp:new THREE.MeshStandardMaterial({color:0xe9e9e6,roughness:.5}),dark:new THREE.MeshStandardMaterial({color:0x1d2022,roughness:.8}),doorLeaf:new THREE.MeshStandardMaterial({color:0x9a6b3f,roughness:.55}),
    umb:new THREE.MeshStandardMaterial({color:0xece6d8,roughness:.9,side:THREE.DoubleSide}),pglass:new THREE.MeshPhysicalMaterial({color:0xdfe8ee,transparent:true,opacity:.35,roughness:.1}),rglass:new THREE.MeshPhysicalMaterial({color:0xcfe0ec,transparent:true,opacity:.35,roughness:.05}),
    carB:new THREE.MeshPhysicalMaterial({color:0x2d4a63,roughness:.38,metalness:.55,clearcoat:1,clearcoatRoughness:.08}),carW:new THREE.MeshPhysicalMaterial({color:0xd9d9d6,roughness:.38,metalness:.4,clearcoat:1,clearcoatRoughness:.08})});
  function aoGrad(){const c=document.createElement('canvas');c.width=4;c.height=64;const x=c.getContext('2d'),gr=x.createLinearGradient(0,64,0,0);gr.addColorStop(0,'rgba(0,0,0,.5)');gr.addColorStop(.35,'rgba(0,0,0,.2)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,4,64);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;return t}
  const WIND={value:0};
  function poolTex(round){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),gr=round?x.createRadialGradient(64,64,2,64,64,64):x.createRadialGradient(64,0,4,64,0,128);gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(.35,'rgba(255,255,255,.4)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,128,128);if(!round){const g2=x.createLinearGradient(0,0,128,0);g2.addColorStop(0,'rgba(0,0,0,1)');g2.addColorStop(.3,'rgba(0,0,0,0)');g2.addColorStop(.7,'rgba(0,0,0,0)');g2.addColorStop(1,'rgba(0,0,0,1)');x.globalCompositeOperation='destination-out';x.fillStyle=g2;x.fillRect(0,0,128,128)}const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
  Object.assign(M,{room:new THREE.MeshStandardMaterial({map:T.room(),emissiveMap:T.roomE(),emissive:0x000000,roughness:1}),gravel:new THREE.MeshStandardMaterial({map:T.gravel(),roughness:1}),pool:new THREE.MeshBasicMaterial({map:poolTex(0),color:0xffc98a,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}),poolR:new THREE.MeshBasicMaterial({map:poolTex(1),color:0xffd9a8,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}),lav:new THREE.MeshStandardMaterial({color:0x7a62c4,roughness:.9}),soil:new THREE.MeshStandardMaterial({color:0x3a2c20,roughness:1}),aoG:new THREE.MeshBasicMaterial({map:aoGrad(),transparent:true,opacity:.85,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),ao:new THREE.MeshBasicMaterial({map:T.ao(),transparent:true,opacity:.5,depthWrite:false}),dim:new THREE.MeshBasicMaterial({color:0xffffff,fog:false})});
  M.aoG2=M.aoG.clone();M.aoG2.opacity=.5;
  for(const k in M){if(!/glass|pv$|steel|car/.test(k)&&M[k].envMapIntensity!==undefined)M[k].envMapIntensity=.45;if(M[k].color)M[k].color.convertSRGBToLinear()}
  const glassMeshes=[],rooms=[],dimPts=[];let HG=g,houseLamps=[],SH='',dimG=null,showDims=false,BUSHG=null,LEAFM=null,LEAFDEP=null,WM=null,cubeCam=null,envDirty=true,envT=0,grassI=null,grassP=null,NBL=null;const OPEN={f:[],b:[],l:[],r:[],gr:[],gl:[],pb:[]};
  const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
  /* Texturkoordinaten in Metern, damit Putz, Schalung und Ziegel auf jeder Fläche gleich groß wirken */
  function wuv(geo,w,h,d){const S=10,f=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]],uv=geo.attributes.uv;for(let i=0;i<24;i++){const ab=f[i>>2];uv.setXY(i,uv.getX(i)*ab[0]/S,uv.getY(i)*ab[1]/S)}uv.needsUpdate=true;return geo}
  const wbox=(w,h,d,mat,x,y,z,parent=HG)=>{const m=new THREE.Mesh(wuv(new THREE.BoxGeometry(w,h,d),w,h,d),mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m};
  function bar(a,b,r,mat,parent=HG,seg=8){const dir=b.clone().sub(a),len=dir.length();const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,len,seg),mat);m.position.copy(a).addScaledVector(dir,.5);m.quaternion.setFromUnitVectors(V3(0,1,0),dir.normalize());m.castShadow=true;parent.add(m);return m}
  function polyMesh(polys,mat,S,parent=HG,shadow=true){const v=[],uv=[];polys.forEach(P=>{const p0=V3(...P[0]),e1=V3(...P[1]).sub(p0).normalize(),n=new THREE.Vector3().crossVectors(e1,V3(...P[2]).sub(p0)).normalize(),e2=new THREE.Vector3().crossVectors(n,e1);const U=p=>{const q=V3(...p).sub(p0);return[q.dot(e1)/S,q.dot(e2)/S]};for(let i=1;i<P.length-1;i++)[P[0],P[i],P[i+1]].forEach(p=>{v.push(...p);uv.push(...U(p))})});const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.computeVertexNormals();const m=new THREE.Mesh(geo,mat);if(shadow){m.castShadow=true;m.receiveShadow=true}parent.add(m);return m}
  /* Dachfläche mit Stärke: Eindeckung oben, Untersicht und Stirnbretter */
  function roofSlab(polys,mat,S,th){polyMesh(polys,mat,S);polyMesh(polys.map(P=>P.map(p=>[p[0],p[1]-th,p[2]])),M.soffit,10,HG,false);const ed=[];polys.forEach(P=>P.forEach((a,i)=>{const b=P[(i+1)%P.length];ed.push([a,b,[b[0],b[1]-th,b[2]],[a[0],a[1]-th,a[2]]])}));polyMesh(ed,M.trimD,10,HG,false)}
  /* Blick durchs Fenster in einen Raum mit Tiefe: Boden, Wände, Decke, Vorhänge, abends Lampenlicht */
  const ROOM_V='varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',ROOM_F='uniform vec3 cam;uniform vec2 size;uniform float fl,lit,day,seed;varying vec3 vP;void main(){vec3 ro=vP,rd=normalize(vP-cam);rd.z=min(rd.z,-.03);float W=max(size.x+1.8,3.2)*.5,yb=-size.y*.5-fl,yt=size.y*.5+.4,D=3.4;float rx=abs(rd.x)<1e-4?1e-4:rd.x,ry=abs(rd.y)<1e-4?1e-4:rd.y;float tx=((rx>0.?W:-W)-ro.x)/rx,ty=((ry>0.?yt:yb)-ro.y)/ry,tz=-D/rd.z;float t=min(tz,min(tx,ty));vec3 bc=vec3((seed-.5)*1.4,yb+.38,-1.9),bh=vec3(.85,.38,.42),i1=(bc-bh-ro)/rd,i2=(bc+bh-ro)/rd,mn=min(i1,i2),mx=max(i1,i2);float tn=max(max(mn.x,mn.y),mn.z),tf=min(min(mx.x,mx.y),mx.z);bool fur=tn>0.&&tn<tf&&tn<t;if(fur)t=tn;vec3 h=ro+rd*t;vec3 wallC=mix(vec3(.86,.83,.77),vec3(.76,.8,.8),seed);vec3 c;if(fur){c=mix(vec3(.2,.19,.2),vec3(.3,.22,.16),seed)*(h.y>bc.y+bh.y-.01?1.25:.85);}else if(t==tz){c=wallC;float dx=h.x-(seed-.5)*1.6;if(abs(dx)<.45&&h.y<yb+2.05)c=vec3(.4,.28,.18);else if(abs(h.x+(seed-.5)*2.2)<.5&&abs(h.y-(yb+1.5))<.32)c=vec3(.24,.3,.34);}else if(t==tx){c=wallC*.9;}else if(ry<0.){c=mix(vec3(.5,.36,.23),vec3(.41,.29,.18),step(.5,fract(h.x*4.)));c*=.92+.08*step(.5,fract(h.z*.8+floor(h.x*4.)*.37));}else{c=vec3(.93);}float dl=mix(.2,1.,exp(h.z*.55))*day*.55;vec3 lp=vec3(0.,yt-.35,-D*.5);float dd=distance(h,lp);vec3 lamp=vec3(1.,.76,.48)*(.1+1.5/(1.+dd*dd*.9))*lit;c*=dl+lamp;if(ry>0.&&t==ty&&distance(h.xz,lp.xz)<.24)c+=lit*vec3(3.2,2.7,1.9);if(t==tz&&abs(h.x-lp.x)<.02&&h.y>yt-.4)c+=lit*vec3(.5);float e=min(min(W-abs(h.x),h.y-yb),min(yt-h.y,D+h.z));c*=.7+.3*smoothstep(0.,.02,e)*smoothstep(-.2,.6,min(W-abs(h.x)+(t==tx?1.:0.),yt-h.y+(ry>0.&&t==ty?1.:0.)));float u=vP.x/size.x+.5;if(u<.13||u>.87){float f=.78+.22*sin(u*size.x*60.);vec3 cu=vec3(.82,.8,.74)*f*(day*.45+lit*vec3(1.,.78,.5)*.55+.03);c=mix(c,cu,.9);}gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n}';
  function roomMat(w,h,fl,seed){return new THREE.ShaderMaterial({vertexShader:ROOM_V,fragmentShader:ROOM_F,uniforms:{cam:{value:new THREE.Vector3(0,0,10)},size:{value:new THREE.Vector2(w,h)},fl:{value:fl},lit:{value:0},day:{value:1},seed:{value:seed}}})}
  const revM={};function revMat(m){return revM[m.uuid]||(revM[m.uuid]=Object.assign(m.clone(),{side:THREE.DoubleSide}))}
  /* Fenster sitzen in echten Laibungen: die Fassade bekommt Öffnungen, Rahmen und Glas liegen 16 cm zurück */
  function win(x,y,z,w,h,rot,opts={}){const fr=.07,RD=.16;let rec=false;
    if(opts.hole){rec=true;OPEN[opts.hole].push([Math.abs(rot)<.01?x:Math.abs(rot-Math.PI)<.01?-x:rot>0?-z:z,y,w/2+fr,h/2+fr])}else if(opts.rec)rec=true;
    else if(WM&&y+h/2<=WM.H+.001){const face=Math.abs(rot)<.01&&Math.abs(z-(WM.d/2+.02))<.03?'f':Math.abs(rot-Math.PI)<.01&&Math.abs(z+WM.d/2+.02)<.03?'b':Math.abs(rot-Math.PI/2)<.01&&Math.abs(x-(WM.w/2+.02))<.03?'r':Math.abs(rot+Math.PI/2)<.01&&Math.abs(x+WM.w/2+.02)<.03?'l':'';
      if(face){rec=true;OPEN[face].push([face==='f'?x:face==='b'?-x:face==='r'?-z:z,y,w/2+fr,h/2+fr])}}
    const G=new THREE.Group();G.position.set(x,y,z);G.rotation.y=rot;if(rec)G.translateZ(-RD);const zs=rec?RD:0,n=opts.mullions||(w>1.5?2:1),mu=.07;
    const s=new THREE.Shape();s.moveTo(-w/2-fr,-h/2-fr);s.lineTo(w/2+fr,-h/2-fr);s.lineTo(w/2+fr,h/2+fr);s.lineTo(-w/2-fr,h/2+fr);s.closePath();const pw=(w-(n-1)*mu)/n;for(let i=0;i<n;i++){const x0=-w/2+i*(pw+mu),p=new THREE.Path();p.moveTo(x0,-h/2);p.lineTo(x0,h/2);p.lineTo(x0+pw,h/2);p.lineTo(x0+pw,-h/2);p.closePath();s.holes.push(p)}
    const f=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.12,bevelEnabled:false}),M.frame);f.position.z=-.03;f.castShadow=true;f.receiveShadow=true;G.add(f);
    const rm=new THREE.Mesh(new THREE.PlaneGeometry(w,h),roomMat(w,h,opts.door?0:.9,(rooms.length*37%10)/10));rm.userData.lit=!!opts.door||((rooms.length*7+3)%5)>1;rm.onBeforeRender=(r0,s0,cm)=>{rm.worldToLocal(rm.material.uniforms.cam.value.copy(cm.position))};G.add(rm);rooms.push(rm);
    const gl=new THREE.Mesh(new THREE.PlaneGeometry(w,h),M.glass);gl.position.z=.04;G.add(gl);
    if(rec&&WM&&y<2.4&&rm.userData.lit&&!opts.rec){const pl=new THREE.Mesh(new THREE.PlaneGeometry(w+1.8,3.2),M.pool);pl.rotation.x=-Math.PI/2;pl.position.set(0,(opts.door?.37:.19-WM.kh)-y,RD+1.62);pl.renderOrder=3;G.add(pl)}
    if(rec){const a=w/2+fr,b=h/2+fr,z0=-.03,z1=RD-.02;polyMesh([[[-a,-b,z0],[-a,-b,z1],[-a,b,z1],[-a,b,z0]],[[a,-b,z0],[a,b,z0],[a,b,z1],[a,-b,z1]],[[-a,b,z0],[-a,b,z1],[a,b,z1],[a,b,z0]],[[-a,-b,z0],[a,-b,z0],[a,-b,z1],[-a,-b,z1]]],revMat(opts.mat||(WM.bung||y<WM.H1?WM.eg:WM.og)),10,G)}
    if(!opts.door)box(w+.3,.05,.3+zs*.6,M.sill,0,-h/2-.06,.06+zs*.6,G);else box(w+.3,.05,.6,M.sill,0,-h/2-.05,.2+zs,G);
    if(SH&&!opts.noShade){const k=SH==='raffstore'?.36:.28,hh=h*k,sm=new THREE.Mesh(new THREE.BoxGeometry(w,hh,.03),SH==='raffstore'?M.raff:M.roll);sm.position.set(0,h/2-hh/2,rec?RD-.05:.11);sm.castShadow=true;G.add(sm);if(!rec)box(w+.14,.17,.2,SH==='raffstore'?M.frame:M.trim,0,h/2+.155,.04,G)}
    HG.add(G);return G}
  function skinPoly(pts,key,mat,px,pz,ry){const s=new THREE.Shape();pts.forEach(([u,y],i)=>i?s.lineTo(u,y):s.moveTo(u,y));s.closePath();OPEN[key].forEach(([u,y,a,b])=>{const p=new THREE.Path();p.moveTo(u-a,y-b);p.lineTo(u-a,y+b);p.lineTo(u+a,y+b);p.lineTo(u+a,y-b);p.closePath();s.holes.push(p)});const ge=new THREE.ShapeGeometry(s),uv=ge.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/10,uv.getY(i)/10);const m=new THREE.Mesh(ge,mat);m.position.set(px,0,pz);m.rotation.y=ry;m.castShadow=m.receiveShadow=true;HG.add(m)}
  function skins(){const{w,d,H,H1,bung,eg,og}=WM;[['f',w,0,d/2,0],['b',w,0,-d/2,Math.PI],['r',d,w/2,0,Math.PI/2],['l',d,-w/2,0,-Math.PI/2]].forEach(([k,len,px,pz,ry])=>{(bung?[[0,H,eg]]:[[0,H1,eg],[H1,H+.02,og]]).forEach(([ya,yb,mat])=>{const s=new THREE.Shape();s.moveTo(-len/2,ya);s.lineTo(len/2,ya);s.lineTo(len/2,yb);s.lineTo(-len/2,yb);s.closePath();OPEN[k].forEach(([u,y,a,b])=>{if(y<ya||y>yb)return;const p=new THREE.Path();p.moveTo(u-a,y-b);p.lineTo(u-a,y+b);p.lineTo(u+a,y+b);p.lineTo(u+a,y-b);p.closePath();s.holes.push(p)});const ge=new THREE.ShapeGeometry(s),uv=ge.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/10,uv.getY(i)/10);const m=new THREE.Mesh(ge,mat);m.position.set(px,0,pz);m.rotation.y=ry;m.castShadow=m.receiveShadow=true;HG.add(m);const strip=(fn,am)=>{const g2=ge.clone(),u2=g2.attributes.uv,p2=g2.attributes.position;for(let i=0;i<u2.count;i++)u2.setXY(i,.5,fn(p2.getY(i)));const m2=new THREE.Mesh(g2,am);m2.position.copy(m.position);m2.rotation.y=ry;m2.renderOrder=2;HG.add(m2)};if(yb>=H-.01)strip(v=>(yb-v)/(cfg.roof==='flach'?.5:1.0),cfg.roof==='flach'?M.aoG2:M.aoG);if(ya===0)strip(v=>(v-.35)/.55,M.aoG2)})})}
  function pvField(x,y,z,wid,len,tilt,rot){const G=new THREE.Group();G.position.set(x,y,z);G.rotation.y=rot;const P=new THREE.Group();P.rotation.x=tilt;G.add(P);const cols=Math.max(1,Math.floor(wid/1.05)),rows=Math.max(1,Math.floor(len/1.75));for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const m=new THREE.Mesh(new THREE.BoxGeometry(1.0,.04,1.7),M.pv);m.position.set(-cols*1.05/2+.525+i*1.05,0,-rows*1.75/2+.875+j*1.75);m.castShadow=true;P.add(m)}HG.add(G)}
  const ORI={sued:180,west:270,ost:90,nord:0};
  function sunPos(ev){const th=(ORI[cfg.ausr]??180)*Math.PI/180,phi=(ev?285:205)*Math.PI/180,el=(ev?11:42)*Math.PI/180,rel=phi-th,R=40;return[-Math.sin(rel)*Math.cos(el)*R,Math.sin(el)*R,Math.cos(rel)*Math.cos(el)*R]}
  function placeCam(){}
  function rebuild(){
    g.traverse(o=>{if(o.geometry)o.geometry.dispose()});glassMeshes.forEach(m=>m.material.dispose());rooms.forEach(m=>m.material.dispose());rooms.length=0;
    while(g.children.length)g.remove(g.children[0]);glassMeshes.length=0;houseLamps=[];
    const sh=shape();const{w,d,bung,roof,H1,H2,H,kh,t,o,y0}=sh;const steil=roof!=='flach',a=Math.atan(t);
    const hg=new THREE.Group();hg.position.y=kh;g.add(hg);HG=hg;
    const EX={};exList().forEach(x=>EX[x]=1);SH=cfg.schutz==='keiner'?'':cfg.schutz;
    const fac=cfg.fac,wood=k=>/laerche|holzgrau/.test(k)&&cfg.schal==='horizontal'?k+'_h':k;
    const egK={zweifarbig:'weiss','laerche-og':'weiss','holzgrau-og':'weiss','anthrazit-akzent':'weiss'}[fac]||fac,ogK={zweifarbig:'grau','laerche-og':'laerche','holzgrau-og':'holzgrau','anthrazit-akzent':'weiss'}[fac]||fac;
    const egMat=facMat(wood(egK)),ogMat=facMat(wood(bung&&/-og$/.test(fac)?'weiss':ogK));
    M.frame.color.set({anthrazit:0x2a2d2f,weiss:0xf2f2ef,holz:0x8a5a33}[cfg.fenster]||0x2a2d2f).convertSRGBToLinear();const trimC=cfg.fenster==='weiss'?0xf2f2ef:cfg.fenster==='holz'?0x7d5332:0x2f3335;M.trim.color.set(trimC).convertSRGBToLinear();M.trimD.color.copy(M.trim.color);M.roll.color.set(cfg.fenster==='anthrazit'?0x55595c:0xdcdcd8).convertSRGBToLinear();
    M.doorLeaf.color.set({eiche:0x9a6b3f,anthrazit:0x2f3335,weiss:0xeeeeea,gruen:0x2f4a3a}[cfg.tuer]||0x9a6b3f).convertSRGBToLinear();M.cap.color.set(roofCol[cfg.dach]||0x34383a).convertSRGBToLinear();
    const RM=roofMat(cfg.dach),S=cfg.dach==='blech'?4:2.6;WM={eg:egMat,og:ogMat,H1,H,w,d,bung,kh};for(const k in OPEN)OPEN[k].length=0;
    // Sockel (mit Keller höher) und Baukörper
    box(w+.06,.35+kh,d+.06,M.plinth,0,(.35-kh)/2,0,hg);box(w+1.1,.05,d+1.1,M.gravel,0,.03,0,g,false).receiveShadow=true;
    if(bung)wbox(w-.4,H,d-.4,egMat,0,H/2,0);else{wbox(w-.4,H1,d-.4,egMat,0,H1/2,0);wbox(w-.4,H2+.02,d-.4,ogMat,0,H1+H2/2,0)}
    const dz=d*.28,dx=w/2;
    OPEN.r.push([-dz,1.55,.68,1.2]);let doorM=egMat,doorX=dx;if(fac==='anthrazit-akzent'||bung){const ak=bung?(/laerche/.test(fac)?wood('laerche'):/holzgrau/.test(fac)?wood('holzgrau'):'anthrazit'):'anthrazit',am=facMat(ak);doorM=am;doorX=dx+.07;[-1,1].forEach(sd=>wbox(.06,H-.4,.57,am,dx+.04,H/2+.1,dz+sd*.965));wbox(.06,H-2.85,1.36,am,dx+.04,(H+2.65)/2,dz)}
    // Fenster
    const zf=d/2+.02,xb=-w/2-.02,xr=w/2+.02,zb=-d/2-.02;
    win(-w*.22,1.25,zf,2.4,2.3,0,{door:true,mullions:2});win(w*.22,1.25,zf,2.0,2.3,0,{door:true});
    win(xb,1.5,-d*.22,1.2,1.5,-Math.PI/2);win(xb,1.5,d*.22,1.2,1.5,-Math.PI/2);win(xr,1.5,-d*.25,1.2,1.5,Math.PI/2);
    win(-w*.25,1.5,zb,1.2,1.5,Math.PI);win(w*.25,1.5,zb,1.2,1.5,Math.PI);
    if(!bung){const y2=H1+(H2>2?1.45:.58),h2=H2>2?1.55:.85;const ns={noShade:H2<2};[-w*.32,-w*.1,w*.12,w*.34].forEach(x=>win(x,y2,zf,1.0,h2,0,ns));win(xb,y2,-d*.2,1.1,h2,-Math.PI/2,ns);win(xb,y2,d*.22,1.1,h2,-Math.PI/2,ns);win(xr,y2,0,1.1,h2,Math.PI/2,ns);win(-w*.2,y2,zb,1.1,h2,Math.PI,ns);win(w*.2,y2,zb,1.1,h2,Math.PI,ns)}
    skins();
    // Haustür mit Seitenteil, Griffstange, Vordach, Licht und Hausnummer
    box(.1,2.4,1.36,M.frame,dx-.12,.35+1.2,dz,hg);box(.06,2.2,.98,M.doorLeaf,dx-.06,.35+1.1,dz-.12,hg);{const x0=dx-.07,x1=doorX,za=dz-.68,zb2=dz+.68,ya=.35,yb2=2.75;polyMesh([[[x0,ya,za],[x1,ya,za],[x1,yb2,za],[x0,yb2,za]],[[x0,ya,zb2],[x0,yb2,zb2],[x1,yb2,zb2],[x1,ya,zb2]],[[x0,yb2,za],[x1,yb2,za],[x1,yb2,zb2],[x0,yb2,zb2]]],revMat(doorM),10,hg)}
    const sg=new THREE.Mesh(new THREE.BoxGeometry(.05,2.2,.2),M.glass.clone());sg.position.set(dx-.06,.35+1.1,dz+.5);hg.add(sg);glassMeshes.push(sg);
    bar(V3(dx+.05,.35+.65,dz+.22),V3(dx+.05,.35+1.75,dz+.22),.022,M.steel);[.75,1.65].forEach(y=>box(.12,.035,.035,M.steel,dx,.35+y,dz+.22,hg));
    box(1.0,.08,2.1,M.trim,dx+.5,.35+2.58,dz,hg);box(.08,.26,.12,M.dark,dx+.08,.35+2.05,dz+.9,hg);box(.03,.18,.32,M.dark,dx+.06,.35+1.9,dz-.9,hg);
    const dl=new THREE.PointLight(0xffe0b0,0,6,2);dl.position.set(dx+.6,2.5,dz);hg.add(dl);houseLamps.push(dl);const tl=new THREE.PointLight(0xffd29a,0,8,2);tl.position.set(-w*.1,1.7,d/2+1.3);hg.add(tl);houseLamps.push(tl);
    // Stufen: aus dem Sockel bzw. Keller ergibt sich die Zahl der Stufen
    const steps=(x0,z0,wid,axis,dir)=>{const R=.35+kh,n=Math.max(2,Math.ceil(R/.18)),st=R/n;for(let i=1;i<n;i++){const top=.35-i*st,hh=top+kh,c=(top-kh)/2,off=(i-1)*.32+.16;if(axis==='x')box(.32,hh,wid,M.pave,x0+dir*off,c,z0,hg);else box(wid,hh,.32,M.pave,x0,c,z0+dir*off,hg)}return(n-1)*.32};
    box(1.0,.35+kh,1.8,M.pave,dx+.5,(.35-kh)/2,dz,hg);const sl=steps(dx+1.0,dz,1.8,'x',1);const px=dx+1.0+sl+.75;
    // Terrasse
    const TM=cfg.terr==='stein'?M.stone:M.deck,tx=-w*.05,tw=w*.72,tz0=d/2,td=3.2;
    box(tw,.14,td,TM,tx,.28,tz0+td/2,hg);if(kh>0)box(tw-.1,kh+.21,td-.1,M.plinth,tx,(.21-kh)/2,tz0+td/2-.05,hg);steps(tx,tz0+td,tw*.6,'z',1);
    {const fx=-w*.2,fz=tz0+1.7;box(1.7,.05,.9,M.wood,fx,1.09,fz,hg);[-.7,.7].forEach(a=>box(.06,.72,.8,M.dark,fx+a,.71,fz,hg));[[-.42,1],[.42,1],[-.42,-1],[.42,-1]].forEach(([ax,sz])=>{const cz=fz+sz*.78;box(.46,.05,.46,M.wood,fx+ax,.8,cz,hg);box(.46,.5,.05,M.wood,fx+ax,1.07,cz+sz*.22,hg);[-.2,.2].forEach(b=>box(.04,.43,.42,M.dark,fx+ax+b,.565,cz,hg))})}
    [[tx-tw/2+.4,tz0+.45],[tx+tw/2-.4,tz0+.45]].forEach(([x,z])=>{box(.45,.5,.45,M.plinth,x,.6,z,hg);const m=new THREE.Mesh(BUSHG,LEAFM);m.scale.setScalar(.72);m.position.set(x,.8,z);m.castShadow=true;m.customDepthMaterial=LEAFDEP;hg.add(m)});
    if(EX.pergola){const ph=EX.balkon&&!bung?2.25:2.6,pz=tz0+td/2,top=.35+ph;[-1,1].forEach(s=>box(.14,ph,.14,M.wood,tx+s*(tw/2-.1),.35+ph/2,tz0+td-.1,hg));box(tw+.2,.2,.16,M.wood,tx,top,tz0+td-.1,hg);box(tw+.2,.2,.16,M.wood,tx,top,tz0+.1,hg);for(let i=0;i<=6;i++)box(.1,.16,td,M.wood,tx-tw/2+i*(tw/6),top+.02,pz,hg);const gr=new THREE.Mesh(new THREE.BoxGeometry(tw+.2,.04,td+.1),M.pglass);gr.position.set(tx,top+.13,pz);hg.add(gr)}
    else{const ux=tx+tw*.28,uz=tz0+td*.55;bar(V3(ux,.35,uz),V3(ux,2.55,uz),.03,M.steel);const cn=new THREE.Mesh(new THREE.ConeGeometry(1.4,.45,8,1,true),M.umb);cn.position.set(ux,2.45,uz);cn.castShadow=true;hg.add(cn)}
    if(EX.balkon&&!bung){const by=H1+.02,bw=Math.min(4.2,w*.45),bx=-w*.12;box(bw,.18,1.5,M.fascia,bx,by,d/2+.75,hg);const rail=new THREE.Mesh(new THREE.BoxGeometry(bw,1.0,.04),M.rglass);rail.position.set(bx,by+.6,d/2+1.48);hg.add(rail);box(bw,.05,.06,M.gutter,bx,by+1.1,d/2+1.48,hg);[-1,1].forEach(s=>box(.05,1,1.5,M.gutter,bx+s*bw/2,by+.6,d/2+.75,hg))}
    if(kh>0)[-1,1].forEach(s=>{box(1.0,.22,.6,M.plinth,s*w*.25,.11,-d/2-.3,g);box(.9,.02,.5,M.dark,s*w*.25,.225,-d/2-.3,g)});
    // Dach
    const hd=d/2+o,hw=w/2+(roof==='walm'?o:Math.max(.3,o*.8)),ye=y0-o*t,yr=y0+(d/2)*t,th=.22;
    const gut=(x1,z1,x2,z2,y)=>bar(V3(x1,y,z1),V3(x2,y,z2),.075,M.gutter,HG,10);
    const pipe=(sx,sz,yg,zg)=>{const xw=sx*(w/2-.3),zw=sz*(d/2+.09);bar(V3(xw,yg,zg),V3(xw,yg-.45,zw),.05,M.gutter);bar(V3(xw,yg-.45,zw),V3(xw,-kh+.05,zw),.05,M.gutter)};
    const sky=(x,hz,side)=>{const G=new THREE.Group();G.position.set(x,y0+hz*t+.07,side*(d/2-hz));G.rotation.y=side>0?0:Math.PI;const P=new THREE.Group();P.rotation.x=a;G.add(P);box(.8,.1,1.2,M.trim,0,0,0,P);const gl=new THREE.Mesh(new THREE.BoxGeometry(.66,.04,1.04),M.glass.clone());gl.position.y=.05;P.add(gl);glassMeshes.push(gl);hg.add(G)};
    const snow=(zz,yy,x1,x2)=>{[0,.11].forEach(o2=>bar(V3(x1,yy+o2,zz),V3(x2,yy+o2,zz),.017,M.steel,hg,6));for(let xx=x1+.3;xx<x2;xx+=1.15)box(.04,.2,.05,M.steel,xx,yy+.02,zz,hg)};
    const pvBack=EX.pv&&EX.gaube&&roof==='sattel';
    if(roof==='flach'){box(w+.36,.5,d+.36,M.trim,0,H+.25,0,hg);box(w+.3,.06,d+.3,M.roofFlat,0,H+.53,0,hg);if(EX.pv){const rows=Math.max(2,Math.floor((d-1)/2.1));for(let r=0;r<rows;r++)pvField(0,H+.85,-d/2+1.2+r*2.1,w*.7,1.8,.26,0)}}
    else if(roof==='pult'){const yF=y0-o*t,yB=y0+(d+o)*t,ytop=y0+d*t;roofSlab([[[-hw,yF,hd],[hw,yF,hd],[hw,yB,-hd],[-hw,yB,-hd]]],RM,S,th);
      polyMesh([[[w/2,H,d/2],[w/2,H,-d/2],[w/2,ytop,-d/2],[w/2,y0,d/2]],[[-w/2,H,-d/2],[-w/2,H,d/2],[-w/2,y0,d/2],[-w/2,ytop,-d/2]]],ogMat,10);
      if(d*t>.9)win(0,H+d*t*.45,zb,w*.5,d*t*.45,Math.PI,{noShade:true,hole:'pb'});skinPoly([[-w/2,H],[w/2,H],[w/2,ytop],[-w/2,ytop]],'pb',ogMat,0,-d/2,Math.PI);
      gut(-hw,hd+.05,hw,hd+.05,yF-.07);[-1,1].forEach(sx=>pipe(sx,1,yF-.07,hd+.05));snow(hd-.8,yF+.8*t+.14,-hw+.35,hw-.35);
      if(EX.pv)pvField(0,y0+d*.42*t+.1,d/2-d*.42,2*hw*.5,d/Math.cos(a)*.5,a,0);
      if(EX.dff){sky(-w*.36,d*.45,1);sky(w*.36,d*.45,1)}}
    else{let polys;const rr=Math.max(.3,w/2-d/2);
      if(roof==='walm')polys=[[[-hw,ye,hd],[hw,ye,hd],[rr,yr,0],[-rr,yr,0]],[[hw,ye,-hd],[-hw,ye,-hd],[-rr,yr,0],[rr,yr,0]],[[hw,ye,hd],[hw,ye,-hd],[rr,yr,0]],[[-hw,ye,-hd],[-hw,ye,hd],[-rr,yr,0]]];
      else polys=[[[-hw,ye,hd],[hw,ye,hd],[hw,yr,0],[-hw,yr,0]],[[hw,ye,-hd],[-hw,ye,-hd],[-hw,yr,0],[hw,yr,0]]];
      roofSlab(polys,RM,S,th);
      if(roof==='walm'){bar(V3(-rr,yr+.03,0),V3(rr,yr+.03,0),.13,M.cap,hg,10);[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([sx,sz])=>bar(V3(sx*rr,yr+.03,0),V3(sx*hw,ye+.03,sz*hd),.1,M.cap,hg,8));gut(-hw,hd+.05,hw,hd+.05,ye-.07);gut(-hw,-hd-.05,hw,-hd-.05,ye-.07);gut(hw+.05,-hd,hw+.05,hd,ye-.07);gut(-hw-.05,-hd,-hw-.05,hd,ye-.07)}
      else{bar(V3(-hw,yr+.03,0),V3(hw,yr+.03,0),.13,M.cap,hg,10);win(w/2+.02,H+.8,0,1.0,.9,Math.PI/2,{noShade:true,hole:'gr'});win(-w/2-.02,H+.8,0,1.0,.9,-Math.PI/2,{noShade:true,hole:'gl'});skinPoly([[-d/2,H],[d/2,H],[0,yr]],'gr',ogMat,w/2,0,Math.PI/2);skinPoly([[-d/2,H],[d/2,H],[0,yr]],'gl',ogMat,-w/2,0,-Math.PI/2);gut(-hw,hd+.05,hw,hd+.05,ye-.07);gut(-hw,-hd-.05,hw,-hd-.05,ye-.07)}
      [[1,1],[-1,1],[1,-1],[-1,-1]].forEach(([sx,sz])=>pipe(sx,sz,ye-.07,sz*(hd+.05)));{const sx2=roof==='walm'?hw-1.3:hw-.35;[1,-1].forEach(sz=>snow(sz*(hd-.8),ye+.8*t+.14,-sx2,sx2))}
      if(EX.gaube&&roof==='sattel'){const gw=Math.min(3.2,w*.36),zfr=d/2-.8,yb=y0+.8*t,yt=Math.min(yb+1.85,yr-.3),zbk=Math.min(zfr-.6,d/2-(yt-y0)/t),dep=zfr-zbk;const gm=facMat('anthrazit'),wh=Math.max(.6,yt-yb-.5),cy=(yb+yt)/2+.02,ga=(gw-.6)/2+.07,gb=wh/2+.07,yg=yb-.35;wbox(gw,yt-yg,dep-.2,gm,0,(yt+yg)/2,(zfr-.2+zbk)/2);[-1,1].forEach(sd=>wbox(gw/2-ga,yt-yg,.2,gm,sd*(ga+gw/2)/2,(yt+yg)/2,zfr-.1));wbox(2*ga,Math.max(.01,yt-cy-gb),.2,gm,0,(yt+cy+gb)/2,zfr-.1);wbox(2*ga,Math.max(.01,cy-gb-yg),.2,gm,0,(cy-gb+yg)/2,zfr-.1);box(gw+.3,.14,dep+.35,M.trim,0,yt+.07,(zfr+zbk)/2+.15,hg);win(0,cy,zfr+.02,gw-.6,wh,0,{rec:true,mat:gm})}
      if(EX.pv){const hz=d/4,wid=roof==='walm'?2*Math.max(1,w/2-hz)*.7:2*hw*.5;pvField(0,y0+hz*t+.1,(pvBack?-1:1)*(d/2-hz),wid,(d/2)/Math.cos(a)*.62,a,pvBack?Math.PI:0)}
      if(EX.dff){if(roof==='walm'){sky(-w*.22,d*.22,-1);sky(w*.22,d*.22,-1)}else{sky(-w*.36,d*.22,1);sky(w*.36,d*.22,1)}}}
    if(EX.kamin){const rr=Math.max(.3,w/2-d/2),cx=roof==='flach'?(EX.pv?w*.42:w*.22):roof==='walm'?Math.min(w*.22,rr):(roof==='pult'||pvBack)?w*.38:w*.22,cz=roof==='flach'?-d*.15:-Math.min(1.2,d*.18);const base=roof==='flach'?H:y0,at=roof==='flach'?H+.5:roof==='pult'?y0+(d/2-cz)*t:yr-Math.abs(cz)*t,top=at+(roof==='flach'?.9:1.0);box(.62,top-base,.62,M.chimney,cx,(top+base)/2,cz,hg);box(.8,.34,.8,M.gutter,cx,at,cz,hg);box(.76,.08,.76,M.dark,cx,top+.04,cz,hg)}
    // Weg zur Haustür, Briefkasten
    box(1.4,.04,16-(dz-.9),M.pave,px,.035,(16+dz-.9)/2,g);box(px+.7-(dx+1.0+sl),.04,1.8,M.pave,(px+.7+dx+1.0+sl)/2,.035,dz,g);
    box(.1,1.0,.1,M.trim,px+1.0,.5,15.3,g);box(.42,.34,.3,M.trim,px+1.0,1.12,15.3,g);
    // Stellplatz
    const st=cfg.stell;let gapS=null;
    if(st!=='keiner'){const cw=st==='doppel'?6.2:st==='garage'?3.8:3.4,cd=6.2,cx=-w/2-.7-cw/2,cz=d*.05;gapS=[cx-cw/2-.1,cx+cw/2+.1];
      box(cw,.04,16-(cz+cd/2),M.pave,cx,.03,(cz+cd/2+16)/2,g);box(cw,.04,cd,M.pave,cx,.03,cz,g);
      if(st==='garage'){wbox(cw,2.75,cd,egMat,cx,1.375,cz,g);box(cw+.24,.32,cd+.24,M.trim,cx,2.9,cz,g);box(cw-.9,2.2,.06,M.gdoor,cx,1.1,cz+cd/2+.02,g)}
      else{const nx=st==='doppel'?3:2;for(let i=0;i<nx;i++)[-1,1].forEach(b=>box(.14,2.55,.14,M.wood,cx-cw/2+.1+i*((cw-.2)/(nx-1)),1.275,cz+b*(cd/2-.1),g));box(cw+.3,.22,cd+.3,M.wood,cx,2.65,cz,g);box(cw+.4,.06,cd+.4,M.roofFlat,cx,2.79,cz,g);
        const car=(x,mat)=>{const c=carMesh(mat);c.position.set(x,.05,cz+.2);c.rotation.y=Math.PI/2;g.add(c)};
        if(st==='doppel'){car(cx-1.5,M.carB);car(cx+1.5,M.carW)}else car(cx,M.carB)}}
    // Wärmepumpe hinter dem Haus
    if(EX.wp){const wx=w*.02,wz=-d/2-.6;box(1.3,.1,.7,M.pave,wx,.05,wz,g);box(1.1,.92,.42,M.wp,wx,.56,wz,g);const fan=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.04,24),M.dark);fan.rotation.x=Math.PI/2;fan.position.set(wx-.12,.6,wz-.22);g.add(fan);box(.7,.03,.02,M.steel,wx-.12,.6,wz-.245,g);box(.03,.7,.02,M.steel,wx-.12,.6,wz-.245,g)}
    // Einfriedung mit Lücken für Weg und Einfahrt
    const zs=cfg.zaun;if(zs!=='offen'){const gaps=[[px-.8,px+.8]];if(gapS)gaps.push(gapS);
      const seg=(x1,z1,x2,z2)=>{const len=Math.hypot(x2-x1,z2-z1);if(len<.2)return;const mx=(x1+x2)/2,mz=(z1+z2)/2,ang=Math.atan2(x2-x1,z2-z1);if(zs==='hecke'){const m=box(.7,1.3,len,M.hedge,mx,.65,mz,g);m.rotation.y=ang}else{const n=Math.max(1,Math.round(len/2));for(let k=0;k<=n;k++){const tt=k/n;box(.1,1.1,.1,M.fence,x1+(x2-x1)*tt,.55,z1+(z2-z1)*tt,g)}for(let r=0;r<4;r++){const m=box(.04,.1,len,M.fence,mx,.25+r*.24,mz,g);m.rotation.y=ang}}};
      seg(-13,-11,-13,15.5);seg(13,-11,13,15.5);seg(-13,-11,13,-11);
      const fr=[-13];gaps.sort((p,q)=>p[0]-q[0]).forEach(([p,q])=>fr.push(p,q));fr.push(13);for(let i=0;i<fr.length;i+=2)seg(fr[i],15.5,fr[i+1],15.5)}
    {const am=new THREE.Mesh(new THREE.PlaneGeometry(w*1.5,d*1.5),M.ao);am.rotation.x=-Math.PI/2;am.position.y=.06;g.add(am)}
    dimG=new THREE.Group();dimG.visible=showDims;g.add(dimG);dimPts.length=0;
    {const f1=n=>n.toFixed(1).replace('.',',')+' m',dl2=(a,b,txt,tick)=>{[[a,b],[a.clone().add(tick),a.clone().sub(tick)],[b.clone().add(tick),b.clone().sub(tick)]].forEach(([p,q])=>{bar(p,q,.03,M.dim,dimG,6).castShadow=false});dimPts.push([a.clone().add(b).multiplyScalar(.5),txt])};
     const zd=d/2+4.9,xd=w/2+3.6;dl2(V3(-w/2,.14,zd),V3(w/2,.14,zd),'Breite '+f1(w),V3(0,0,.35));dl2(V3(xd,.14,-d/2),V3(xd,.14,d/2),'Tiefe '+f1(d),V3(.35,0,0));dl2(V3(w/2+1.3,0,-d/2-1.3),V3(w/2+1.3,sh.top,-d/2-1.3),'Höhe ca. '+f1(sh.top),V3(.25,0,.25));
     dimBox.innerHTML=dimPts.map(q=>`<span>${q[1]}</span>`).join('')}
    if(grassI){const pads=[[-w/2-.6,w/2+.6,-d/2-.6,d/2+.6],[tx-tw/2-.1,tx+tw/2+.1,d/2,d/2+td+1.6+kh*2],[dx,px+.75,dz-1,dz+1],[px-.75,px+.75,dz-1,16.2]];if(gapS)pads.push([gapS[0]-.05,gapS[1]+.05,d*.05-3.2,16.2]);if(EX.wp)pads.push([w*.02-.7,w*.02+.7,-d/2-1,-d/2]);const o=new THREE.Object3D();grassP.forEach(([x,z,r,sc],i)=>{let ok=true;for(const q of pads)if(x>q[0]&&x<q[1]&&z>q[2]&&z<q[3]){ok=false;break}o.position.set(x,.02,z);o.rotation.y=r;o.scale.setScalar(ok?sc:0);o.updateMatrix();grassI.setMatrixAt(i,o.matrix)});grassI.instanceMatrix.needsUpdate=true}
    placeCam();
    if(typeof hour==='number')setTime();
  }
  buildWorld();
  if(!lite){try{const rt=new THREE.WebGLCubeRenderTarget(256,{format:THREE.RGBFormat,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter});cubeCam=new THREE.CubeCamera(.5,400,rt);cubeCam.position.set(0,2.4,0);scene.add(cubeCam);M.glass.envMap=rt.texture;M.glass.envMapIntensity=.6}catch(e){cubeCam=null}}
  // camera / orbit
  const cam=new THREE.PerspectiveCamera(32,4/3,.1,600);
  let yaw=.75,pitch=.25,yawT=.75,pitchT=.25,dist=28,distT=28,drag=false,lx=0,ly=0;
  placeCam=function(){const{w,d}=dims();distT=Math.max(27,Math.max(w,d)*2.9)+(cfg.stell!=='keiner'?2:0)};
  const VIEWS={front:[0,.22],ecke:[.75,.25],seite:[Math.PI/2,.22],hinten:[Math.PI,.26],oben:[.6,1.05]};let hold=false;
  function view(n){const v=VIEWS[n];if(!v)return;hold=true;const tau=Math.PI*2;yawT=v[0]+Math.round((yaw-v[0])/tau)*tau;pitchT=v[1]}
  function updCam(){const{w,d}=dims();const bung=cfg.model==='bung';const cy=bung?1.8:3.2;yaw+=(yawT-yaw)*.08;pitch+=(pitchT-pitch)*.08;dist+=(distT-dist)*.08;const D=Math.min(41,dist*(cam.aspect<1.2?Math.min(1.5,1.2/cam.aspect):1));cam.position.set(Math.sin(yaw)*Math.cos(pitch)*D,Math.max(1.2,Math.sin(pitch)*D+1.5),Math.cos(yaw)*Math.cos(pitch)*D);cam.lookAt(0,cy,0)}
  const dom=renderer.domElement;
  dom.style.touchAction='pan-y';const pts=new Map();let pinch0=0,dist0=0;
  dom.addEventListener('pointerdown',e=>{pts.set(e.pointerId,[e.clientX,e.clientY]);try{dom.setPointerCapture(e.pointerId)}catch(x){}hold=true;$$('[data-view]').forEach(x=>x.setAttribute('aria-pressed','false'));if(pts.size===1){drag=true;lx=e.clientX;ly=e.clientY}else if(pts.size===2){drag=false;const [a,b]=[...pts.values()];pinch0=Math.hypot(a[0]-b[0],a[1]-b[1]);dist0=distT}});
  dom.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2){const [a,b]=[...pts.values()];const dd=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch0>0&&dd>0)distT=Math.max(12,Math.min(38,dist0*pinch0/dd));return}if(!drag)return;const dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;yawT-=dx*.007;if(e.pointerType!=='touch')pitchT=Math.max(.06,Math.min(1.1,pitchT+dy*.005))});
  const pUp=e=>{pts.delete(e.pointerId);if(!pts.size){drag=false;pinch0=0}else if(pts.size===1){const [q]=[...pts.values()];lx=q[0];ly=q[1];drag=true;pinch0=0}};
  dom.addEventListener('pointerup',pUp);dom.addEventListener('pointercancel',pUp);
  dom.addEventListener('wheel',e=>{e.preventDefault();distT=Math.max(12,Math.min(38,distT+e.deltaY*.02))},{passive:false});
  // day / evening
  var mode='tag',hour=14.5;
  const _a=new THREE.Color(),_b=new THREE.Color(),mixC=(t,a,b,k)=>t.copy(_a.set(a)).lerp(_b.set(b),k),sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
  function sunAt(hr){const th=(ORI[cfg.ausr]??180)*Math.PI/180,phi=(90+(hr-6)/14*180)*Math.PI/180,elv=Math.max(4,Math.sin(Math.PI*(hr-5.2)/16.2)*50),e=elv*Math.PI/180,rel=phi-th,R=40;return{p:[-Math.sin(rel)*Math.cos(e)*R,Math.sin(e)*R,Math.cos(rel)*Math.cos(e)*R],el:elv}}
  function setTime(m){if(m==='tag')hour=14.5;else if(m==='abend')hour=20.25;else if(typeof m==='number'&&isFinite(m))hour=Math.max(6,Math.min(20.5,m));
    const s=sunAt(hour),k=1-sm((s.el-12)/14),wk=1-sm((s.el-10)/28),U=skyMat.uniforms;
    mixC(U.top.value,0x3f79c4,0x1b2848,k);mixC(U.mid.value,0x9cc1e8,0x6b5a7a,k);mixC(U.bot.value,0xdfe9f0,0xf0a26a,k);mixC(U.sunC.value,0xfff4e0,0xff9a50,wk);U.sunD.value.set(s.p[0],s.p[1],s.p[2]).normalize();U.cl.value=.8-.3*k;mixC(U.clC.value,0xffffff,0xf2b08a,k);
    mixC(scene.fog.color,0xdfe9f0,0x3a3450,k);sun.intensity=SUN*(1-k)+.4*k;mixC(sun.color,0xfff2e0,0xffa866,wk);sun.position.set(s.p[0],s.p[1],s.p[2]);hemi.intensity=HEMI*(1-.6*k);mixC(hemi.color,0xcfe0ff,0x50508a,k);renderer.toneMappingExposure=EXP*(1-k)+.95*k;
    const on=sm((k-.55)/.3);lamps.concat(houseLamps).forEach(l=>l.intensity=1.6*on);M.lamp.emissiveIntensity=.25+1.6*on;
    rooms.forEach(r=>{const u=r.material.uniforms;u.lit.value=r.userData.lit?on:0;u.day.value=1-k});M.glass.opacity=.42-.26*on;M.pool.opacity=.5*on;M.poolR.opacity=.55*on;if(NBL)NBL.emissiveIntensity=1.1*on;
    glassMeshes.forEach(gl=>{gl.material.emissive.set(0xffc87a);gl.material.emissiveIntensity=.55*on;gl.material.opacity=.42+.4*on});
    envDirty=true;mode=k>.5?'abend':'tag';$$('[data-time]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.time===mode));
    const sl=el.querySelector('[data-sun]');if(sl){if(+sl.value!==hour)sl.value=hour;const o=el.querySelector('[data-sunout]');if(o)o.textContent=Math.floor(hour)+':'+String(Math.round(hour%1*60)).padStart(2,'0')+' Uhr'}}
  $$('[data-time]').forEach(b=>b.onclick=()=>setTime(b.dataset.time));
  function updDims(){const W=el.clientWidth,H=el.clientHeight,v=new THREE.Vector3();[...dimBox.children].forEach((sp,i)=>{const d=dimPts[i];if(!d)return;v.copy(d[0]).project(cam);sp.style.display=v.z>1?'none':'';sp.style.transform=`translate(${((v.x*.5+.5)*W).toFixed(1)}px,${((-v.y*.5+.5)*H).toFixed(1)}px) translate(-50%,-50%)`})}
  function showDim(on){showDims=!!on;if(dimG)dimG.visible=showDims;dimBox.hidden=!showDims;if(showDims)updDims()}
  function focus(k,v){const F={stell:[-.8,.34],tuer:[1.25,.2],terr:[.3,.3],ausr:[.6,1.0]},X={wp:[Math.PI+.5,.3],pergola:[.3,.3],balkon:[.3,.26]};let t=k==='ex'?X[v]:F[k];if(k==='stell'&&v==='keiner')t=null;if(t){hold=true;const tau=Math.PI*2;yawT=t[0]+Math.round((yaw-t[0])/tau)*tau;pitchT=t[1];$$('[data-view]').forEach(x=>x.setAttribute('aria-pressed','false'))}else if((k==='ex'&&/pv|gaube|dff|kamin/.test(v)||/^(roof|neigung|ueber|dach)$/.test(k))&&pitchT<.36)pitchT=.46}
  function shot(cap){updCam();renderFrame();const c=renderer.domElement,o=document.createElement('canvas');o.width=c.width;o.height=c.height;const x=o.getContext('2d');x.drawImage(c,0,0);const s=o.width/1200;x.fillStyle='rgba(14,21,16,.72)';x.fillRect(0,o.height-60*s,o.width,60*s);x.fillStyle='#efeae0';x.font=`600 ${22*s}px Barlow, sans-serif`;x.textBaseline='middle';x.fillText('Esterbauer Holzbau · '+cap,24*s,o.height-30*s);return o.toDataURL('image/jpeg',.92)}
  /* ---- Bildaufbau: weiches Umgebungslicht in Ecken und Nischen (starke Geräte), Qualitätsstufen, sanfter Umbau ---- */
  let post=null,dStep=0,mT=0,mS=0,mN=0,mGood=0;
  if(Q===2)post=mkAO(renderer);
  function renderFrame(){if(post)post.render(scene,cam,grassI);else renderer.render(scene,cam)}
  function degrade(){dStep++;if(dStep===1){if(post){post.dispose();post=null}renderer.setPixelRatio(Math.min(1.25,devicePixelRatio));resize()}else if(dStep===2){if(grassI)grassI.visible=false;cubeCam=null;sun.shadow.mapSize.set(1024,1024);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}else{renderer.setPixelRatio(1);resize()}}
  function watch(){const now=performance.now();if(mT){const dt=now-mT;if(dt<400){mS+=dt;mN++}}mT=now;if(mN>=45){const avg=mS/mN;mS=0;mN=0;if(avg>40){mGood=0;degrade()}else if(++mGood>=3)dStep=9}}
  const xf=document.createElement('canvas');xf.className='v-xf';renderer.domElement.after(xf);const xfc=xf.getContext('2d');
  function rebuildX(){let sn=false;if(ok&&visible&&!reduce&&xfc){try{renderFrame();const c=renderer.domElement;xf.width=Math.max(2,c.width>>1);xf.height=Math.max(2,c.height>>1);xfc.drawImage(c,0,0,xf.width,xf.height);xf.style.transition='none';xf.style.opacity=1;sn=true}catch(e){}}
    rebuild();if(sn){try{updCam();renderFrame()}catch(e){}requestAnimationFrame(()=>{xf.style.transition='opacity .5s ease';xf.style.opacity=0})}}
  function resize(){const r=el.getBoundingClientRect();renderer.setSize(r.width,r.height,false);cam.aspect=r.width/r.height;cam.fov=cam.aspect<.8?46:cam.aspect<1.2?38:32;cam.updateProjectionMatrix();if(post){const sz=renderer.getDrawingBufferSize(new THREE.Vector2());post.size(sz.x,sz.y)}}
  addEventListener('resize',resize);resize();
  let visible=false,alive=true;const io=new IntersectionObserver(es=>visible=es[0].isIntersecting,{threshold:.05});io.observe(el);
  const cmp=el.querySelector('.compass span');let cmpA=null;
  function updCompass(){if(!cmp)return;const th=(ORI[cfg.ausr]??180)*Math.PI/180,nx=Math.sin(th),nz=Math.cos(th),sx=nx*Math.cos(yaw)-nz*Math.sin(yaw),sy=-nx*Math.sin(yaw)-nz*Math.cos(yaw),A=Math.atan2(sx,sy);if(cmpA===null||Math.abs(A-cmpA)>.005){cmpA=A;cmp.style.transform=`rotate(${A}rad)`}}
  let frames=0,ok=false;
  function lit(){const gl=renderer.getContext(),c=renderer.domElement,px=new Uint8Array(4);let sum=0;[[.5,.96],[.15,.9],[.85,.9],[.5,.55]].forEach(([x,y])=>{gl.readPixels(Math.floor(c.width*x),Math.floor(c.height*y),1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);sum+=px[0]+px[1]+px[2]});return sum>60}
  function shutdown(){alive=false;io.disconnect();removeEventListener('resize',resize);try{renderer.dispose();renderer.forceContextLoss()}catch(e){}}
  function fail(why){if(failed)return;failed=true;shutdown();renderer.domElement.remove();vig.remove();dimBox.remove();xf.remove();setTimeout(()=>opt.onFail&&opt.onFail(why))}
  renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();fail('lost')});
  function loop(){if(!alive)return;requestAnimationFrame(loop);if(!visible)return;if(!drag&&!reduce&&!hold)yawT+=.0018;updCam();updCompass();if(showDims)updDims();if(!reduce){const tn=performance.now()/1000;WIND.value=tn;skyMat.uniforms.tm.value=tn}if(envDirty&&cubeCam&&performance.now()-envT>300){envDirty=false;envT=performance.now();try{g.visible=false;cubeCam.update(renderer,scene)}catch(e){}g.visible=true}try{renderFrame()}catch(e){if(post){post=null;return}fail('render');return}
    if(!ok&&++frames===3){if(lit()){ok=true;opt.onReady&&opt.onReady()}else fail('black')}else if(ok&&!pin&&dStep<3)watch()}
  try{rebuild();setTime('tag')}catch(e){console.error('3D',e&&e.stack||e);fail('build');return null}loop();
  cleanup.push(shutdown);
  return{rebuild:rebuildX,setTime,view,focus,dims:showDim,shot};
}
P.haeuser=()=>`${phero('modern','<span>Unsere Häuser</span>','Für jeden Lebensentwurf<br>das passende <em>Holzhaus.</em>','Vom barrierefreien Bungalow über das moderne Einfamilienhaus bis zum Doppelhaus oder Gewerbebau: individuell geplant, in unserer Halle in Moosdorf vorgefertigt und schlüsselfertig umgesetzt.')}
<section class="section light s-show"><div class="wrap">
  ${HOUSES.map((h,i)=>`<a class="hrow${i%2?' rev':''}" href="/haeuser/${h.slug}"><span class="hrow-img"><img src="${im(h.img)}" alt="${h.name} von Esterbauer Holzbau" data-par></span><span class="hrow-t"><span class="n">0${i+1} <i>/ 06</i></span><span class="k">${h.tag}</span><span class="t" data-split>${h.name}</span><span class="p">${h.short}</span><span class="lnk">Haustyp entdecken ${arr}</span></span></a>`).join('')}
</div></section>
<section class="section"><div class="wrap grid2">
  <div class="reveal"><span class="eyebrow">Bewährte Grundformen · Frei anpassbar</span><h2 class="h-l">Drei Größen, vier Dächer – <em>volle Freiheit.</em></h2><p class="lead mute">Als klaren Ausgangspunkt bieten wir vorgefertigte Einfamilienhäuser in 116, 139 und 164 m² sowie Bungalows in 95 und 105 m² – jeweils mit vier Dachformen und wahlweise Kniestock oder Vollgeschoß. Jeder Grundriss lässt sich exakt auf Ihr Grundstück anpassen.</p><div class="btns"><a class="btn solid" href="/konfigurator">Jetzt in 3D konfigurieren ${arr}</a></div></div>
  <div class="reveal">${roofCards()}</div>
</div></section>
<section class="section light"><div class="wrap grid2">
  <div class="img ratio-43 reveal"><img src="${im('bung6')}" alt="Esterbauer Holz-Bungalow mit überdachter Terrasse"></div>
  <div class="reveal"><span class="eyebrow">Wohnen in Holz</span><h2 class="h-m">Gebaut für heute und <em>kommende Generationen.</em></h2><div class="prose"><p>Ganz gleich, ob modern, traditionell oder barrierefrei auf einer Ebene: Jedes Esterbauer-Haus vereint geprüfte Baubiologie, zertifiziertes Holz und einen dampfdiffusionsoffenen Wandaufbau. Das Ergebnis ist ein ruhiges, ausgeglichenes Wohnklima bei dauerhaft niedrigen Betriebskosten.</p></div></div>
</div></section>
${ctaBlock(false)}`;
/* ===== Unterseiten mit eigenen Szenen: Über uns, Holzbau 4.0, Referenz ===== */
const YRS=[['1982','Ausbildung und Abschluss als Zimmermann und Säger'],['1990','Acht Jahre Verantwortung als Sägewerksleiter'],['1992','Gründung des Familienbetriebs als Zimmerer – später Hausbau',1],['1995','Start im Blockhausbau mit finnischen Partnerproduzenten'],['2001','Übernahme eines eigenen Zimmereibetriebs'],['2004','Entwicklung des hochdämmenden Wandaufbaus Wood-Mega-Therm'],['2006','WWF Panda-Award – erster FSC-zertifizierter Holzbaubetrieb Europas',1],['2008','Anspruchsvolle Architekturprojekte – u. a. Zusammenarbeit mit Zaha Hadid'],['2010','Eröffnung des eigenen Werks & Bürostandorts in Furkern',1],['Heute','25 Fachkräfte, Generalunternehmen & Holzbau 4.0']];
const pad2=n=>String(n).padStart(2,'0');
P.ueberuns=()=>`${phero('media/eb/eb_05.webp','<span>Über uns · Familienbetrieb seit 1992</span>','Verwurzelt im Innviertel.<br>Zuhause im <em>Holzbau.</em>','Ehrliche Beratung, eigene Vorfertigung in Moosdorf und 25 Fachkräfte unter einem Dach.')}
<section class="section light"><div class="wrap grid2" style="align-items:center">
  <div class="img ratio-34 b-img"><img src="${im('kh')}" alt="Karl-Heinz Esterbauer, Gründer und Geschäftsführer"></div>
  <div class="reveal"><span class="eyebrow">Unsere Geschichte</span><h2 class="h-m">Vom Zimmererhandwerk <em>zum eigenen Werk.</em></h2>
  <div class="prose" style="margin-top:16px"><p>Gründer Karl-Heinz Esterbauer lernte Zimmermann und Säger, leitete acht Jahre ein Sägewerk und gründete 1992 den Familienbetrieb. Über finnische Blockhaus-Partnerschaften wuchs daraus die eigene Elementfertigung in Österreich.</p><p>2006 zeichnete der WWF Esterbauer mit dem Panda-Award aus – als ersten FSC-zertifizierten Holzbaubetrieb Europas. Seit 2010 fertigen 25 Mitarbeiterinnen und Mitarbeiter im eigenen Werk in Furkern bei Moosdorf.</p></div></div>
</div></section>
<section class="section"><div class="wrap">
  <span class="eyebrow">Meilensteine · 1982 bis heute</span><h2 class="h-m" style="margin-bottom:28px">Über 40 Jahre <em>Erfahrung mit Holz.</em></h2>
  <div class="yrs-grid">${YRS.map(([y,t,b])=>`<div class="yr-card${b?' big':''}"><b>${y}</b><p>${t}</p></div>`).join('')}</div>
</div></section>
<section class="section light"><div class="wrap">
  <h2 class="h-l" style="margin-bottom:32px">Familienbetrieb in <em>zweiter Generation.</em></h2>
  <div class="team reveal">
    <div class="member"><div class="img b-img"><img src="${im('p_kh')}" alt="Karl-Heinz Esterbauer"></div><div class="t"><b>Karl-Heinz Esterbauer</b><small>Geschäftsführer · Vertrieb &amp; Visionen</small><a href="mailto:vertrieb@esterbauer-haus.com">vertrieb@esterbauer-haus.com</a><a href="tel:+4377482019914">T +43 7748 20 199 14</a></div></div>
    <div class="member"><div class="img b-img"><img src="${im('p_ve')}" alt="Veronika Esterbauer"></div><div class="t"><b>Veronika Esterbauer</b><small>Vermietung &amp; Verwaltung</small><a href="mailto:verwaltung@esterbauer-haus.com">verwaltung@esterbauer-haus.com</a><a href="tel:+4377482019921">T +43 7748 20 199 21</a></div></div>
    <div class="member"><div class="img b-img"><img src="${im('p_da')}" alt="Daniel Esterbauer"></div><div class="t"><b>Daniel Esterbauer</b><small>Bauleitung · Holzbaumeister</small><a href="mailto:bauleitung@esterbauer-haus.com">bauleitung@esterbauer-haus.com</a><a href="tel:+43774820199">T +43 7748 20 199</a></div></div>
  </div>
</div></section>
<section class="split"><div class="img b-img"><img src="${im('furkern')}" alt="Esterbauer Holzbau Standort Furkern in Moosdorf"></div><div class="txt reveal"><span class="eyebrow">Werk &amp; Büro · Furkern 15</span><h2 class="h-m">Besuchen Sie uns <em>in Moosdorf.</em></h2><div class="prose"><p>Planung, Beratung und Elementfertigung unter einem selbst gebauten Holzdach – erleben Sie Materialien im Original, bevor Ihr Haus verladen wird.</p></div><div class="btns"><a class="btn solid" href="/kontakt">Besuch vereinbaren ${arr}</a><a class="btn" href="/jobs">Offene Stellen</a></div></div></section>
${ctaBlock(true)}
<section class="eb-feature eb-end-band"><div class="wrap eb-feature-in">
  <div><span class="eyebrow">Persönlich aus Moosdorf · Seit 1992</span><h2 class="h-l">Lieber gleich<br><em>miteinander sprechen?</em></h2><p class="lead">Furkern 15 · 5141 Moosdorf · Österreich &amp; Bayern</p></div>
  <div class="btns"><a class="btn eb-btn-inv" href="tel:+43774820199">T +43 7748 20 199</a><a class="btn eb-btn-ghost" href="/kontakt" data-want="Erstgespräch">Erstgespräch vereinbaren ${arr}</a></div>
</div></section>`;

const H40=[
 ['h40_3','Serielle Sanierung','Neubau-Niveau <em>für den Bestand.</em>','Serielle Sanierung mit vorgefertigten Holzelementen','Mit seriell vorgefertigten Holzrahmen-Fassaden und Dachelementen bringen wir Bestandsgebäude rasch auf energetisches Neubau-Niveau – sauber, leise und bei minimaler Störung im laufenden Betrieb oder bewohnten Bestand. Auf Wunsch liefern wir die Elemente direkt mit integrierter Photovoltaik.',[['Wirtschaftlicher Vorteil','Vorfertigung im Werk Furkern: planbare Kosten, kurze Montagezeit und rasche energetische Entlastung.'],['Ablauf in fünf Schritten','Bestandsaufnahme · CAD-Werkplanung inkl. Statik &amp; Bauphysik · Förderhinweis · Terminierte Produktion · Kranmontage vor Ort.']]],
 ['h40_2','Holz + Beton + Stahl + Glas','Holzhybridbau: Tragkraft trifft <em>Ökologie.</em>','Holzhybrid-Bürogebäude','Wo Mehrgeschoßigkeit, große Spannweiten oder Brandschutz es verlangen, kombinieren wir bewährte Tragstrukturen aus Beton und Stahl mit einer hochwärmedämmenden, schlanken Gebäudehülle aus Holz. Das Ergebnis spart Bauzeit, gewinnt Nutzfläche und verbessert die CO₂-Bilanz spürbar.',[['Höhere Nutzfläche','durch schlanke, hochdämmende Holzwände'],['Kurze Rohbauzeit','dank paralleler Vorfertigung in Furkern'],['Klare ESG-Wirkung','CO₂-Speicher Holz mit FSC-Nachweis'],['Architektonische Freiheit','kombinierbar mit Glas, Stahl &amp; Beton']]],
 ['h40_5','Aufstockung &amp; Nachverdichtung','Neuen Raum schaffen <em>ohne Flächenverbrauch.</em>','Aufstockung in Holzbauweise','Vertikale Nachverdichtung erschließt Wohn- und Arbeitsraum genau dort, wo Infrastruktur bereits vorhanden ist – ganz ohne zusätzliche Bodenversiegelung. Das geringe Eigengewicht vorgefertigter Holzelemente schont bestehende Fundamente und hält die Baustellenphase über bewohnten Geschoßen kurz.',[]],
 ['w_wand','Modulbauweise · Seriell gefertigt','Präzise genormt. <em>Schnell bezugsfertig.</em>','Vorgefertigte Wandelemente mit eingebauten Fenstern in der Halle in Furkern','Vorgefertigte Raum- und Wandmodule entstehen wettergeschützt in Serie und werden vor Ort in kürzester Zeit zu fertigen Wohnanlagen, Büros, Kindergärten oder Funktionsbauten zusammengesetzt. Weniger Verschnitt, planbare Kosten und konstant hohe Ausführungsqualität.',[]]];
P.holzbau40=()=>`${phero('oposter','<span>Holzbau 4.0 · Bestand &amp; Serie</span>','Vorfertigung für Bestand,<br><em>Wohnbau und Gewerbe.</em>','Serielle Sanierung, Holzhybridbau, Aufstockung und Modulbau: Industrielle Präzision aus unserer Halle in Furkern – skaliert für Bauträger, Gemeinden, Architekten und Unternehmen.',VID.oberndorf)}
<section class="section light s-show"><div class="wrap">
  <div class="show-head"><span class="eyebrow">Vier zukunftsfähige Bauweisen</span><h2 class="h-l">Schneller bauen. <em>Weniger versiegeln.</em></h2></div>
  ${H40.map(([k,ey,t,alt,x,pts],i)=>`<div class="hrow st${i%2?' rev':''}"><span class="hrow-img" data-zoom="${k}"><img src="${im(k)}" alt="${alt}" data-par></span><div class="hrow-t"><span class="n">0${i+1} <i>/ 04</i></span><span class="k">${ey}</span><h3 class="t" data-split>${t}</h3><p class="p">${x}</p>${pts.length?`<ul class="pts">${pts.map(([b,s])=>`<li><b>${b}</b><span>${s}</span></li>`).join('')}</ul>`:''}</div></div>`).join('')}
</div></section>
<section class="section"><div class="wrap"><div class="grid2" style="align-items:end;margin-bottom:clamp(28px,4vw,56px)"><div class="reveal"><span class="eyebrow">Einblick ins Werk · Furkern bei Moosdorf</span><h2 class="h-l">Wo Serie und <em>Handwerk</em> zusammenkommen.</h2></div></div><div class="reveal">${gallery(['w_halle','w_halle2','w_putz2','w_stapler','w_stapel'])}</div></div></section>
<section class="s-say" data-scene><div class="pin"><div class="wrap">
  <span class="eyebrow">Ökologischer Anspruch</span>
  <p class="say" data-fill>Wir verarbeiten aus Überzeugung nachwachsende und recycelte Dämmstoffe wie Holzfaser, Zellulose, Stroh oder Blähglas. Damit nicht nur das Raumklima stimmt, sondern jedes Gebäude dauerhaft CO₂ bindet.</p>
  <div class="sig say-end"><span><b>Esterbauer Holzbau als Generalunternehmer</b>Lassen Sie uns Ihr Projekt gemeinsam durchrechnen</span><a class="btn solid" href="/kontakt">Projekt anfragen ${arr}</a></div>
</div></div></section>
${ctaBlock(true)}
<section class="eb-feature eb-end-band"><div class="wrap eb-feature-in">
  <div><span class="eyebrow">Persönlich aus Moosdorf · Seit 1992</span><h2 class="h-l">Lieber gleich<br><em>miteinander sprechen?</em></h2><p class="lead">Furkern 15 · 5141 Moosdorf · Österreich &amp; Bayern</p></div>
  <div class="btns"><a class="btn eb-btn-inv" href="tel:+43774820199">T +43 7748 20 199</a><a class="btn eb-btn-ghost" href="/kontakt" data-want="Erstgespräch">Erstgespräch vereinbaren ${arr}</a></div>
</div></section>`;

P.referenz=(slug)=>{const r=REFS.find(x=>x.slug===slug);if(!r)return P.notfound();const i=REFS.indexOf(r);const next=REFS[(i+1)%REFS.length];const rest=r.imgs.slice(1);
 return `${phero(r.video?'oposter':r.imgs[0],`<a href="/referenzen">Referenzen</a><span>/</span><span>${r.typ}</span>`,`${r.fam}<br><em>${r.ort}</em>`,'',r.video?VID.oberndorf:null)}
<section class="section light s-ref"><div class="wrap">
  <div class="rf-facts">${r.facts.map(([b,s],j)=>`<div class="b-up" style="--d:${j*.1}s"><b>${b}</b><small>${s}</small></div>`).join('')}</div>
  <div class="grid2 rf-body" style="align-items:start"><div class="reveal"><span class="eyebrow">${pad2(i+1)} / ${pad2(REFS.length)} ${r.fam===r.typ?'':' · '+r.typ}</span><h2 class="h-l">Das <em>Projekt.</em></h2></div>
  <div class="prose reveal"><p>${r.text}</p><p>Sie planen ein ähnliches Bauvorhaben in Salzburg, Oberösterreich oder Bayern? Gerne besprechen wir Ihre Ideen unverbindlich bei uns in Furkern oder direkt am Grundstück.</p><a class="btn solid" href="/kontakt" data-want="Erstgespräch">Projekt unverbindlich besprechen ${arr}</a></div></div>
  ${rest.length?`<div class="rgal n${rest.length}">${rest.map(k=>`<span class="hrow-img" data-zoom="${k}"><img src="${im(k)}" alt="${r.fam}, ${r.ort}" data-par></span>`).join('')}</div>`:''}
</div></section>
${nextB('referenzen/'+next.slug,'Nächste Referenz · '+next.ort,next.fam,next.video?'oposter':next.imgs[0])}`};
/* ===== Version 3: Einstieg mit drei Bereichen, Architekten, Projekte ===== */
const GATE=[
 ['architekten','Architektur','Ihr Entwurf, millimetergenau in Holz gebaut.','media/eb/eb_01.webp','Gebaute Holzarchitektur in Bergheim','Werkplanung · Holzhybrid · Gebaute Referenzen'],
 ['privat','Privat','Holzhaus bauen, aufstocken, gesund wohnen.','media/eb/hero.webp','Esterbauer Architektur in Holz – Wohnhaus','Häuser · Ablauf & FAQ · 3D-Konfigurator · Rundgang'],
 ['projekte','Projekte','Wohnbau, Gewerbe &amp; Holzbau 4.0.','h40_2','Modernes Holzhybrid-Firmengebäude von Esterbauer Holzbau','Serielle Sanierung · Hybrid · Doppelhaus · Gewerbe']
];
P.home=()=>`<section class="s-mask s-open" data-scene id="top"><div class="pin">
  <div class="mk-img tri">${GATE.map(([h,t,x,k,alt,subs],i)=>`<a class="tp" href="/${h}"><img data-full src="${im(k)}" alt="${alt}" fetchpriority="high"><span class="tp-t"><i>0${i+1} / 03</i><b>${t}</b><em>${x}</em><small class="tp-sub">${subs}</small><u class="gt-go">Bereich öffnen ${arr}</u></span></a>`).join('')}</div>
  <svg class="mk-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><mask id="mkMtop" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="900"><rect x="0" y="0" width="1600" height="900" fill="#fff"/><g class="mk-g"><text x="800" y="590" text-anchor="middle" font-size="520" fill="#000" data-ch="2">Holz.</text></g></mask></defs><rect x="0" y="0" width="1600" height="900" fill="#1b211c" mask="url(#mkMtop)"/></svg>
  <svg class="mk-svg mk-wood-fx" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <pattern id="ebWoodPat" patternUnits="userSpaceOnUse" patternContentUnits="userSpaceOnUse" width="1600" height="900">
        <image href="media/eb/wood_texture.webp?v=25" xlink:href="media/eb/wood_texture.webp?v=25" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice"/>
      </pattern>
      <linearGradient id="ebWoodSide" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#5d3a1a"/>
        <stop offset="55%" stop-color="#3b230e"/>
        <stop offset="100%" stop-color="#1e1106"/>
      </linearGradient>
      <linearGradient id="ebWoodGloss" x1="0%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stop-color="#fff0cf" stop-opacity="0.28"/>
        <stop offset="38%" stop-color="#ffffff" stop-opacity="0.04"/>
        <stop offset="72%" stop-color="#221205" stop-opacity="0.16"/>
        <stop offset="100%" stop-color="#120902" stop-opacity="0.34"/>
      </linearGradient>
      <filter id="ebWoodShadow" x="-15%" y="-15%" width="130%" height="145%">
        <feDropShadow dx="10" dy="22" stdDeviation="18" flood-color="#050806" flood-opacity="0.82"/>
      </filter>
      <filter id="ebWoodBevel" x="-10%" y="-10%" width="120%" height="120%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="3.2" result="blur"/>
        <feSpecularLighting in="blur" surfaceScale="5" specularConstant="0.72" specularExponent="22" lighting-color="#ffe7bc" result="spec">
          <fePointLight x="360" y="80" z="340"/>
        </feSpecularLighting>
        <feComposite in="spec" in2="SourceAlpha" operator="in" result="specIn"/>
        <feOffset in="SourceAlpha" dx="-4" dy="-5" result="offInner"/>
        <feComposite in="SourceAlpha" in2="offInner" operator="out" result="innerEdge"/>
        <feGaussianBlur in="innerEdge" stdDeviation="2.4" result="innerBlur"/>
        <feFlood flood-color="#1c0f05" flood-opacity="0.72" result="darkColor"/>
        <feComposite in="darkColor" in2="innerBlur" operator="in" result="innerShade"/>
        <feMerge>
          <feMergeNode in="SourceGraphic"/>
          <feMergeNode in="innerShade"/>
          <feMergeNode in="specIn"/>
        </feMerge>
      </filter>
    </defs>
    <g class="mk-w-g">
      <text class="mk-w-tx" x="800" y="590" text-anchor="middle" font-size="520" fill="#180e05" transform="translate(8 11)" filter="url(#ebWoodShadow)">Holz.</text>
      <text class="mk-w-tx" x="800" y="590" text-anchor="middle" font-size="520" fill="url(#ebWoodSide)" transform="translate(6 8)">Holz.</text>
      <text class="mk-w-tx" x="800" y="590" text-anchor="middle" font-size="520" fill="url(#ebWoodSide)" transform="translate(4 5.5)">Holz.</text>
      <text class="mk-w-tx" x="800" y="590" text-anchor="middle" font-size="520" fill="#593818" transform="translate(2 3)">Holz.</text>
      <text class="mk-w-tx" x="800" y="590" text-anchor="middle" font-size="520" fill="url(#ebWoodPat)" filter="url(#ebWoodBevel)">Holz.</text>
      <text class="mk-w-tx" x="800" y="590" text-anchor="middle" font-size="520" fill="url(#ebWoodGloss)">Holz.</text>
      <text class="mk-w-tx" x="800" y="590" text-anchor="middle" font-size="520" fill="none" stroke="rgba(255,230,182,0.34)" stroke-width="1.3">Holz.</text>
    </g>
  </svg>
  <div class="mk-pre wrap"><h1 class="claim" data-nosplit aria-label="Architektur. In Holz gedacht. – Esterbauer Holzbau">Architektur. <em>In Holz gedacht.</em></h1><span class="mk-r">Holzbau · Österreich und Bayern</span></div>
  <button type="button" class="mk-scroll" id="openScrollBtn" aria-label="Nach unten scrollen"><span>Scroll down</span><i aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg></i></button>
</div></section>
<section class="section light eb-intro"><div class="wrap">
  <div class="grid2" style="align-items:start">
    <div class="reveal"><span class="eyebrow">Unsere Haltung</span><h2 class="h-l">Raum für<br><em>besondere Ideen.</em></h2></div>
    <div class="reveal txt-stack">
      <p class="lead">Wir realisieren anspruchsvolle Architektur in Holz. Gemeinsam mit Architekten und Bauherren schaffen wir Gebäude mit Charakter und Bestand – trocken vorgefertigt in unserer Halle in Moosdorf und als Generalunternehmer schlüsselfertig übergeben.</p>
      <p class="txt-body">Jedes Bauvorhaben beginnt mit einem ehrlichen Gespräch über Grundstück, Budget und Lebensweise. Ob modernes Einfamilienhaus, barrierefreier Bungalow, massives Blockhaus oder mehrgeschoßiges Mehrparteienhaus: Sie haben vom ersten Entwurf bis zur Schlüsselübergabe einen festen Ansprechpartner.</p>
      <div class="btns" style="margin-top:8px"><a class="btn solid" href="/privat">Für Privatkunden ${arr}</a><a class="btn" href="/haeuser">Unsere Häuser</a></div>
    </div>
  </div>
  <div class="txt-pillars">
    <article class="reveal"><span class="tp-num">01</span><h3>Gesundes Wohnklima</h3><p>Diffusionsoffene Holzkonstruktionen mit ökologischer Holzweichfaser- oder Zellulosedämmung halten im Sommer angenehm kühl und im Winter zuverlässig warm.</p></article>
    <article class="reveal"><span class="tp-num">02</span><h3>Wettergeschützte Präzision</h3><p>Wände, Decken und Dachelemente entstehen millimetergenau nach CAD-Werkplan in Furkern – inklusive Leerrohren, Fenstern und sauberer Fassade ab Werk.</p></article>
    <article class="reveal"><span class="tp-num">03</span><h3>Alles aus einer Hand</h3><p>Als Generalunternehmer übernehmen wir Reinzeichnung, Einreichplan, Energieausweis, Behördengänge sowie die Koordination aller regionalen Gewerke.</p></article>
  </div>
</div></section>
<section class="txt-note-band"><div class="wrap txt-note-in">
  <span class="eyebrow">Einblicke · Gebaute Beispiele</span>
  <p>Jedes Haus auf diesen Seiten wurde von unserem Team in Salzburg, Oberösterreich oder Bayern realisiert – individuell geplant auf das Grundstück, die Ausrichtung und die Anforderungen der Bewohner.</p>
</div></section>
${ebBlock('Portfolio · 01','Gebaute <em>Architektur.</em>',EB_BLOCKS.b1,false,false)}
<section class="eb-feature"><div class="wrap eb-feature-in">
  <div><span class="eyebrow">Partnerschaft auf Augenhöhe</span><h2 class="h-l">Ihr Entwurf.<br><em>Unser Handwerk.</em></h2><p class="lead">Individueller Holzbau · Holzhybridbau · Bauen im Bestand</p><p class="txt-feature-copy">Architekturbüros, Bauträger und Kommunen schätzen uns als ausführenden Partner, der gestalterischen Anspruch und wirtschaftliche Umsetzbarkeit zusammenbringt. Wir übersetzen Ihren Entwurf 1:1 in ausführbare Werkplanung, sichern Bauphysik und Detailanschlüsse und sorgen auf der Baustelle für verlässliche Termine.</p></div>
  <div class="btns"><a class="btn eb-btn-inv" href="/architekten">Bereich Architektur ${arr}</a><a class="btn eb-btn-ghost" href="/kontakt">Projekt besprechen</a></div>
</div></section>
${ebBlock('Portfolio · 02','Räume mit <em>Charakter.</em>',EB_BLOCKS.b2,true,false)}
<section class="eb-band eb-green-band"><div class="wrap eb-band-in">
  <div><span class="eyebrow">Material &amp; Gestaltung</span><h2 class="h-m">Holz. Klar <em>in der Form.</em></h2></div>
  <div class="txt-stack"><p class="lead">Holz, Glas und Putz eröffnen vielfältige Möglichkeiten für eine individuelle Architektursprache – erlebbar vorab in 3D und im Musterhaus.</p><p class="txt-body">Ob unbehandelte Holzschalung, verputzte Fassade oder klare Materialkombination: Gemeinsam legen wir schon vor dem Produktionsstart Proportionen, Dachform, Fensterflächen und Sonnenschutz fest. Im 3D-Konfigurator testen Sie Varianten bequem von zu Hause, im Fotorundgang erleben Sie unser 179 m² Musterhaus Raum für Raum.</p>
  <div class="btns" style="margin-top:8px"><a class="btn eb-btn-inv" href="/konfigurator">3D-Konfigurator ${arr}</a><a class="btn eb-btn-ghost" href="/rundgang">Musterhaus-Rundgang</a><a class="btn eb-btn-ghost" href="/ablauf">Ablauf &amp; FAQ</a></div></div>
</div></section>
${ebBlock('Portfolio · 03','Vielfalt im <em>Holzbau.</em>',EB_BLOCKS.b3,false,false,'<a class="btn" href="/referenzen">Alle 27 Einblicke &amp; Referenzen '+arr+'</a>')}
<section class="section light eb-intro"><div class="wrap grid2" style="align-items:start">
  <div class="reveal"><span class="eyebrow">Verwurzelt · Weitergedacht</span><h2 class="h-l">Familienbetrieb<br><em>seit 1992.</em></h2></div>
  <div class="reveal txt-stack">
    <p class="lead">In Furkern bei Moosdorf verbinden wir handwerkliches Können mit moderner Vorfertigung – als erster FSC-zertifizierter Holzbaubetrieb Europas.</p>
    <p class="txt-body">Seit über drei Jahrzehnten bauen 25 engagierte Fachkräfte Häuser, Aufstockungen, Doppelhäuser und Gewerbebauten für die Grenzregion Salzburg, Oberösterreich und Bayern – einzelne Projekte reichen bis nach Klosterneuburg oder an den Königssee. Verlässlichkeit und Handschlagqualität sind dabei für uns kein Werbeslogan, sondern tägliche Arbeit.</p>
    <div class="btns" style="margin-top:8px"><a class="btn" href="/ueber-uns">Über uns ${arr}</a><a class="btn" href="/projekte">Projekte &amp; Holzbau 4.0</a></div>
  </div>
</div></section>
${SAY()}
${FACTS()}
${railSection()}
<section class="section txt-benefits eb-green-band"><div class="wrap">
  <div class="home-proj-head">
    <div class="reveal"><span class="eyebrow">Warum Vorfertigung?</span><h2 class="h-l home-proj-h">Schneller am Ziel.<br><em>Ohne Kompromisse.</em></h2></div>
    <p class="lead mute reveal">Weil wir den Großteil der Arbeit in unserer trockenen Halle in Furkern erledigen, verkürzt sich die reine Montagezeit auf der Baustelle auf wenige Tage – bei gleichbleibend hoher Ausführungsqualität.</p>
  </div>
  <div class="txt-benefit-grid">
    <div class="reveal"><b>Regendicht in Tagen</b><p>Die vorgefertigten Elemente werden just-in-time per Lkw geliefert und direkt mit dem Kran versetzt. Beim viergeschoßigen Mehrparteienhaus in Oberndorf stand das Gebäude in genau einer Woche unter Dach.</p></div>
    <div class="reveal"><b>Keine Baufeuchte</b><p>Anders als bei klassischer Nassbauweise gelangt kaum Feuchtigkeit in Wände und Decken. Das schützt die Bausubstanz, spart Trocknungszeit und ermöglicht einen zügigeren Innenausbau.</p></div>
    <div class="reveal"><b>Transparente Kalkulation</b><p>Durch die exakte CAD-Werkplanung stehen Materialmengen, Schnittstellen und Abläufe früh fest – eine solide Grundlage für realistische Zeitpläne und eine nachvollziehbare Kosteneinschätzung.</p></div>
    <div class="reveal"><b>Nachhaltige Baustoffe</b><p>Holz speichert CO₂ über Jahrzehnte. Mit FSC-zertifiziertem Rohstoff und ökologischer Dämmung entsteht langlebiger Wohnraum mit niedrigem Energiebedarf.</p></div>
  </div>
</div></section>
<section class="section home-proj" id="projekte-ueberblick"><div class="wrap">
  <div class="home-proj-head">
    <div class="reveal"><span class="eyebrow">Projekte &amp; Holzbau 4.0 · Werk Furkern</span><h2 class="h-l home-proj-h">Schneller bauen.<br><em>Wirtschaftlich skaliert.</em></h2></div>
    <div class="reveal home-proj-intro"><p class="lead mute">Serielle Sanierung, Holzhybrid, Aufstockung, Modulbau, Doppelhäuser und Firmengebäude – millimetergenau vorgefertigt in Moosdorf.</p><a class="btn" href="/projekte">Alle Projekte &amp; Holzbau 4.0 ${arr}</a></div>
  </div>
  <div class="home-proj-grid">${PROJ.map(([href,t,k,imgKey],i)=>{const PROJ_DESC=['Hochdämmende vorgefertigte Fassaden- und Dachelemente bringen Bestandsgebäude schnell auf Neubau-Niveau.','Die gezielte Kombination aus Holz, Beton und Stahl ermöglicht wirtschaftliche mehrgeschoßige Wohn- und Gewerbebauten.','Bestehende Gebäude um zusätzlichen Wohn- oder Arbeitsraum erweitern – ohne neue Fläche zu versiegeln.','Wiederholbare Raum- und Wandmodule sichern konstante Qualität und besonders kurze Bauzeiten in Serie.','Intelligent verdichteter Wohnbau mit Schallschutz und Termintreue – wie unser Neubaugebiet mit 14 Einheiten in Palting.','Büros, Hallen, Praxen und Kindergärten in Holzbauweise – parallel zur Bodenplatte vorgefertigt und rasch nutzbar.'];return `<a class="hp-card reveal" style="--d:${(i%3)*.06}s" href="${href.startsWith('#')?'/projekte'+href:'/'+href}"><span class="hp-img"><img src="${im(imgKey)}" alt="${t.replace(/&amp;/g,'&')}" loading="lazy"></span><span class="hp-meta"><small>0${i+1} · ${k}</small><b>${t}</b><p class="hp-desc">${PROJ_DESC[i]||''}</p><span class="hp-go">Details ansehen ${arr}</span></span></a>`}).join('')}</div>
</div></section>
${refStrip(REFS.filter(r=>r.video||/Doppel|Mehr|Wohn|Gewerb|Firm/i.test(r.typ)).concat(REFS.filter(r=>r.imgs.length&&!/Doppel|Mehr|Wohn|Gewerb|Firm/i.test(r.typ))).slice(0,6),'Projekt-Referenzen','Gebaut, übergeben, <em>bezogen.</em>')}
<section class="section light txt-faq" id="faq-start"><div class="wrap">
  <div class="home-proj-head">
    <div class="reveal"><span class="eyebrow">Häufige Fragen zum Holzhausbau</span><h2 class="h-l home-proj-h">Klare Antworten<br><em>auf Ihre Fragen.</em></h2></div>
    <p class="lead mute reveal">Von Kosten und Bauzeit bis zu Einreichplan, Energieausweis und unserer Kernregion: die wichtigsten Fragen vor dem ersten Gespräch kompakt beantwortet.</p>
  </div>
  ${faqList()}
</div></section>
${ctaBlock(true)}
<section class="eb-feature eb-end-band"><div class="wrap eb-feature-in">
  <div><span class="eyebrow">Persönlich aus Moosdorf · Seit 1992</span><h2 class="h-l">Lieber gleich<br><em>miteinander sprechen?</em></h2><p class="lead">Furkern 15 · 5141 Moosdorf · Österreich &amp; Bayern</p></div>
  <div class="btns"><a class="btn eb-btn-inv" href="tel:+43774820199">T +43 7748 20 199</a><a class="btn eb-btn-ghost" href="/kontakt" data-want="Erstgespräch">Erstgespräch vereinbaren ${arr}</a></div>
</div></section>`;
document.addEventListener('click',e=>{const sb=e.target.closest&&e.target.closest('#openScrollBtn');if(sb){const sec=sb.closest('.s-open');const y=sec?(sec.offsetTop+Math.max(innerHeight,sec.offsetHeight-innerHeight)*.96):innerHeight;if(typeof lenis!=='undefined'&&lenis)lenis.scrollTo(y,{duration:1.8});else scrollTo({top:y,behavior:'smooth'});return}const j=e.target.closest&&e.target.closest('[data-jump]');if(!j)return;const el=document.getElementById(j.dataset.jump);if(!el)return;e.preventDefault();const y=el.classList.contains('s-mask')?(el.getBoundingClientRect().top+scrollY+innerHeight*.15):(el.getBoundingClientRect().top+scrollY-136);(typeof lenis!=='undefined'&&lenis)?lenis.scrollTo(y,{duration:1.2}):scrollTo({top:y,behavior:'smooth'})});
const segRow=(k,ey,t,alt,x,i,n,href,btn)=>`<div class="hrow st${i%2?' rev':''}"><span class="hrow-img" data-zoom="${k}"><img src="${im(k)}" alt="${alt}" data-par></span><div class="hrow-t"><span class="n">0${i+1} <i>/ 0${n}</i></span><span class="k">${ey}</span><h3 class="t" data-split>${t}</h3><p class="p">${x}</p>${href?`<a class="btn" href="/${href}">${btn} ${arr}</a>`:''}</div></div>`;
const refStrip=(list,ey,h)=>`<section class="section s-refs"><div class="wrap refs-head"><div><span class="eyebrow">${ey}</span><h2 class="h-l">${h}</h2></div><div class="refs-controls"><span class="refs-hint">Ziehen oder klicken →</span><div class="refs-arrows"><button type="button" class="refs-arr" data-rdir="-1" aria-label="Vorherige Referenzen">←</button><button type="button" class="refs-arr" data-rdir="1" aria-label="Nächste Referenzen">→</button></div><a class="btn" href="/referenzen">Alle Referenzen ${arr}</a></div></div>
  <div class="refs-strip" data-drag tabindex="0" role="region" aria-label="Referenzprojekte, seitlich scrollbar">${list.map((r,i)=>`<a class="rf" href="/referenzen/${r.slug}" draggable="false"><span class="rf-img"><img src="${im(r.video?'oposter':r.imgs[0])}" alt="${r.fam}, ${r.ort}" draggable="false"></span><span class="rf-k">0${i+1} ${r.fam===r.typ?'':' · '+r.typ}</span><span class="rf-t">${r.fam}</span><span class="rf-o">${r.ort} <i class="rf-go" aria-hidden="true">→</i></span></a>`).join('')}<a class="rf rf-end" href="/referenzen"><span class="rf-t">Alle <em>Referenzen</em></span><span class="nxt-go">${arr}</span></a></div></section>`;
P.architekten=()=>`${phero('r_duelger1','<span>Architektur</span>','Ihr Entwurf, <em>präzise in Holz gebaut.</em>','Wir übersetzen anspruchsvolle Architektur in ausführbare Werkplanung und maßgefertigte Holzelemente – trocken vorproduziert in Furkern, termintreu montiert in Österreich und Bayern.')}
<section class="section light"><div class="wrap">
  <div class="grid2" style="align-items:end;margin-bottom:clamp(36px,5vw,80px)"><div class="reveal"><span class="eyebrow">Architektur · Partnerschaft auf Augenhöhe</span><h2 class="h-l">Was wir im Bereich Architektur <em>übernehmen.</em></h2></div><p class="lead mute reveal">Sie gestalten Raum und Proportion – wir sichern Bauphysik, Detailanschlüsse, Vorfertigung und Montage. Ohne Qualitätsverlust zwischen Plan und Baustelle.</p></div>
  <ul class="pts big">
    <li class="b-up"><b>Entwurfstreue Werkplanung</b><span>Wir übernehmen Ihren Entwurf 1:1 in CAD-Werkplanung und lösen anspruchsvolle Details konstruktiv sauber.</span></li>
    <li class="b-up"><b>Direkte Bauleitung</b><span>Kein Umweg über wechselnde Bauleiter: Sie sprechen direkt mit unserem Holzbaumeister und der technischen Planung.</span></li>
    <li class="b-up"><b>Holz + Glas + Beton + Stahl</b><span>Erfahrene Schnittstellen-Kompetenz im Holzhybridbau – vom 6-Meter-Fachwerk bis zum mehrgeschoßigen Kern.</span></li>
    <li class="b-up"><b>Hoher Vorfertigungsgrad</b><span>Wände, Decken und Dächer verlassen unsere Halle in Furkern trocken, gedämmt und mit luftdicht eingebauten Fenstern.</span></li>
    <li class="b-up"><b>Verlässlicher Bauzeitplan</b><span>Parallele Fertigung und exakte Kran-Taktung verkürzen die Baustelle vor Ort auf wenige Tage.</span></li>
    <li class="b-up"><b>FSC-Nachweis seit 2006</b><span>Dokumentierte Holzherkunft für nachhaltige Ausschreibungen, Förderungen und ESG-Nachweise.</span></li>
  </ul>
</div></section>
<section class="section light s-show"><div class="wrap">
  ${segRow('indi2','Freie Architektur','Anspruchsvolle Details <em>sauber gelöst.</em>','Individuell geplantes Esterbauer-Holzhaus','Ob sechs Meter hohe Fachwerkträger mit verdeckter Kabelführung in Klosterneuburg, Sichtholz-Decken in Lamprechtshausen oder internationale Projekte wie die Zusammenarbeit mit Zaha Hadid: Wir lieben Entwürfe, die handwerkliche Präzision fordern.',0,3,'haeuser/individualhaus','Individualbau ansehen')}
  ${segRow('h40_2','Holzhybridbau','Schlanke Hülle, <em>starke Tragstruktur.</em>','Holzhybrid-Bürogebäude','Wo Statik oder Brandschutz Beton- und Stahlkerne verlangen, schließen wir mit hochwärmedämmenden, platzsparenden Holzrahmenwänden – wirtschaftlich, schnell montiert und bauphysikalisch durchdacht.',1,3,'projekte','Projekte &amp; Holzbau 4.0 ansehen')}
  ${segRow('h40_5','Aufstockung im Bestand','Leichte Bauweise <em>auf bestehender Statik.</em>','Aufstockung in Holzbauweise','Vorgefertigte Holz- und Modulkonstruktionen bringen neue Geschoße auf Bestandsbauten – mit minimaler Zusatzlast, kurzer Montagezeit und geringster Beeinträchtigung für Nutzer im Bestand.',2,3,'kontakt','Entwurf unverbindlich besprechen')}
</div></section>
${refStrip(REFS.filter(r=>r.imgs.length).slice(0,6),'Umgesetzte Entwürfe','Vom Plan <em>in die Wirklichkeit.</em>')}
${ctaBlock(false)}${nextB('projekte','Nächster Bereich','Projekte & Holzbau 4.0','dop3')}`;
const PROJ=[['#h40-0','Serielle Sanierung','Holzbau 4.0 · Bestand','h40_3'],['#h40-1','Holzhybridbau','Holzbau 4.0 · Mehrgeschoßig','h40_2'],['#h40-2','Aufstockung &amp; Nachverdichtung','Holzbau 4.0 · Bestand','h40_5'],['#h40-3','Modulbauweise','Holzbau 4.0 · Serie','w_wand'],['haeuser/doppel-reihenhaus','Doppel- &amp; Reihenhäuser','Wohnbau','dop2'],['haeuser/firmengebaeude','Firmen- &amp; Funktionsgebäude','Gewerbe &amp; Kommunen','furkern']];
P.projekte=()=>`${phero('w_wand','<span>Projekte &amp; Holzbau 4.0</span>','Vorfertigung, <em>wirt&shy;schaftlich skaliert.</em>','Serielle Sanierung, Holzhybrid, Aufstockung, Doppelhäuser und Firmengebäude – termintreu ab Werk Furkern.')}
<section class="section light s-show" id="holzbau-4-0"><div class="wrap">
  <div class="grid2" style="align-items:end;margin-bottom:clamp(28px,4vw,52px)"><div><span class="eyebrow">Holzbau 4.0 · Vier Bauweisen</span><h2 class="h-l">Schneller bauen. <em>Weniger versiegeln.</em></h2></div><div class="btns" style="justify-self:end"><a class="btn" href="/haeuser/doppel-reihenhaus">Doppel- &amp; Reihenhaus ${arr}</a><a class="btn" href="/haeuser/firmengebaeude">Firmengebäude ${arr}</a></div></div>
  ${H40.map(([k,ey,t,alt,x,pts],i)=>`<div class="hrow st${i%2?' rev':''}" id="h40-${i}"><span class="hrow-img" data-zoom="${k}"><img src="${im(k)}" alt="${alt}" data-par></span><div class="hrow-t"><span class="n">0${i+1} <i>/ 04</i></span><span class="k">${ey}</span><h3 class="t" data-split>${t}</h3><p class="p">${x}</p>${pts.length?`<ul class="pts">${pts.map(([b,s])=>`<li><b>${b}</b><span>${s}</span></li>`).join('')}</ul>`:''}</div></div>`).join('')}
</div></section>
<section class="section"><div class="wrap"><div class="grid2" style="align-items:end;margin-bottom:28px"><div class="reveal"><span class="eyebrow">Werk Furkern · FSC-zertifiziert seit 2006</span><h2 class="h-m">Serie und Handwerk <em>unter einem Dach.</em></h2></div><p class="lead mute reveal">14 Doppelhaushälften in Palting, 4 Geschoße in einer Woche in Oberndorf und unser eigener Standort in Furkern.</p></div><div class="reveal">${gallery(['w_halle','w_halle2','dop3','furkern'])}</div></div></section>
${refStrip(REFS.filter(r=>r.video||/Doppel|Mehr|Wohn|Gewerb|Firm/i.test(r.typ)).concat(REFS.filter(r=>r.imgs.length&&!/Doppel|Mehr|Wohn|Gewerb|Firm/i.test(r.typ))).slice(0,6),'Projekt-Referenzen','Gebaut, übergeben, <em>bezogen.</em>')}
${ctaBlock(true)}${nextB('architekten','Nächster Bereich','Architektur','r_duelger1')}`;
const SUBNAVS={
  architekten:{label:'Architektur',items:[['/architekten','Übersicht'],['/referenzen','Referenzen'],['/ablauf','Vorfertigung & Ablauf'],['/projekte','Holzhybrid & Projekte']]},
  privat:{label:'Privat',items:[['/privat','Übersicht'],['/haeuser','Unsere Häuser'],['/ablauf','Ablauf, Weg & FAQ'],['/konfigurator','3D-Konfigurator'],['/rundgang','Fotorundgang']]},
  projekte:{label:'Projekte',items:[['/projekte','Projekte & Holzbau 4.0'],['/haeuser/doppel-reihenhaus','Doppel- & Reihenhaus'],['/haeuser/firmengebaeude','Firmengebäude'],['/referenzen','Referenzen']]},
  unternehmen:{label:'Unternehmen',items:[['/ueber-uns','Über uns'],['/referenzen','Referenzen'],['/jobs','Jobs'],['/kontakt','Kontakt']]}
};
const SEGOF=(a,b)=>{
  if(a==='haeuser'&&(b==='doppel-reihenhaus'||b==='firmengebaeude'))return 'projekte';
  if(['privat','haeuser','weg-zum-haus','konfigurator','rundgang','ablauf'].includes(a))return 'privat';
  if(a==='architekten'||a==='architektur')return 'architekten';
  if(['projekte','holzbau-4-0'].includes(a))return 'projekte';
  if(['ueber-uns','referenzen','jobs','kontakt'].includes(a))return 'unternehmen';
  return '';
};
function injectSubnav(a,b){
  if(!a||a==='home'||a==='impressum'||a==='datenschutz')return;
  const seg=SEGOF(a,b),cfg=SUBNAVS[seg];if(!cfg)return;
  const curPath='/'+(b?a+'/'+b:a);
  const bar=document.createElement('div');
  bar.className='subbar';
  bar.setAttribute('role','navigation');
  bar.setAttribute('aria-label','Unterpunkte '+cfg.label);
  bar.innerHTML=`<div class="wrap subbar-in"><span class="subbar-lbl">${cfg.label}</span><div class="subbar-links">${cfg.items.map(([href,label])=>{
    const active=curPath===href||(href==='/haeuser'&&a==='haeuser'&&b&&seg==='privat')||(href==='/referenzen'&&a==='referenzen');
    return `<a href="${href}"${active?' class="on" aria-current="page"':''}>${label}</a>`;
  }).join('')}</div></div>`;
  const ph=app.querySelector('.phero');
  if(ph)ph.insertAdjacentElement('afterend',bar);
  else app.insertAdjacentElement('afterbegin',bar);
  const onLink=bar.querySelector('.subbar-links a.on');
  if(onLink&&onLink.scrollIntoView)requestAnimationFrame(()=>{try{onLink.scrollIntoView({inline:'center',block:'nearest',behavior:'auto'})}catch(e){}});
}
function rewriteLinks(scope){
  if(LIVE)return;
  $$('a[href^="/"]',scope||document).forEach(a=>{
    const h=a.getAttribute('href');
    if(!h||h.startsWith('//')||/\.[a-z0-9]{2,4}$/i.test(h))return;
    a.setAttribute('href','#'+h);
  });
}
function closeAllDropdowns(){
  $$('.nav-dd').forEach(dd=>{
    dd.classList.remove('open');
    dd.classList.add('dd-closing');
    setTimeout(()=>dd.classList.remove('dd-closing'),320);
    const b=dd.querySelector('.dd-toggle');if(b)b.setAttribute('aria-expanded','false');
  });
  if(document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.nav-dd'))document.activeElement.blur();
}
rewriteLinks(document);

/* ===================== VERSION B: Szenen, Einblendungen, Übergänge ===================== */
const fineB=matchMedia('(hover:hover) and (pointer:fine)').matches;
let lenis=null,navTall=true;
const CT={haeuser:'Häuser','weg-zum-haus':'Ihr Weg',konfigurator:'Konfigurator',rundgang:'Rundgang',ablauf:'Ablauf',referenzen:'Referenzen','holzbau-4-0':'Holzbau 4.0','ueber-uns':'Über uns',kontakt:'Kontakt',jobs:'Jobs'};
function splitWords(el){if(el.dataset.sw)return;el.dataset.sw=1;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){if(!c.textContent.trim())return;const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.appendChild(document.createTextNode(' '));return}const o=document.createElement('span');o.className='w';const i=document.createElement('span');i.textContent=t;o.appendChild(i);f.appendChild(o)});c.replaceWith(f)}else if(c.nodeType===1&&c.tagName!=='BR'&&c.tagName!=='SVG'&&!c.classList.contains('w'))walk(c)})};walk(el);const ws=$$('.w',el);ws.forEach((w,i)=>w.style.setProperty('--i',i));el.style.setProperty('--n',ws.length)}
function initB(){
  if(window.__PRE)return;
  if(lenis&&!window.__PENDING_ANCHOR)lenis.scrollTo(0,{immediate:true,force:true});
  navTall=!!$('.phero,.s-hero',app);
  // Überschriften: Wörter steigen aus der Zeile (Hero-H1 bleibt ab 0ms sichtbar, nie versteckt!)
  $$('h1,h2,[data-split]',app).forEach(h=>{if(h.closest('[data-nosplit],.phero,.b3,.ctl,.tourpage,.lightbox')||h.hasAttribute('data-nosplit')||h.id||h.querySelector('[id]'))return;splitWords(h);h.classList.add('rise')});
  $$('[data-fill]',app).forEach(splitWords);
  // Bilder öffnen sich von oben
  $$('.img,.vid',app).forEach(el=>{if(el.closest('.phero,.gal,.b3,.viewer,.tourpage,.track,.card,.stat6')||el.classList.contains('viewer'))return;el.classList.add('b-img')});
  $$('.hrow-img',app).forEach(el=>el.classList.add('b-img'));
  $$('.stat6 figure,.gal .img,.feat>div,.hurdle,.tile,.card,.refc,.roof,.testi figure,.checklist li,.member,.job',app).forEach((el,i)=>{el.classList.add('b-up');el.style.setProperty('--d',(i%3)*.09+'s')});
  $$('.section .eyebrow,.prose,p.lead',app).forEach(el=>{if(!el.closest('.b-up,.s-hero,.s-mask,.s-chap,.ch,.check,.ctl,.phero'))el.classList.add('b-up')});
  // Zahlen zählen hoch
  const cnt=el=>{if(el.dataset.counted)return;el.dataset.counted='1';const to=+el.dataset.count,from=el.dataset.from?+el.dataset.from:0,t0=performance.now(),d=1700;if(reduce||to<2){el.textContent=to;return}const st=t=>{const k=Math.min(1,(t-t0)/d),e=1-Math.pow(1-k,4);el.textContent=Math.round(from+(to-from)*e);if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)};
  const revealEl=el=>{if(el.classList.contains('b-in'))return;el.classList.add('b-in');$$('[data-count]',el).forEach(cnt)};
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){revealEl(e.target);io.unobserve(e.target)}}),{threshold:.01,rootMargin:'120px 0px 120px 0px'});
  const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('b-in');io2.unobserve(e.target)}}),{threshold:.01,rootMargin:'100px 0px 100px 0px'});
  $$('.rise,.b-up',app).forEach(el=>io.observe(el));$$('.b-img',app).forEach(el=>io2.observe(el));
  // Sicherheits-Sweeper: nichts im oder über dem Viewport bleibt jemals unsichtbar (auch bei schnellem Scrollen / Mobile)
  const sweep=()=>{const lim=innerHeight+140;$$('.rise:not(.b-in),.b-up:not(.b-in)',app).forEach(el=>{if(el.getBoundingClientRect().top<lim){revealEl(el);io.unobserve(el)}});$$('.b-img:not(.b-in)',app).forEach(el=>{if(el.getBoundingClientRect().top<lim){el.classList.add('b-in');io2.unobserve(el)}});$$('.reveal:not(.in)',app).forEach(el=>{if(el.getBoundingClientRect().top<lim)el.classList.add('in')})};
  requestAnimationFrame(sweep);setTimeout(sweep,260);setTimeout(sweep,900);
  addEventListener('scroll',sweep,{passive:true});
  cleanup.push(()=>{io.disconnect();io2.disconnect();removeEventListener('scroll',sweep)});
  // Szenen: Fortschritt 0–1 als CSS-Variable
  const scenes=$$('[data-scene]',app).map(el=>({el,cur:0,first:true})),ph=$('.phero',app),rails=$$('.s-rail',app),hero=$('.s-hero',app),pars=$$('[data-par]',app),mask=$('.s-mask',app),chap=$('.s-chap',app);
  scenes.forEach(s=>{if(s.el.classList.contains('s-rail')){s.rn=$('.rail-n',s.el);s.rc=$$('.track figure',s.el).length;s.ln=0}});const measure=()=>{rails.forEach(rail=>{const tr=$('.track',rail);rail.style.setProperty('--tx',Math.max(0,tr.scrollWidth-innerWidth))})};measure();setTimeout(measure,600);addEventListener('resize',measure);cleanup.push(()=>removeEventListener('resize',measure));
  // Wortmaske: Auto-Fit gegen Abschneiden auf jedem Smartphone + 3D-Massivholz-Sync + Skalierung exakt um den Stamm des „l“
  scenes.forEach(s=>{if(!s.el.classList.contains('s-mask'))return;s.mg=$('.mk-g',s.el);s.wg=$('.mk-w-g',s.el);s.mo=[800,430];const svg=$('.mk-svg',s.el),tx=$('.mk-g text',s.el),wtx=$$('.mk-w-tx',s.el);const baseFs=parseFloat(tx.getAttribute('font-size'))||520;const fit=()=>{try{
    const rct=svg.getBoundingClientRect();
    const portrait=rct.height>rct.width;
    const yVal=portrait?'520':'590';
    tx.setAttribute('y',yVal);
    tx.style.transform='none';
    tx.style.fontSize=(portrait?Math.min(baseFs,240):baseFs)+'px';
    const sc=Math.max(rct.width/1600,rct.height/900)||1;
    const visW=rct.width/sc;
    const bb=tx.getBBox();
    const maxW=visW*(portrait?.76:.86);
    if(bb.width>0&&bb.width>maxW){
      const curFs=parseFloat(getComputedStyle(tx).fontSize)||baseFs;
      const nextFs=Math.max(84,Math.floor(curFs*(maxW/bb.width)));
      tx.style.fontSize=nextFs+'px';
    }
    const finalFs=tx.style.fontSize;
    wtx.forEach(wt=>{wt.setAttribute('y',yVal);wt.style.fontSize=finalFs;});
    const b=tx.getExtentOfChar(+tx.dataset.ch||2);
    const ls=parseFloat(getComputedStyle(tx).letterSpacing)||0;
    const glyphW=Math.max(10,b.width-Math.max(0,ls));
    s.mo=[b.x+glyphW*.48,b.y+b.height*.52];
    const oldR=s.mg.querySelector('rect');if(oldR)oldR.remove();
  }catch(e){}};fit();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);setTimeout(fit,400);setTimeout(fit,1200);addEventListener('resize',fit);addEventListener('orientationchange',fit);cleanup.push(()=>{removeEventListener('resize',fit);removeEventListener('orientationchange',fit)})});
  let alive=true,spc=0,lastN=0;const root=document.documentElement,k=lenis?.095:.14;let svh=0;if(!lenis){const d=document.createElement('div');d.style.cssText='position:fixed;top:0;left:0;width:0;height:100svh;visibility:hidden;pointer-events:none';document.body.appendChild(d);svh=d.offsetHeight;addEventListener('orientationchange',()=>setTimeout(()=>{svh=d.offsetHeight},400));cleanup.push(()=>d.remove())}
  const tick=()=>{if(!alive)return;requestAnimationFrame(tick);const vh=svh||innerHeight;
    scenes.forEach(s=>{const r=s.el.getBoundingClientRect(),span=r.height-vh;if(r.bottom<-vh||r.top>vh*2)return;const t=span>0?Math.max(0,Math.min(1,-r.top/span)):(r.top<vh?1:0);s.cur=s.first||reduce?t:s.cur+(t-s.cur)*k;s.first=false;if(Math.abs(t-s.cur)<.0004)s.cur=t;s.el.style.setProperty('--p',s.cur.toFixed(4));
      if(s.mg){const mg=s.mg,mo=s.mo;const a=Math.max(0,Math.min(1,(s.cur-.12)/.6)),sc=Math.exp(Math.pow(a,1.6)*Math.log(240));const xf=`translate(${mo[0]} ${mo[1]}) scale(${sc.toFixed(3)}) translate(${-mo[0]} ${-mo[1]})`;mg.setAttribute('transform',xf);if(s.wg)s.wg.setAttribute('transform',xf)}
      if(s.rn){const n=Math.min(s.rc,1+Math.floor(s.cur*(s.rc+.2)));if(n!==s.ln){s.ln=n;s.rn.textContent=String(n).padStart(2,'0')}}
      if(s.el===chap){const n=s.cur<.3?1:s.cur<.63?2:3;if(chap.dataset.n!=n)chap.dataset.n=n}});
    if(hero)hero.classList.toggle('live',scenes[0].cur>.62);
    scenes.forEach(s=>{if(s.mg)s.el.classList.toggle('live',s.cur>.8)});
    if(ph){const r=ph.getBoundingClientRect();if(r.bottom>0)ph.style.setProperty('--hp',Math.max(0,Math.min(1,-r.top/r.height)).toFixed(4))}
    if(lenis)pars.forEach(el=>{const r=el.parentElement.getBoundingClientRect();if(r.bottom<-100||r.top>vh+100)return;el.style.setProperty('--py',(((r.top+r.height/2)-vh/2)/vh).toFixed(4))});
    const max=root.scrollHeight-vh,sp=max>0?scrollY/max:0;spc+=(sp-spc)*.2;root.style.setProperty('--sp',spc.toFixed(4))};
  tick();cleanup.push(()=>{alive=false});
  // Häuser-Verzeichnis: Bild folgt dem Zeiger
  const pv=$('.idx-prev',app);if(pv&&fineB){let tx=0,ty=0,x=0,y=0,on=false,rot=0;const mv=e=>{tx=e.clientX+28;ty=e.clientY-pv.offsetHeight*.5};const lp=()=>{if(!alive)return;requestAnimationFrame(lp);const dx=tx-x;x+=dx*.14;y+=(ty-y)*.14;rot+=(Math.max(-6,Math.min(6,dx*.05))-rot)*.12;pv.style.transform=`translate3d(${Math.min(x,innerWidth-pv.offsetWidth-20)}px,${Math.max(90,Math.min(y,innerHeight-pv.offsetHeight-20))}px,0) rotate(${rot.toFixed(2)}deg)`};lp();
    $$('.idx a',app).forEach(a=>{a.addEventListener('pointerenter',e=>{mv(e);if(!on){x=tx;y=ty;on=true}pv.classList.add('on');$$('img',pv).forEach(i=>i.classList.toggle('on',i.dataset.k===a.dataset.prev))});a.addEventListener('pointermove',mv)});
    $('.idx',app).addEventListener('pointerleave',()=>{pv.classList.remove('on');on=false})}
  // Referenzband: mit der Maus ziehen
  $$('[data-drag]',app).forEach(st=>{let down=false,sx=0,sl=0,moved=0,vx=0,lx=0,raf=0;st.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down=true;moved=0;sx=lx=e.clientX;sl=st.scrollLeft;vx=0;cancelAnimationFrame(raf);st.classList.add('drag')});
    const mv=e=>{if(!down)return;const dx=e.clientX-sx;moved=Math.max(moved,Math.abs(dx));vx=e.clientX-lx;lx=e.clientX;st.scrollLeft=sl-dx};const up=()=>{if(!down)return;down=false;st.classList.remove('drag');const gl=()=>{vx*=.94;st.scrollLeft-=vx;if(Math.abs(vx)>.4)raf=requestAnimationFrame(gl)};gl()};
    addEventListener('pointermove',mv);addEventListener('pointerup',up);cleanup.push(()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);cancelAnimationFrame(raf)});
    st.addEventListener('click',e=>{if(moved>8){e.preventDefault();e.stopPropagation()}},true);
    const sec=st.closest('.s-refs');if(sec){$$('.refs-arr',sec).forEach(btn=>btn.addEventListener('click',()=>{st.scrollBy({left:(+btn.dataset.rdir||1)*Math.min(440,innerWidth*.72),behavior:'smooth'})}))}});
  // Kundenstimmen: eine große Stimme, wechselt von selbst
  $$('[data-voices]',app).forEach(vo=>{const fs=$$('figure',vo),sec=vo.closest('section'),c=$('.vo-c',sec),bar=$('.vo-bar i',sec);let i=0,t=0,hold=false;const show=n=>{i=(n+fs.length)%fs.length;fs.forEach((f,k)=>f.classList.toggle('on',k===i));c.textContent='0'+(i+1)+' / 0'+fs.length;if(bar){bar.style.animation='none';void bar.offsetWidth;bar.style.animation=''}};
    $$('[data-vo]',sec).forEach(b=>b.onclick=()=>{show(i+ +b.dataset.vo);clearInterval(t);t=0;sec.classList.add('manual')});
    if(!reduce){t=setInterval(()=>{if(!hold&&sec.getBoundingClientRect().top<innerHeight&&sec.getBoundingClientRect().bottom>0)show(i+1)},8000);vo.addEventListener('pointerenter',()=>hold=true);vo.addEventListener('pointerleave',()=>hold=false);cleanup.push(()=>clearInterval(t))}else sec.classList.add('manual')});
  // Ruhige Schaltflächen ohne Magnet-Wackeln
}
/* Seitenwechsel: Vorhang fährt von unten zu, dann wird getauscht */
const go0=go;let goBusy=false;
const goB=path=>{closeAllDropdowns();setMenu(false);const key=path.replace(/^#?\/?/,'').split('#')[0].split('/')[0];const cu=$('#curtain');if(reduce||!cu||window.__PRE){go0(path);return}if(goBusy)return;goBusy=true;$('span',cu).textContent=CT[key]||'Esterbauer';document.body.classList.remove('pt-out');document.body.classList.add('pt-in');setTimeout(()=>{go0(path);requestAnimationFrame(()=>{document.body.classList.remove('pt-in');document.body.classList.add('pt-out');goBusy=false;setTimeout(()=>document.body.classList.remove('pt-out'),950)})},420)};
/* einmalig: Auftakt, Zeiger, Menüvorschau, weiches Scrollen */
(function bootB(){
  if(window.__PRE)return;
  if(fineB&&!reduce&&window.Lenis){try{lenis=new Lenis({lerp:.085,wheelMultiplier:.95,prevent:n=>!!(n.closest&&n.closest('.viewer,.b3-stage,.overlay,.lightbox,.ctl,.tourpage,.tl-rail,canvas,textarea,select,[data-lenis-prevent]'))});(function r(t){lenis.raf(t);requestAnimationFrame(r)})(performance.now());new MutationObserver(()=>{document.body.classList.contains('menu-open')||document.body.classList.contains('lb-open')?lenis.stop():lenis.start()}).observe(document.body,{attributes:true,attributeFilter:['class']})}catch(e){lenis=null}}
  const pre=$('#pre'),t0=performance.now(),seen=(()=>{try{return sessionStorage.getItem('ebPre')}catch(e){return 0}})();
  const done=()=>{if(pre){pre.classList.add('done');setTimeout(()=>pre.remove(),1100)}document.body.classList.add('ready');try{sessionStorage.setItem('ebPre','1')}catch(e){}};
  if(!pre||reduce)done();else{const min=seen?200:750;const pc=$('.pre-c',pre);if(pc&&!seen){const st=()=>{const k=Math.min(1,(performance.now()-t0)/1700);pc.textContent=String(Math.round((1-Math.pow(1-k,3))*100)).padStart(3,'0');if(k<1)requestAnimationFrame(st)};st()}const go2=()=>setTimeout(done,Math.max(0,min-(performance.now()-t0)));(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(go2,go2);setTimeout(done,3800)}
  const cur=$('#cur');if(cur&&fineB&&!reduce){let x=-99,y=-99,tx=-99,ty=-99;const lab=$('span',cur);addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;cur.classList.add('on');const el=e.target.closest?e.target:null;if(!el)return;const inV=el.closest('.viewer,.b3-stage,canvas');const big=!inV&&el.closest('a.hrow,.nxt,.idx a,.card,.refc,[data-zoom],.tour,.refs-strip');const t=!inV&&el.closest('a,button,summary,label,input,select,textarea');cur.classList.toggle('view',!!big);cur.classList.toggle('big',!big&&!!t);if(big&&lab)lab.textContent=big.matches('[data-zoom]')?'Groß':big.matches('.refs-strip')?'Ziehen':big.matches('.tour')?'Start':'Ansehen'},{passive:true});document.addEventListener('pointerleave',()=>cur.classList.remove('on'));(function lp(){requestAnimationFrame(lp);x+=(tx-x)*.2;y+=(ty-y)*.2;cur.style.transform=`translate3d(${x}px,${y}px,0)`})()}
  {const nv=$('#nav');let ly=scrollY;(function lp(){requestAnimationFrame(lp);const y=scrollY,d=y-ly;nv.classList.toggle('bar',y>(navTall?innerHeight*.9:70));if(Math.abs(d)<4)return;nv.classList.toggle('away',d>0&&y>innerHeight*.6&&!document.querySelector('#overlay.open'));ly=y})()}
  const ovl=$('#overlay');if(ovl){const links=$$('.ov-links a',ovl),box=$('.ov-prev',ovl);links.forEach((a,i)=>a.style.setProperty('--i',i));if(box){const show=k=>$$('img',box).forEach(i=>i.classList.toggle('on',i.dataset.k===k));links.forEach(a=>{a.addEventListener('pointerenter',()=>show(a.dataset.pv));a.addEventListener('focus',()=>show(a.dataset.pv))});new MutationObserver(()=>{if(ovl.classList.contains('open')){$$('img[data-src]',box).forEach(i=>{i.src=i.dataset.src;i.removeAttribute('data-src')});show(links[0].dataset.pv)}}).observe(ovl,{attributes:true,attributeFilter:['class']})}}
})();

/* Header-Dropdowns (Klick + Escape + Outside-Click) */
$$('.nav-dd').forEach(dd=>{
  const btn=dd.querySelector('.dd-toggle');
  if(btn){
    btn.addEventListener('click',e=>{
      e.preventDefault();e.stopPropagation();
      const willOpen=!dd.classList.contains('open');
      closeAllDropdowns();
      if(willOpen){dd.classList.add('open');btn.setAttribute('aria-expanded','true')}
    });
  }
});
document.addEventListener('click',e=>{if(!e.target.closest('.nav-dd'))closeAllDropdowns()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const openDd=document.activeElement&&document.activeElement.closest?document.activeElement.closest('.nav-dd'):null;const tg=openDd&&openDd.querySelector('.dd-toggle');closeAllDropdowns();if(tg)tg.focus();setMenu(false)}});
{const bar=$('#v6Progress');if(bar){let raf=0;const upd=()=>{raf=0;const max=Math.max(1,document.documentElement.scrollHeight-innerHeight);bar.style.transform=`scaleX(${Math.min(1,Math.max(0,scrollY/max)).toFixed(4)})`};addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(upd)},{passive:true});addEventListener('resize',upd,{passive:true});addEventListener('hashchange',()=>requestAnimationFrame(upd));addEventListener('popstate',()=>requestAnimationFrame(upd));upd()}}
route();
})();
