const U=(id,name,sym,f)=>({id,name,sym,f});
const CATS=[
{name:'Lunghezza',def:[5,9],units:[
 U('nm','nanometro','nm',1e-9),U('um','micrometro','µm',1e-6),U('mm','millimetro','mm',1e-3),U('cm','centimetro','cm',1e-2),
 U('m','metro','m',1),U('km','chilometro','km',1000),U('in','pollice','in',0.0254),U('ft','piede','ft',0.3048),
 U('yd','iarda','yd',0.9144),U('mi','miglio','mi',1609.344),U('nmi','miglio nautico','nmi',1852),
 U('au','unità astronomica','au',1.495978707e11),U('ly','anno luce','al',9.4607304725808e15),U('pc','parsec','pc',3.0856775814913673e16)]},
{name:'Area',def:[2,6],units:[
 U('mm2','millimetro quadrato','mm²',1e-6),U('cm2','centimetro quadrato','cm²',1e-4),U('m2','metro quadrato','m²',1),
 U('ha','ettaro','ha',1e4),U('km2','chilometro quadrato','km²',1e6),U('in2','pollice quadrato','in²',6.4516e-4),
 U('ft2','piede quadrato','ft²',0.09290304),U('yd2','iarda quadrata','yd²',0.83612736),U('ac','acro','ac',4046.8564224),
 U('mi2','miglio quadrato','mi²',2589988.110336)]},
{name:'Volume',def:[2,13],units:[
 U('ml','millilitro','mL',1e-6),U('cl','centilitro','cL',1e-5),U('l','litro','L',1e-3),U('m3','metro cubo','m³',1),
 U('cm3','centimetro cubo','cm³',1e-6),U('in3','pollice cubo','in³',1.6387064e-5),U('ft3','piede cubo','ft³',0.028316846592),
 U('tsp','cucchiaino USA','tsp',4.92892159375e-6),U('tbsp','cucchiaio USA','tbsp',1.4786764781e-5),
 U('floz','oncia fluida USA','fl oz',2.95735295625e-5),U('cup','tazza USA','cup',2.365882365e-4),
 U('pt','pinta USA','pt',4.73176473e-4),U('qt','quarto USA','qt',9.46352946e-4),U('galus','gallone USA','gal',3.785411784e-3),
 U('galuk','gallone britannico','gal UK',4.54609e-3),U('bbl','barile di petrolio','bbl',0.158987294928)]},
{name:'Massa',def:[3,8],units:[
 U('ug','microgrammo','µg',1e-9),U('mg','milligrammo','mg',1e-6),U('g','grammo','g',1e-3),U('kg','chilogrammo','kg',1),
 U('q','quintale','q',100),U('t','tonnellata','t',1000),U('ct','carato','ct',2e-4),U('oz','oncia','oz',0.028349523125),
 U('lb','libbra','lb',0.45359237),U('st','stone','st',6.35029318),U('ston','tonnellata corta USA','sh tn',907.18474),
 U('lton','tonnellata lunga UK','l tn',1016.0469088)]},
{name:'Temperatura',def:[0,1],units:[
 {id:'c',name:'grado Celsius',sym:'°C',to:x=>x,from:b=>b},
 {id:'f',name:'grado Fahrenheit',sym:'°F',to:x=>(x-32)*5/9,from:b=>b*9/5+32},
 {id:'k',name:'kelvin',sym:'K',to:x=>x-273.15,from:b=>b+273.15},
 {id:'r',name:'grado Rankine',sym:'°R',to:x=>(x-491.67)*5/9,from:b=>(b+273.15)*9/5},
 {id:'re',name:'grado Réaumur',sym:'°Ré',to:x=>x*1.25,from:b=>b*0.8}]},
{name:'Tempo',def:[5,4],units:[
 U('ns','nanosecondo','ns',1e-9),U('us','microsecondo','µs',1e-6),U('ms','millisecondo','ms',1e-3),U('s','secondo','s',1),
 U('min','minuto','min',60),U('h','ora','h',3600),U('d','giorno','d',86400),U('w','settimana','sett.',604800),
 U('mo','mese (medio)','mese',2629746),U('y','anno (medio)','anno',31556952),U('dec','decennio','dec.',315569520),
 U('cen','secolo','sec.',3155695200)]},
{name:'Velocità',def:[1,2],units:[
 U('ms','metro al secondo','m/s',1),U('kmh','chilometro orario','km/h',1/3.6),U('mph','miglio orario','mph',0.44704),
 U('kn','nodo','kn',1852/3600),U('fts','piede al secondo','ft/s',0.3048),U('mach','Mach (livello del mare)','Mach',340.29),
 U('c','velocità della luce','c',299792458)]},
{name:'Accelerazione',def:[0,1],units:[
 U('ms2','metro al secondo quadrato','m/s²',1),U('g','accelerazione di gravità','g',9.80665),
 U('fts2','piede al secondo quadrato','ft/s²',0.3048),U('gal','gal','Gal',0.01)]},
{name:'Forza',def:[0,3],units:[
 U('n','newton','N',1),U('kn','kilonewton','kN',1000),U('dyn','dina','dyn',1e-5),U('kgf','chilogrammo-forza','kgf',9.80665),
 U('lbf','libbra-forza','lbf',4.4482216152605),U('ozf','oncia-forza','ozf',0.27801385095)]},
{name:'Pressione',def:[4,9],units:[
 U('pa','pascal','Pa',1),U('hpa','ettopascal','hPa',100),U('kpa','kilopascal','kPa',1000),U('mpa','megapascal','MPa',1e6),
 U('bar','bar','bar',1e5),U('mbar','millibar','mbar',100),U('atm','atmosfera','atm',101325),
 U('mmhg','millimetro di mercurio','mmHg',133.322387415),U('torr','torr','Torr',101325/760),
 U('psi','libbra per pollice quadrato','psi',6894.757293168),U('inhg','pollice di mercurio','inHg',3386.388640341),
 U('npm2','newton al metro quadrato','N/m²',1),U('knm2','kilonewton al metro quadrato','kN/m²',1000),
 U('mnm2','meganewton al metro quadrato','MN/m²',1e6),U('nmm2','newton al millimetro quadrato','N/mm²',1e6)]},
{name:'Energia',def:[4,1],units:[
 U('j','joule','J',1),U('kj','kilojoule','kJ',1000),U('mj','megajoule','MJ',1e6),U('cal','caloria','cal',4.184),
 U('kcal','chilocaloria','kcal',4184),U('wh','wattora','Wh',3600),U('kwh','kilowattora','kWh',3.6e6),
 U('ev','elettronvolt','eV',1.602176634e-19),U('btu','British thermal unit','BTU',1055.05585262),
 U('ftlbf','piede-libbra','ft·lbf',1.3558179483314)]},
{name:'Potenza',def:[2,5],units:[
 U('mw','milliwatt','mW',1e-3),U('w','watt','W',1),U('kw','kilowatt','kW',1000),U('mgw','megawatt','MW',1e6),
 U('cv','cavallo vapore','CV',735.49875),U('hp','horsepower','hp',745.69987158227),
 U('btuh','BTU all\'ora','BTU/h',0.29307107),U('kcalh','chilocaloria all\'ora','kcal/h',4184/3600)]},
{name:'Coppia',def:[0,2],units:[
 U('nm','newton metro','N·m',1),U('kgfm','chilogrammo-forza metro','kgf·m',9.80665),
 U('lbfft','libbra-forza piede','lbf·ft',1.3558179483314),U('lbfin','libbra-forza pollice','lbf·in',0.1129848290276)]},
{name:'Angolo',def:[0,3],units:[
 U('deg','grado','°',1),U('arcmin','primo','′',1/60),U('arcsec','secondo','″',1/3600),
 U('rad','radiante','rad',180/Math.PI),U('mrad','milliradiante','mrad',0.18/Math.PI),U('gon','gradiente','gon',0.9),
 U('turn','giro','giri',360)]},
{name:'Dati',def:[4,9],units:[
 U('bit','bit','bit',0.125),U('b','byte','B',1),U('kb','kilobyte','kB',1e3),U('mb','megabyte','MB',1e6),
 U('gb','gigabyte','GB',1e9),U('tb','terabyte','TB',1e12),U('pb','petabyte','PB',1e15),
 U('kib','kibibyte','KiB',1024),U('mib','mebibyte','MiB',1048576),U('gib','gibibyte','GiB',1073741824),
 U('tib','tebibyte','TiB',1099511627776)]},
{name:'Frequenza',def:[0,4],units:[
 U('hz','hertz','Hz',1),U('khz','kilohertz','kHz',1e3),U('mhz','megahertz','MHz',1e6),U('ghz','gigahertz','GHz',1e9),
 U('rpm','giri al minuto','rpm',1/60)]},
{name:'Consumo carburante',def:[1,2],units:[
 U('kml','chilometri al litro','km/L',1),
 {id:'l100',name:'litri per 100 km',sym:'L/100km',to:x=>100/x,from:b=>100/b},
 U('mpgus','miglia per gallone USA','mpg',1.609344/3.785411784),U('mpguk','miglia per gallone UK','mpg UK',1.609344/4.54609)]},
{name:'Densità',def:[2,4],units:[
 U('kgm3','chilogrammo al metro cubo','kg/m³',1),U('gl','grammo al litro','g/L',1),U('gcm3','grammo al centimetro cubo','g/cm³',1000),
 U('kgl','chilogrammo al litro','kg/L',1000),U('lbft3','libbra al piede cubo','lb/ft³',16.01846337),
 U('lbgal','libbra al gallone USA','lb/gal',0.45359237/3.785411784e-3)]},
{name:'Portata',def:[1,4],units:[
 U('ls','litro al secondo','L/s',1e-3),U('lmin','litro al minuto','L/min',1e-3/60),U('m3h','metro cubo all\'ora','m³/h',1/3600),
 U('m3s','metro cubo al secondo','m³/s',1),U('galmin','gallone al minuto USA','gal/min',6.30901964e-5),
 U('ft3min','piede cubo al minuto','ft³/min',4.719474432e-4)]},
{name:'Corrente',def:[1,2],units:[
 U('ua','microampere','µA',1e-6),U('ma','milliampere','mA',1e-3),U('a','ampere','A',1),U('ka','kiloampere','kA',1e3)]},
{name:'Tensione',def:[2,1],units:[
 U('uv','microvolt','µV',1e-6),U('mv','millivolt','mV',1e-3),U('v','volt','V',1),U('kv','kilovolt','kV',1e3),U('mgv','megavolt','MV',1e6)]},
{name:'Resistenza',def:[1,2],units:[
 U('mohm','milliohm','mΩ',1e-3),U('ohm','ohm','Ω',1),U('kohm','kiloohm','kΩ',1e3),U('mgohm','megaohm','MΩ',1e6)]},
{name:'Capacità',def:[2,1],units:[
 U('pf','picofarad','pF',1e-12),U('nf','nanofarad','nF',1e-9),U('uf','microfarad','µF',1e-6),U('mf','millifarad','mF',1e-3),U('f','farad','F',1)]},
{name:'Illuminamento',def:[0,1],units:[
 U('lx','lux','lx',1),U('fc','foot-candela','fc',1/0.09290304),U('ph','phot','ph',1e4)]}
];

const NOTES={
'Pressione':{
pa:`Unità SI della pressione: una forza di 1 newton distribuita su 1 metro quadrato. È molto piccola, per questo si usano spesso kPa, MPa o bar.`,
hpa:`Si usa nelle previsioni del tempo: la pressione atmosferica normale è circa 1013 hPa.`,
kpa:`Molto usato nell'edilizia e per i pneumatici: 100 kPa = 1 bar.`,
mpa:`Tipico per la resistenza dei materiali, come acciaio e calcestruzzo.`,
bar:`Quasi uguale alla pressione atmosferica: 1 bar = 100 kPa. Si usa per pneumatici e impianti.`,
atm:`Pressione atmosferica standard a livello del mare: 101.325 Pa.`,
mmhg:`Si usa per la pressione del sangue, ad esempio 120/80 mmHg.`,
torr:`Praticamente uguale al mmHg: la differenza è trascurabile.`,
psi:`Si usa per i pneumatici negli Stati Uniti: 1 bar è circa 14,5 psi.`,
inhg:`Usato in aviazione e meteorologia negli USA, per esempio nell'altimetro.`,
npm2:`È la definizione stessa del pascal: 1 N/m² = 1 Pa.`,
knm2:`Si usa per i carichi sui solai e nei calcoli strutturali: 1 kN/m² corrisponde a circa 102 kg di peso su ogni metro quadrato.`,
mnm2:`Equivale al megapascal.`,
nmm2:`Molto usato per la resistenza di acciaio e calcestruzzo: 1 N/mm² = 1 MPa.`},
'Forza':{
kgf:`È la forza con cui la Terra attira 1 kg: circa 9,81 N.`,
n:`Circa il peso di una mela piccola (100 g).`},
'Massa':{
ct:`Il carato per le pietre preziose vale 0,2 g. Non confonderlo con il carato dell'oro, che indica la purezza.`,
oz:`Per oro e metalli preziosi si usa l'oncia troy (31,1 g), diversa da questa.`,
lb:`La libbra anglosassone vale circa 454 g.`},
'Dati':{
bit:`Un byte è fatto da 8 bit. Le velocità di rete si misurano in bit, le dimensioni dei file in byte.`,
kb:`Nel sistema decimale 1 kB = 1000 byte. Per 1024 byte si usa il kibibyte (KiB).`,
gb:`I produttori di dischi usano GB decimali (10⁹ byte), mentre il sistema operativo spesso mostra GiB: per questo un disco sembra più piccolo del dichiarato.`,
kib:`Un kibibyte vale 1024 byte.`,
gib:`Un gibibyte vale 1024³ byte, circa il 7% in più di un gigabyte.`},
'Potenza':{
kw:`Per i motori: 1 kW è circa 1,36 CV.`,
cv:`Il cavallo vapore metrico vale circa 735,5 W, un po' meno dell'hp.`,
hp:`Il horsepower anglosassone vale circa 745,7 W.`},
'Energia':{
cal:`La caloria è un millesimo della chilocaloria.`,
kcal:`Le «calorie» scritte sugli alimenti sono in realtà chilocalorie.`,
kwh:`È l'unità che trovi in bolletta della luce.`,
ev:`Energia di un singolo elettrone: si usa in fisica atomica.`},
'Velocità':{
kn:`Un nodo è un miglio nautico all'ora (1,852 km/h), usato in mare e in aria.`,
mach:`Dipende da temperatura e quota: qui è il valore a livello del mare a 15 °C.`},
'Temperatura':{
k:`Zero kelvin è lo zero assoluto: −273,15 °C. Un intervallo di 1 K è uguale a uno di 1 °C.`,
f:`Il ghiaccio fonde a 32 °F e l'acqua bolle a 212 °F.`},
'Consumo carburante':{
l100:`Più basso è il valore, meno consuma: è l'inverso dei km/L.`,
mpgus:`Il gallone USA è più piccolo di quello britannico, quindi i due mpg non coincidono.`,
mpguk:`Il gallone britannico è circa il 20% più grande di quello USA.`},
'Volume':{
cup:`La tazza USA vale circa 237 mL, diversa dalla tazza metrica da 250 mL.`,
galus:`Il gallone USA è circa 3,785 L, più piccolo di quello britannico.`,
galuk:`Il gallone britannico è circa 4,546 L.`,
bbl:`Il barile di petrolio contiene 42 galloni USA.`},
'Tempo':{
mo:`Valore medio: 30,44 giorni.`,
y:`Anno medio del calendario gregoriano: 365,2425 giorni.`},
'Lunghezza':{
mi:`Il miglio terrestre è circa 1,609 km, diverso dal miglio nautico.`,
nmi:`Il miglio nautico vale 1,852 km, cioè un primo di arco di meridiano.`,
ly:`Distanza percorsa dalla luce in un anno: circa 9461 miliardi di km.`},
'Area':{
ha:`Un ettaro è un quadrato di 100 m per 100 m.`,
ac:`Un acro è circa 4047 m², poco più del 40% di un ettaro.`},
'Angolo':{
rad:`Un giro completo è 2π radianti, circa 6,283.`},
'Coppia':{
nm:`Qui è «newton metro», da non confondere con il nanometro.`},
'Frequenza':{
rpm:`Giri al minuto: 60 rpm = 1 Hz.`}
};
/* Dati illustrativi in data.js, caricati in idle (vedi fondo file). */
let SCENES=null,SCENES_EN=null,EXPER=null,CALC_F=null,FIG=null,FW=null;
/* Helper SVG condivisi con data.js e con le figure delle formule. */
const SV=inner=>`<svg class='topic-art art-in' width='400' height='180' viewBox='0 0 400 180' preserveAspectRatio='xMidYMid meet' aria-hidden='true' focusable='false'><rect class='art-stage' x='0' y='0' width='400' height='180' rx='18'/><path class='art-thin' opacity='.22' d='M18 148H382'/><g class='art-content'>${inner}</g></svg>`;
const rng=n=>Array.from({length:n},(_,i)=>i);
const car=(x,y)=>`<g class='a-bob'><rect class='k-f' x='${x}' y='${y}' width='64' height='16' rx='6'/><path class='k-f' d='M${x+14} ${y}l8-12h20l10 12z'/><circle class='k-w' cx='${x+14}' cy='${y+18}' r='6'/><circle class='k-w' cx='${x+50}' cy='${y+18}' r='6'/></g>`;
const road=y=>`<g class='a-road'><path class='k-o' d='${rng(11).map(i=>`M${i*40-40} ${y}h22`).join('')}'/></g>`;
const wave=(y,half,amp,x0,n)=>`M${x0} ${y}q${half/2} ${-amp} ${half} 0`+`t${half} 0`.repeat(n-1);
const arcPt=(cx,cy,r,deg)=>[(cx+r*Math.sin(deg*Math.PI/180)).toFixed(1),(cy-r*Math.cos(deg*Math.PI/180)).toFixed(1)];
const LOOP='M70 24H250a10 10 0 0 1 10 10V86a10 10 0 0 1-10 10H70a10 10 0 0 1-10-10V34a10 10 0 0 1 10-10Z';
const SV2=i=>`<svg viewBox='0 0 320 150' aria-hidden='true' focusable='false'>${i}</svg>`;
const lcg=(()=>{let s=20261014;return()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff;};})();
const zig=(x0,x1,y,a,step)=>{let d=`M${x0} ${y}`,up=true;for(let x=x0+step;x<x1;x+=step){d+=`L${x} ${y+(up?-a:a)}`;up=!up;}return d+`L${x1} ${y}`;};
const wavy=(y,half,amp,x0,n)=>`M${x0} ${y}q${half/2} ${-amp} ${half} 0`+`t${half} 0`.repeat(n-1);
const X=(svg,it,en)=>({svg:svg,it:it,en:en});
let _sceneKey='';
function renderScene(){
  const box=document.querySelector('#scene');
  if(!SCENES){box.hidden=true;return;}
  const c=CATS[S.ci],sc=SCENES[c.name];
  const key=S.ci+'|'+LANG;
  if(key===_sceneKey&&box.innerHTML) { box.hidden=!sc; return; }
  _sceneKey=key;
  if(!sc){box.hidden=true;box.innerHTML='';return;}
  box.hidden=false;
  box.innerHTML=`<div class='scene-art'>${sc.svg}</div><div class='cap'><b>${cname(c)}: ${T('whatFor')}</b><span>${LANG==='en'?SCENES_EN[c.name]:sc.d}</span></div>`;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){
    const sv=box.querySelector('svg');
    if(sv&&sv.pauseAnimations) sv.pauseAnimations();
  }
}

let LANG='it';
CATS.forEach(c=>c.units.forEach(u=>{u.cat=c.name;}));
/* Categorie geometriche (v2.3.2): lunghezza, area, volume e angolo
   stanno nel lato "Geometria e pendenze", non in "Converti unità".
   L'ordine di CATS non cambia: indici salvati, cronologia, preferiti
   e link condivisi restano validi. */
const GEO_CATS=new Set(['Lunghezza','Area','Volume','Angolo']);
const isGeoCat=ci=>!!CATS[ci]&&GEO_CATS.has(CATS[ci].name);
const I18N={
it:{h1:'Calcolatore',search:"Cerca un'unità",ph:"Cerca un'unità: miglio, psi, CV, byte…",cats:'Categorie di misura',scene:'A cosa serve questa misura',conv:'Conversione',from:'Da',to:'A',fromU:'Unità di partenza',toU:'Unità di arrivo',swap:'Inverti le unità',copy:'Copia',copied:'Copiato',copyFail:'Copia non riuscita',nothing:'Niente da copiare',infoLbl:'Equivalenze e note',know:'Da sapere',same:(a,b)=>`${a} e ${b} sono la stessa misura: il valore non cambia.`,list:n=>`Tutte le unità di ${n}`,hint:"Tocca un'unità dell'elenco per usarla come arrivo.",credit:'Creato da',none:'Nessuna unità trovata',whatFor:'a cosa serve'},
en:{h1:'Calculator',search:'Search for a unit',ph:'Search a unit: mile, psi, hp, byte…',cats:'Measurement categories',scene:'What this measurement is for',conv:'Conversion',from:'From',to:'To',fromU:'Source unit',toU:'Target unit',swap:'Swap units',copy:'Copy',copied:'Copied',copyFail:'Copy failed',nothing:'Nothing to copy',infoLbl:'Equivalences and notes',know:'Good to know',same:(a,b)=>`${a} and ${b} are the same measure: the value doesn't change.`,list:n=>`All ${n} units`,hint:'Tap a unit in the list to use it as the target.',credit:'Created by',none:'No unit found',whatFor:'what it is for'}
};
const T=k=>I18N[LANG][k];
const EN_CAT={'Lunghezza':'Length','Area':'Area','Volume':'Volume','Massa':'Mass','Temperatura':'Temperature','Tempo':'Time','Velocità':'Speed','Accelerazione':'Acceleration','Forza':'Force','Pressione':'Pressure','Energia':'Energy','Potenza':'Power','Coppia':'Torque','Angolo':'Angle','Dati':'Data','Frequenza':'Frequency','Consumo carburante':'Fuel economy','Densità':'Density','Portata':'Flow rate','Corrente':'Electric current','Tensione':'Voltage','Resistenza':'Resistance','Capacità':'Capacitance','Illuminamento':'Illuminance'};
const EN_UNIT={
"nanometro":"nanometer","micrometro":"micrometer","millimetro":"millimeter","centimetro":"centimeter","metro":"meter","chilometro":"kilometer","pollice":"inch","piede":"foot","iarda":"yard","miglio":"mile","miglio nautico":"nautical mile","unità astronomica":"astronomical unit","anno luce":"light-year",
"millimetro quadrato":"square millimeter","centimetro quadrato":"square centimeter","metro quadrato":"square meter","ettaro":"hectare","chilometro quadrato":"square kilometer","pollice quadrato":"square inch","piede quadrato":"square foot","iarda quadrata":"square yard","acro":"acre","miglio quadrato":"square mile",
"millilitro":"milliliter","centilitro":"centiliter","litro":"liter","metro cubo":"cubic meter","centimetro cubo":"cubic centimeter","pollice cubo":"cubic inch","piede cubo":"cubic foot","cucchiaino USA":"US teaspoon","cucchiaio USA":"US tablespoon","oncia fluida USA":"US fluid ounce","tazza USA":"US cup","pinta USA":"US pint","quarto USA":"US quart","gallone USA":"US gallon","gallone britannico":"UK (imperial) gallon","barile di petrolio":"oil barrel",
"microgrammo":"microgram","milligrammo":"milligram","grammo":"gram","chilogrammo":"kilogram","quintale":"quintal (100 kg)","tonnellata":"metric ton","carato":"carat","oncia":"ounce","libbra":"pound","tonnellata corta USA":"US short ton","tonnellata lunga UK":"UK long ton",
"grado Celsius":"degree Celsius","grado Fahrenheit":"degree Fahrenheit","grado Rankine":"degree Rankine","grado Réaumur":"degree Réaumur",
"nanosecondo":"nanosecond","microsecondo":"microsecond","millisecondo":"millisecond","secondo":"second","minuto":"minute","ora":"hour","giorno":"day","settimana":"week","mese (medio)":"month (average)","anno (medio)":"year (average)","decennio":"decade","secolo":"century",
"metro al secondo":"meter per second","chilometro orario":"kilometer per hour","miglio orario":"mile per hour","nodo":"knot","piede al secondo":"foot per second","Mach (livello del mare)":"Mach (sea level)","velocità della luce":"speed of light",
"metro al secondo quadrato":"meter per second squared","accelerazione di gravità":"standard gravity","piede al secondo quadrato":"foot per second squared",
"dina":"dyne","chilogrammo-forza":"kilogram-force","libbra-forza":"pound-force","oncia-forza":"ounce-force",
"ettopascal":"hectopascal","atmosfera":"atmosphere","millimetro di mercurio":"millimeter of mercury","libbra per pollice quadrato":"pound per square inch","pollice di mercurio":"inch of mercury","newton al metro quadrato":"newton per square meter","kilonewton al metro quadrato":"kilonewton per square meter","meganewton al metro quadrato":"meganewton per square meter","newton al millimetro quadrato":"newton per square millimeter",
"caloria":"calorie","chilocaloria":"kilocalorie","wattora":"watt-hour","kilowattora":"kilowatt-hour","elettronvolt":"electronvolt","piede-libbra":"foot-pound",
"cavallo vapore":"metric horsepower","BTU all'ora":"BTU per hour","chilocaloria all'ora":"kilocalorie per hour",
"newton metro":"newton meter","chilogrammo-forza metro":"kilogram-force meter","libbra-forza piede":"pound-force foot","libbra-forza pollice":"pound-force inch",
"grado":"degree","primo":"arcminute","Angolo|secondo":"arcsecond","radiante":"radian","milliradiante":"milliradian","gradiente":"gradian","giro":"turn",
"giri al minuto":"revolutions per minute",
"chilometri al litro":"kilometers per liter","litri per 100 km":"liters per 100 km","miglia per gallone USA":"miles per US gallon","miglia per gallone UK":"miles per UK gallon",
"chilogrammo al metro cubo":"kilogram per cubic meter","grammo al litro":"gram per liter","grammo al centimetro cubo":"gram per cubic centimeter","chilogrammo al litro":"kilogram per liter","libbra al piede cubo":"pound per cubic foot","libbra al gallone USA":"pound per US gallon",
"litro al secondo":"liter per second","litro al minuto":"liter per minute","metro cubo all'ora":"cubic meter per hour","metro cubo al secondo":"cubic meter per second","gallone al minuto USA":"US gallon per minute","piede cubo al minuto":"cubic foot per minute",
"foot-candela":"foot-candle"
};
const EN_SYM={'al':'ly','sett.':'wk','mese':'mo','anno':'yr','dec.':'dec','sec.':'cent.','giri':'turns','CV':'PS'};
const enName=u=>EN_UNIT[u.cat+'|'+u.name]||EN_UNIT[u.name]||u.name;
const cname=c=>LANG==='en'?(EN_CAT[c.name]||c.name):c.name;
const uname=u=>LANG==='en'?enName(u):u.name;
const usym=u=>LANG==='en'?(EN_SYM[u.sym]||u.sym):u.sym;
const NOTES_EN={
'Pressione':{
pa:`The SI unit of pressure: a force of 1 newton spread over 1 square meter. It is very small, so kPa, MPa or bar are often used.`,
hpa:`Used in weather forecasts: normal atmospheric pressure is about 1013 hPa.`,
kpa:`Widely used in construction and for tires: 100 kPa = 1 bar.`,
mpa:`Typical for the strength of materials, such as steel and concrete.`,
bar:`Close to atmospheric pressure: 1 bar = 100 kPa. Used for tires and plumbing systems.`,
atm:`Standard atmospheric pressure at sea level: 101,325 Pa.`,
mmhg:`Used for blood pressure, for example 120/80 mmHg.`,
torr:`Practically the same as mmHg: the difference is negligible.`,
psi:`Used for tires in the United States: 1 bar is about 14.5 psi.`,
inhg:`Used in aviation and meteorology in the US, for example in altimeters.`,
npm2:`It is the very definition of the pascal: 1 N/m² = 1 Pa.`,
knm2:`Used for floor loads and structural calculations: 1 kN/m² corresponds to about 102 kg of weight on every square meter.`,
mnm2:`Equal to the megapascal.`,
nmm2:`Widely used for the strength of steel and concrete: 1 N/mm² = 1 MPa.`},
'Forza':{kgf:`The force with which Earth pulls on 1 kg: about 9.81 N.`,n:`About the weight of a small apple (100 g).`},
'Massa':{ct:`The carat for gemstones is 0.2 g. Don't confuse it with the gold carat, which indicates purity.`,oz:`Gold and precious metals use the troy ounce (31.1 g), which is different from this one.`,lb:`The pound is about 454 g.`},
'Dati':{bit:`A byte is made of 8 bits. Network speeds are measured in bits, file sizes in bytes.`,kb:`In the decimal system 1 kB = 1000 bytes. For 1024 bytes the kibibyte (KiB) is used.`,gb:`Drive makers use decimal GB (10⁹ bytes), while the operating system often shows GiB: that is why a disk looks smaller than advertised.`,kib:`A kibibyte is 1024 bytes.`,gib:`A gibibyte is 1024³ bytes, about 7% more than a gigabyte.`},
'Potenza':{kw:`For engines: 1 kW is about 1.36 PS (metric horsepower).`,cv:`Metric horsepower is about 735.5 W, slightly less than the mechanical hp.`,hp:`The imperial horsepower is about 745.7 W.`},
'Energia':{cal:`A calorie is one thousandth of a kilocalorie.`,kcal:`The «calories» on food labels are actually kilocalories.`,kwh:`The unit you see on your electricity bill.`,ev:`The energy of a single electron: used in atomic physics.`},
'Velocità':{kn:`A knot is one nautical mile per hour (1.852 km/h), used at sea and in the air.`,mach:`Depends on temperature and altitude: here it is the value at sea level at 15 °C.`},
'Temperatura':{k:`Zero kelvin is absolute zero: −273.15 °C. A 1 K interval equals a 1 °C interval.`,f:`Ice melts at 32 °F and water boils at 212 °F.`},
'Consumo carburante':{l100:`The lower the value, the less it consumes: it is the inverse of km/L.`,mpgus:`The US gallon is smaller than the British one, so the two mpg values differ.`,mpguk:`The British gallon is about 20% larger than the US one.`},
'Volume':{cup:`The US cup is about 237 mL, different from the metric 250 mL cup.`,galus:`The US gallon is about 3.785 L, smaller than the British one.`,galuk:`The British gallon is about 4.546 L.`,bbl:`An oil barrel holds 42 US gallons.`},
'Tempo':{mo:`Average value: 30.44 days.`,y:`Average year of the Gregorian calendar: 365.2425 days.`},
'Lunghezza':{mi:`The land mile is about 1.609 km, different from the nautical mile.`,nmi:`The nautical mile is 1.852 km, i.e. one arcminute of a meridian.`,ly:`The distance light travels in a year: about 9,461 billion km.`},
'Area':{ha:`A hectare is a square 100 m by 100 m.`,ac:`An acre is about 4,047 m², a little over 40% of a hectare.`},
'Angolo':{rad:`A full turn is 2π radians, about 6.283.`},
'Coppia':{nm:`Here it means «newton meter», not to be confused with the nanometer.`},
'Frequenza':{rpm:`Revolutions per minute: 60 rpm = 1 Hz.`}
};

const CATEGORY_KNOW={"it":{"Lunghezza":"Per confrontare due lunghezze, esprimile prima nella stessa unità. Lunghezza e spostamento non sono sempre la stessa cosa: lo spostamento considera anche la direzione.","Area":"L’area cresce con il quadrato della scala lineare: se ogni lato raddoppia, l’area diventa quattro volte maggiore. Per questo le unità di area hanno il quadrato, come m².","Volume":"Il volume cresce con il cubo delle dimensioni: se raddoppi tutti i lati di un solido simile, il volume diventa otto volte maggiore. Le unità cubiche, come m³, descrivono spazio occupato o capacità.","Massa":"La massa indica quanta materia contiene un corpo e si misura in kg. Il peso è una forza, si misura in newton e cambia con la gravità: sulla Luna la massa resta uguale, il peso diminuisce.","Temperatura":"Una differenza di 1 °C equivale a una differenza di 1 K, ma le due scale hanno punti zero diversi. Per convertire le temperature assolute serve quindi anche un offset, non basta moltiplicare.","Tempo":"Il secondo è l’unità SI del tempo; minuti, ore e giorni sono multipli pratici. Mesi e anni di calendario non hanno tutti la stessa durata: qui mese e anno medi sono valori convenzionali.","Velocità":"La velocità media si calcola dividendo la distanza percorsa per il tempo impiegato. La velocità scalare dice quanto rapidamente ci si muove; la velocità vettoriale include anche la direzione.","Accelerazione":"L’accelerazione misura quanto cambia la velocità per unità di tempo. Può esserci anche a velocità costante: in una curva cambia la direzione del moto, quindi cambia la velocità vettoriale.","Forza":"Nel sistema SI la forza si misura in newton: 1 N = 1 kg·m/s². Una forza può accelerare un corpo, deformarlo o contrastare altre forze.","Pressione":"La pressione è la forza distribuita su una superficie: p = F/A. A parità di forza, una superficie più piccola produce una pressione maggiore, come una punta rispetto a una base larga.","Energia":"L’energia può trasferirsi o trasformarsi, ma nei processi ordinari non scompare: cambia forma. Il kWh misura energia; il kW misura la rapidità con cui l’energia viene usata o prodotta.","Potenza":"La potenza è energia trasferita nell’unità di tempo: 1 W = 1 J/s. Un apparecchio più potente usa energia più rapidamente; il consumo totale dipende anche da quanto tempo resta acceso.","Coppia":"La coppia dipende dalla forza e dalla distanza perpendicolare dal fulcro: τ = F·r. Aumentando la lunghezza della leva puoi ottenere la stessa rotazione con meno forza.","Angolo":"Il radiante confronta la lunghezza dell’arco con il raggio: 1 rad corrisponde a un arco lungo quanto il raggio. Un giro completo misura 2π rad, cioè 360°.","Dati":"kB e MB usano prefissi decimali: 1 kB = 1000 B. KiB e MiB usano prefissi binari: 1 KiB = 1024 B; distinguerli chiarisce le differenze tra etichette e capacità visualizzata.","Frequenza":"La frequenza conta i cicli al secondo: 1 Hz = 1 ciclo/s. Il periodo è il tempo di un ciclo e vale T = 1/f: a frequenza più alta corrisponde un periodo più breve.","Consumo carburante":"L/100 km e km/L descrivono lo stesso rapporto in modo inverso: un valore più basso in L/100 km è meglio, mentre un valore più alto in km/L indica maggiore percorrenza per litro.","Densità":"La densità è massa divisa per volume: ρ = m/V. Per confrontarla correttamente indica la temperatura, perché molti materiali si dilatano o si contraggono; un corpo galleggia se la sua densità media è minore di quella del fluido.","Portata":"La portata volumetrica è volume che attraversa una sezione nell’unità di tempo: Q = V/t. In regime stazionario per un fluido incomprimibile vale anche Q = A·v, dove A è la sezione del tubo e v la velocità media.","Corrente":"La corrente elettrica è carica che attraversa una sezione nell’unità di tempo: 1 A = 1 C/s. Nei metalli gli elettroni si muovono in verso opposto alla corrente convenzionale.","Tensione":"La tensione è differenza di potenziale elettrico: indica quanta energia cambia per unità di carica. 1 V = 1 J/C; da sola non dice quanta energia totale viene trasferita.","Resistenza":"La resistenza dipende dal materiale, dalla lunghezza e dalla sezione del conduttore, e spesso anche dalla temperatura. Per un componente ohmico vale la legge di Ohm: V = R·I.","Capacità":"La capacità elettrica è carica accumulata per differenza di potenziale: C = Q/V, e si misura in farad. Non va confusa con i mAh delle batterie, che indicano carica elettrica nominale.","Illuminamento":"L’illuminamento misura il flusso luminoso che arriva su una superficie: 1 lx = 1 lm/m². Non è la luminosità totale della lampada: dipende da distanza, orientamento e area illuminata."},"en":{"Lunghezza":"To compare lengths, first express them in the same unit. Length and displacement are not always the same: displacement also includes direction.","Area":"Area scales with the square of a linear scale: doubling every side makes the area four times larger. That is why area units are squared, such as m².","Volume":"Volume scales with the cube of size: doubling every side of a similar solid makes its volume eight times larger. Cubic units such as m³ describe space occupied or capacity.","Massa":"Mass tells how much matter an object contains and is measured in kilograms. Weight is a force measured in newtons and changes with gravity: on the Moon, mass stays the same while weight decreases.","Temperatura":"A temperature difference of 1 °C equals a difference of 1 K, but the scales have different zero points. Converting absolute temperatures therefore requires an offset as well as multiplication.","Tempo":"The second is the SI unit of time; minutes, hours and days are practical multiples. Calendar months and years have different lengths, so the calculator uses conventional average values.","Velocità":"Average speed is distance travelled divided by time taken. Speed gives how fast something moves; velocity also includes its direction.","Accelerazione":"Acceleration measures how quickly velocity changes. It can occur at constant speed too: turning changes the direction of motion, and therefore changes velocity.","Forza":"The SI unit of force is the newton: 1 N = 1 kg·m/s². A force can accelerate an object, deform it or balance other forces.","Pressione":"Pressure is force spread over an area: p = F/A. For the same force, a smaller area produces greater pressure, as with a point compared with a wide base.","Energia":"Energy can be transferred or transformed, but in ordinary processes it does not disappear; it changes form. A kWh measures energy, while a kW measures how quickly energy is used or produced.","Potenza":"Power is energy transferred per unit of time: 1 W = 1 J/s. A more powerful appliance uses energy faster; total consumption also depends on how long it runs.","Coppia":"Torque depends on force and the perpendicular distance from the pivot: τ = F·r. A longer lever can produce the same turning effect with less force.","Angolo":"A radian compares arc length with radius: 1 rad corresponds to an arc as long as the radius. A full turn is 2π rad, or 360°.","Dati":"kB and MB use decimal prefixes: 1 kB = 1000 B. KiB and MiB use binary prefixes: 1 KiB = 1024 B; distinguishing them explains differences between labels and displayed capacity.","Frequenza":"Frequency counts cycles per second: 1 Hz = 1 cycle/s. The period is the time for one cycle and equals T = 1/f, so a higher frequency means a shorter period.","Consumo carburante":"L/100 km and km/L describe the same ratio in inverse ways: lower L/100 km is better, while higher km/L means more distance per litre.","Densità":"Density is mass divided by volume: ρ = m/V. State the temperature when comparing densities, because many materials expand or contract; an object floats when its average density is lower than the fluid’s.","Portata":"Volumetric flow rate is volume passing through a cross-section per unit time: Q = V/t. For steady incompressible flow, Q = A·v as well, where A is pipe area and v is the average speed.","Corrente":"Electric current is charge passing through a cross-section per unit time: 1 A = 1 C/s. In metals, electrons move opposite to conventional current.","Tensione":"Voltage is an electric potential difference: it tells how much energy changes per unit of charge. 1 V = 1 J/C; by itself it does not tell the total energy transferred.","Resistenza":"Resistance depends on a conductor’s material, length and cross-section, and often on temperature too. An ohmic component follows Ohm’s law: V = R·I.","Capacità":"Capacitance is stored charge per potential difference: C = Q/V, and is measured in farads. It is different from a battery’s mAh rating, which describes nominal electric charge.","Illuminamento":"Illuminance measures luminous flux reaching a surface: 1 lx = 1 lm/m². It is not a lamp’s total light output; it depends on distance, orientation and illuminated area."}};

const CATEGORY_KNOW_EXTRA={"it":{"Lunghezza":["Nel sistema SI l’unità fondamentale di lunghezza è il metro (m).","Quando una misura serve per un lavoro, annota anche la tolleranza o la precisione dello strumento: 12,4 cm e 12,40 cm possono comunicare precisioni diverse."],"Area":["1 ettaro corrisponde a 10.000 m²; un ettaro è quindi un quadrato di 100 m per lato.","Nel passaggio tra unità quadrate va elevato al quadrato anche il fattore di conversione: 1 m² = 10.000 cm²."],"Volume":["1 litro equivale a 1 dm³ e 1 millilitro a 1 cm³.","Per un parallelepipedo rettangolo, volume = lunghezza × larghezza × altezza; usa la stessa unità per tutte e tre le dimensioni."],"Massa":["Una tonnellata vale 1.000 kg e un quintale vale 100 kg.","Per sommare o confrontare masse, convertile tutte nella stessa unità prima del calcolo."],"Temperatura":["Per le variazioni, Δ°F = 1,8 × Δ°C; lo spostamento dello zero non entra nel calcolo delle differenze.","Una temperatura negativa non indica una quantità di calore negativa: descrive la posizione rispetto allo zero della scala scelta."],"Tempo":["1 ora contiene 3.600 secondi; 1 giorno convenzionale contiene 86.400 secondi.","Per misurare una durata, sottrai l’istante iniziale da quello finale; per tempi di calendario considera fusi orari e cambi d’ora."],"Velocità":["1 m/s corrisponde a 3,6 km/h: per passare da m/s a km/h moltiplica per 3,6.","Per confrontare le prestazioni, specifica se usi velocità media, istantanea o massima: sono misure diverse."],"Accelerazione":["La gravità standard è 9,80665 m/s² ed è indicata come 1 g; il valore locale può variare leggermente.","Un’accelerazione opposta al verso del moto riduce la velocità; il segno dipende dall’asse scelto nel calcolo."],"Forza":["La risultante è la somma vettoriale delle forze: due forze uguali in versi opposti si equilibrano.","Il newton prende il nome da Isaac Newton; il simbolo corretto è N, senza punto."],"Pressione":["1 bar = 100 kPa = 100.000 Pa; il bar è pratico ma non è un’unità SI.","Le pressioni relative (manometriche) sono misurate rispetto all’atmosfera; la pressione assoluta include anche quella atmosferica."],"Energia":["1 kWh equivale a 3,6 MJ: è energia, non potenza.","Il joule è l’unità SI; per quantificare il consumo di un apparecchio, moltiplica la potenza per il tempo di utilizzo."],"Potenza":["1 kW = 1.000 W. Un dispositivo da 1 kW usato per un’ora consuma 1 kWh, se lavora a potenza costante.","In un impianto reale la potenza può variare nel tempo: per conoscere l’energia totale occorre considerare tutta la durata di funzionamento."],"Coppia":["La coppia è massima quando la forza agisce perpendicolarmente alla leva; in generale τ = r·F·sin(θ).","Per serrare un fissaggio, rispetta la coppia prescritta dal progetto o dal produttore: una coppia eccessiva può danneggiare il componente."],"Angolo":["Per piccoli angoli espressi in radianti, la lunghezza dell’arco è circa r·θ; l’approssimazione migliora quando θ è vicino a zero.","I gradi dividono il giro in 360 parti; i radianti sono spesso più comodi nei calcoli con circonferenze e funzioni trigonometriche."],"Dati":["Le velocità di rete sono spesso indicate in bit/s, mentre la dimensione dei file è in byte: 1 B = 8 bit.","Un bitrate descrive un flusso nel tempo; una dimensione in byte descrive una quantità memorizzata."],"Frequenza":["A 50 Hz il periodo è 0,02 s, cioè 20 ms: periodo e frequenza sono inversi.","La frequenza di rotazione si può esprimere in giri/min; per convertirla in Hz dividi i giri al minuto per 60."],"Consumo carburante":["Un confronto attendibile richiede condizioni simili: percorso, carico, velocità e stile di guida incidono sul risultato.","L/100 km misura il carburante per distanza; km/L misura la distanza per carburante. Non confrontare i numeri senza considerare quale delle due convenzioni è usata."],"Densità":["1 g/cm³ equivale a 1 kg/L e a 1.000 kg/m³.","La densità relativa confronta la densità di una sostanza con quella di riferimento ed è un rapporto senza unità."],"Portata":["1 L/min equivale a 0,06 m³/h.","La portata aumenta se passa più volume nello stesso tempo; per un tubo, a parità di velocità, una sezione più ampia trasporta più fluido."],"Corrente":["In un nodo elettrico, la somma delle correnti entranti è uguale alla somma di quelle uscenti, secondo la conservazione della carica.","Il simbolo dell’ampere è A; prefissi come mA e kA indicano rispettivamente millesimi e migliaia di ampere."],"Tensione":["In una serie di batterie uguali collegate nello stesso verso, le tensioni si sommano; il collegamento effettivo conta.","La tensione si misura tra due punti del circuito, non in un singolo punto isolato."],"Resistenza":["Resistenze in serie si sommano. In parallelo, la resistenza equivalente è inferiore alla più piccola resistenza del gruppo.","Per un filo uniforme, la resistenza cresce con la lunghezza e diminuisce aumentando la sezione."],"Capacità":["Condensatori in parallelo sommano le capacità; in serie la capacità equivalente diminuisce.","L’energia immagazzinata da un condensatore ideale è E = ½·C·V²: cresce con la capacità e con il quadrato della tensione."],"Illuminamento":["Con una sorgente puntiforme ideale, l’illuminamento diminuisce approssimativamente con il quadrato della distanza.","Per una misura ripetibile, mantieni orientamento e posizione del sensore uguali: inclinare il piano cambia la luce che intercetta."]},"en":{"Lunghezza":["The metre (m) is the SI base unit of length.","For work measurements, record the instrument tolerance or precision too: 12.4 cm and 12.40 cm can imply different precision."],"Area":["1 hectare equals 10,000 m², the area of a square 100 m on each side.","When converting square units, square the conversion factor too: 1 m² = 10,000 cm²."],"Volume":["1 litre equals 1 dm³, and 1 millilitre equals 1 cm³.","For a rectangular prism, volume = length × width × height; use the same unit for all three dimensions."],"Massa":["A metric tonne is 1,000 kg and a quintal is 100 kg.","Convert masses to the same unit before adding or comparing them."],"Temperatura":["For temperature changes, Δ°F = 1.8 × Δ°C; the offset between zero points does not apply to differences.","A negative temperature does not mean a negative amount of heat; it is a position relative to the chosen scale’s zero."],"Tempo":["1 hour contains 3,600 seconds; a conventional day contains 86,400 seconds.","To measure elapsed time, subtract the start instant from the end instant; calendar times may involve time zones and daylight-saving changes."],"Velocità":["1 m/s equals 3.6 km/h: multiply by 3.6 to convert m/s to km/h.","When comparing performance, specify whether you mean average, instantaneous or maximum speed; they are different measures."],"Accelerazione":["Standard gravity is 9.80665 m/s² and is denoted 1 g; local gravity can vary slightly.","Acceleration opposite to the direction of motion reduces speed; its sign depends on the axis chosen for the calculation."],"Forza":["Resultant force is the vector sum of forces: two equal forces in opposite directions balance.","The newton is named after Isaac Newton; its symbol is N, without a period."],"Pressione":["1 bar = 100 kPa = 100,000 Pa; the bar is practical but is not an SI unit.","Gauge pressure is measured relative to the atmosphere; absolute pressure includes atmospheric pressure."],"Energia":["1 kWh equals 3.6 MJ: it is energy, not power.","The joule is the SI unit; to estimate an appliance’s energy use, multiply power by operating time."],"Potenza":["1 kW = 1,000 W. A 1 kW device running for one hour uses 1 kWh if its power stays constant.","In real systems power can vary over time; total energy accounts for the full operating period."],"Coppia":["Torque is greatest when force acts perpendicular to the lever; in general, τ = r·F·sin(θ).","For a fastener, follow the design or manufacturer’s specified torque: too much can damage the component."],"Angolo":["For small angles in radians, arc length is approximately r·θ; the approximation improves as θ approaches zero.","Degrees divide a turn into 360 parts; radians are often more convenient for circle and trigonometry calculations."],"Dati":["Network speeds are often given in bit/s, while file sizes use bytes: 1 B = 8 bits.","A bitrate describes a flow over time; a byte size describes an amount stored."],"Frequenza":["At 50 Hz the period is 0.02 s, or 20 ms: period and frequency are reciprocals.","Rotational frequency can be stated in revolutions per minute; divide rpm by 60 to convert to Hz."],"Consumo carburante":["A fair comparison needs similar conditions: route, load, speed and driving style all affect the result.","L/100 km measures fuel per distance; km/L measures distance per fuel. Do not compare the numbers without checking the convention."],"Densità":["1 g/cm³ equals 1 kg/L and 1,000 kg/m³.","Relative density compares a substance’s density with a reference density and is a ratio without units."],"Portata":["1 L/min equals 0.06 m³/h.","Flow rate increases when more volume passes in the same time; in a pipe, a larger cross-section carries more fluid at the same speed."],"Corrente":["At an electrical junction, total current entering equals total current leaving, by conservation of charge.","The ampere symbol is A; prefixes such as mA and kA mean thousandths and thousands of an ampere."],"Tensione":["In a series of identical batteries connected in the same direction, voltages add; the actual connection matters.","Voltage is measured between two points in a circuit, not at one isolated point."],"Resistenza":["Resistances in series add. In parallel, the equivalent resistance is lower than the smallest resistance in the group.","For a uniform wire, resistance increases with length and decreases as cross-sectional area increases."],"Capacità":["Capacitors in parallel add their capacitances; in series the equivalent capacitance decreases.","The energy stored by an ideal capacitor is E = ½·C·V²: it grows with capacitance and with the square of voltage."],"Illuminamento":["For an ideal point source, illuminance decreases approximately with the square of distance.","For repeatable readings, keep the sensor position and orientation the same: tilting the surface changes the light it intercepts."]}};

function equiv(ci,i){const us=CATS[ci].units,u=us[i];if(u.f===undefined)return [];return us.filter((o,j)=>j!==i&&o.f!==undefined&&Math.abs(o.f-u.f)<=1e-9*Math.abs(u.f));}
let KIR={i1:'2',i2:'1',v:'12',r1:'2',r2:'4'};
function kirchhoffGuide(){
 const en=LANG==='en';
 const title=en?"Kirchhoff’s laws — a guide for circuit analysis":'Leggi di Kirchhoff: guida all’analisi dei circuiti';
 const intro=en?'Use both laws with Ohm’s law to find unknown currents and voltages in a circuit. Choose current directions first; a negative result means the actual direction is opposite.':'Usa entrambe le leggi insieme alla legge di Ohm per trovare correnti e tensioni incognite. Scegli prima i versi delle correnti: un risultato negativo indica che il verso reale è opposto.';
 const kclTitle=en?'1. Current law (KCL)':'1. Legge delle correnti (LKC)';
 const kclFormula=en?'Σ I entering = Σ I leaving':'Σ I entranti = Σ I uscenti';
 const kclBody=en?'At a junction, charge does not build up: the total current entering equals the total current leaving.':'In un nodo la carica non si accumula: la somma delle correnti entranti uguaglia quella delle correnti uscenti.';
 const kclExample=en?'Enter two incoming currents to calculate the outgoing current.':'Inserisci due correnti entranti per calcolare quella uscente.';
 const kvlTitle=en?'2. Voltage law (KVL)':'2. Legge delle tensioni (LKT)';
 const kvlFormula=en?'Σ ΔV around a closed loop = 0':'Σ ΔV lungo una maglia chiusa = 0';
 const kvlBody=en?'Around any closed loop, voltage rises and drops balance. For a resistor, the drop is V = R·I.':'Lungo una maglia chiusa, aumenti e cadute di tensione si bilanciano. Su una resistenza, la caduta è V = R·I.';
 const kvlExample=en?'Enter the source voltage and two series resistors for a quick calculation.':'Inserisci la tensione del generatore e due resistenze in serie per un calcolo rapido.';
 const note=en?'These are ideal low-voltage DC examples for learning. This guide is not a wiring design or a substitute for electrical codes. Never work on live mains circuits.':'Sono esempi didattici di circuiti ideali in corrente continua a bassa tensione. La scheda non è un progetto di cablaggio né sostituisce le norme: non lavorare mai su circuiti di rete sotto tensione.';
 const nm=(key)=>en?({i1:'Incoming current I₁ (A)',i2:'Incoming current I₂ (A)',v:'Source voltage V (V)',r1:'Resistor R₁ (Ω)',r2:'Resistor R₂ (Ω)'}[key]):({i1:'Corrente entrante I₁ (A)',i2:'Corrente entrante I₂ (A)',v:'Tensione generatore V (V)',r1:'Resistenza R₁ (Ω)',r2:'Resistenza R₂ (Ω)'}[key]);
 const field=(key)=>`<label>${nm(key)}<input type="number" inputmode="decimal" step="any" min="0" data-kir="${key}" value="${KIR[key]}" aria-label="${nm(key)}"></label>`;
 return `<section class="kirchhoff-guide" aria-labelledby="kirchhoff-title"><h3 id="kirchhoff-title">${title}</h3><p class="k-intro">${intro}</p><div class="kirchhoff-cards"><article class="kirchhoff-card"><h4>${kclTitle}</h4><p class="k-law">${kclFormula}</p><svg viewBox="0 0 320 170" role="img" aria-label="${en?'Two current arrows enter a junction and one leaves':'Due correnti entrano in un nodo e una ne esce'}"><defs><marker id="kcl-arrowhead" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="var(--accent)"/></marker></defs><path class="k-wire" d="M20 92H151M160 20V81M169 92H300"/><circle class="k-node" cx="160" cy="92" r="9"/><path class="k-arrow" d="M52 92H118M160 28V62M202 92H268"/><text data-kir-svg="i1" x="58" y="78">I₁ = 2 A</text><text data-kir-svg="i2" x="170" y="45">I₂ = 1 A</text><text data-kir-svg="iout" x="218" y="78">I₃ = 3 A</text></svg><p>${kclBody}</p><p class="kcalc-hint">${kclExample}</p><div class="kcalc-fields">${field('i1')}${field('i2')}</div><output class="kcalc-result" data-kir-result="node" aria-live="polite"></output></article><article class="kirchhoff-card"><h4>${kvlTitle}</h4><p class="k-law">${kvlFormula}</p><svg viewBox="0 0 320 170" role="img" aria-label="${en?'A source and two series resistors in a closed loop':'Un generatore e due resistenze in serie in una maglia chiusa'}"><defs><marker id="k-arrowhead-loop" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="var(--accent)"/></marker></defs><path class="k-wire" d="M75 35H125M195 35H245V135H75V78M75 35V57"/><rect class="k-component" x="125" y="23" width="70" height="24" rx="6"/><rect class="k-component" x="233" y="69" width="24" height="44" rx="6"/><path class="k-battery" d="M65 59H85M69 76H81"/><path d="M116 62H218V126H94V82" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="5 5" marker-end="url(#k-arrowhead-loop)"/><text data-kir-svg="r1" x="142" y="19">R₁ = 2 Ω</text><text data-kir-svg="r2" x="263" y="94">R₂ = 4 Ω</text><text data-kir-svg="v" x="23" y="91">12 V</text><text data-kir-svg="i" x="123" y="151">I = 2 A</text></svg><p>${kvlBody}</p><p class="kcalc-hint">${kvlExample}</p><div class="kcalc-fields">${field('v')}${field('r1')}${field('r2')}</div><output class="kcalc-result" data-kir-result="loop" aria-live="polite"></output></article></div><p class="k-note">${note}</p></section>`;
}
function calcKirchhoff(root=document.querySelector('#info')){
 if(!root)return;
 const read=key=>{const raw=String(KIR[key]??'').trim();return raw===''?NaN:Number(raw.replace(',','.'));};
 const values={i1:read('i1'),i2:read('i2'),v:read('v'),r1:read('r1'),r2:read('r2')};
 const validNode=Number.isFinite(values.i1)&&values.i1>=0&&Number.isFinite(values.i2)&&values.i2>=0;
 const validLoop=Number.isFinite(values.v)&&values.v>=0&&Number.isFinite(values.r1)&&values.r1>0&&Number.isFinite(values.r2)&&values.r2>0;
 const show=n=>fmt(n);
 const node=root.querySelector('[data-kir-result="node"]'),loop=root.querySelector('[data-kir-result="loop"]');
 if(node){node.textContent=validNode?(LANG==='en'?`Outgoing current I₃ = ${show(values.i1+values.i2)} A`:`Corrente uscente I₃ = ${show(values.i1+values.i2)} A`):(LANG==='en'?'Enter valid currents (0 or greater).':'Inserisci correnti valide (da 0 in su).');root.querySelector('[data-kir-svg="i1"]').textContent=`I₁ = ${show(values.i1)} A`;root.querySelector('[data-kir-svg="i2"]').textContent=`I₂ = ${show(values.i2)} A`;root.querySelector('[data-kir-svg="iout"]').textContent=`I₃ = ${validNode?show(values.i1+values.i2):'—'} A`;}
 if(loop){const total=values.r1+values.r2,current=values.v/total,v1=current*values.r1,v2=current*values.r2;loop.textContent=validLoop?(LANG==='en'?`I = ${show(current)} A · V₁ = ${show(v1)} V · V₂ = ${show(v2)} V`:`I = ${show(current)} A · V₁ = ${show(v1)} V · V₂ = ${show(v2)} V`):(LANG==='en'?'Enter V ≥ 0 and resistances greater than 0.':'Inserisci V ≥ 0 e resistenze maggiori di 0.');root.querySelector('[data-kir-svg="r1"]').textContent=`R₁ = ${show(values.r1)} Ω`;root.querySelector('[data-kir-svg="r2"]').textContent=`R₂ = ${show(values.r2)} Ω`;root.querySelector('[data-kir-svg="v"]').textContent=`${show(values.v)} V`;root.querySelector('[data-kir-svg="i"]').textContent=`I = ${validLoop?show(current):'—'} A`;}
}

let _infoKey='';
function renderInfo(){
 const box=document.querySelector('#info'),guideBox=document.querySelector('#kirchhoff-host'),c=CATS[S.ci],us=c.units,parts=[];
 const key=[S.ci,S.fi,S.ti,LANG].join('|');
 if(key===_infoKey&&box.innerHTML) return;
 _infoKey=key;
 const a=us[S.fi],b=us[S.ti];
 const categoryNote=(CATEGORY_KNOW[LANG]||{})[c.name];
 const extraNotes=((CATEGORY_KNOW_EXTRA[LANG]||{})[c.name]||[]);
 guideBox.innerHTML=c.name==='Resistenza'?kirchhoffGuide():'';
 if(categoryNote||extraNotes.length) parts.push(`<div class='it know-category'>${[categoryNote,...extraNotes].filter(Boolean).map(note=>`<p>${note}</p>`).join('')}</div>`);
 if(S.fi!==S.ti&&a.f!==undefined&&b.f!==undefined&&Math.abs(a.f-b.f)<=1e-9*Math.abs(a.f)){
  parts.push(`<p class='same'>${T('same')(usym(a),usym(b))}</p>`);
 }
 [S.fi,S.ti].filter((i,k,arr)=>arr.indexOf(i)===k).forEach(i=>{
  const u=us[i],eq=equiv(S.ci,i),nt=((LANG==='en'?NOTES_EN:NOTES)[c.name]||{})[u.id];
  if(!eq.length&&!nt) return;
  let h=`<div class='it'><strong>${uname(u)} (${usym(u)})</strong>`;
  if(eq.length){h+=`<p>1 ${usym(u)} = `+eq.map(o=>`1 <button type='button' class='chip' data-i='${us.indexOf(o)}'>${usym(o)} (${uname(o)})</button>`).join(' = ')+`</p>`;}
  if(nt){h+=`<p>${nt}</p>`;}
  parts.push(h+`</div>`);
 });
 box.hidden=!parts.length;
 box.innerHTML=parts.length?`<h2>${T('know')}</h2>`+parts.join(''):'';
 calcKirchhoff(guideBox);
}

const $=s=>document.querySelector(s);
/* Conversioni pure: la logica vive in lib/pure.js (testabile con Node). */
const toBase=CalcolatorePure.toBase;
const fromBase=CalcolatorePure.fromBase;
const convert=(x,ci,fi,ti)=>CalcolatorePure.convertUnits(x,CATS[ci].units[fi],CATS[ci].units[ti]);

/* v2.3.3 prestazioni: i formattatori Intl si riusano (cache per lingua e
   opzioni) invece di ricrearli a ogni numero: la lista valute ne formatta
   ~160 a ogni tasto. Stesso output, meno lavoro. */
const _nfCache={};
function nf(loc,opts){
  const k=loc+'|'+JSON.stringify(opts);
  return _nfCache[k]||(_nfCache[k]=new Intl.NumberFormat(loc,opts));
}
function fmt(n){
  const en=LANG==='en', loc=en?'en-US':'it-IT';
  if(!isFinite(n)) return '—';
  if(n===0) return '0';
  if(Math.abs(n)<1e10) n=Number(n.toPrecision(13));
  const a=Math.abs(n);
  if(a>=1e15||a<1e-6){
    return n.toExponential(6).replace(/\.?0+e/,'e').replace('.',en?'.':',').replace('e+','e');
  }
  if(a>=1e10) return nf(loc,{maximumFractionDigits:0}).format(Math.round(n));
  return nf(loc,{maximumSignificantDigits:10}).format(n);
}
function fmtHTML(n){
  return fmt(n).replace(/e(-?\d+)$/,' × 10<sup>$1</sup>');
}
function parse(s){
  if(typeof s!=='string'&&typeof s!=='number') return NaN;
  s=String(s).trim().replace(/\s/g,'');
  if(s===''||/^[-+.,]+$/.test(s)) return NaN;
  /* Solo cifre, segno, separatori decimali/migliaia e notazione
     scientifica con esponente intero: refusi come "12e", "0x10",
     "1.234.56" o "1,2,3" devono dare errore, non un numero
     plausibile ma sbagliato. */
  if(!/^[+-]?(\d[\d.,]*|\.\d+|,\d+)([eE][+-]?\d+)?$/.test(s)) return NaN;
  const sci=s.toLowerCase().split('e');
  if(sci.length===2){
    const mant=parse(sci[0]), exp=Number(sci[1]);
    const sciVal=(isFinite(mant)&&Number.isInteger(exp))?mant*Math.pow(10,exp):NaN;
    return isFinite(sciVal)?sciVal:NaN;
  }
  const sign=s.startsWith('-')?-1:1;
  const body=s.replace(/^[+-]/,'');
  const numDots=(body.match(/\./g)||[]).length, numCommas=(body.match(/,/g)||[]).length;
  let norm=null;
  if(numDots>0&&numCommas>0){
    /* Ultimo separatore = decimale, l'altro deve raggruppare le
       migliaia a tre cifre: 1.234,56 e 1,234.56 sì, 12.34,56 no. */
    const lc=body.lastIndexOf(','), ld=body.lastIndexOf('.');
    const dec=lc>ld?',':'.', thou=dec===','?'.':',';
    const [intPart,fracPart]=body.split(dec);
    if(fracPart===undefined||!/^\d+$/.test(fracPart)) return NaN;
    const groups=intPart.split(thou);
    if(groups.some((g,i)=>!/^\d+$/.test(g)||(i>0&&g.length!==3)||(i===0&&g.length>3))) return NaN;
    norm=groups.join('')+'.'+fracPart;
  } else if(numDots>1||numCommas>1){
    /* Un solo tipo di separatore ripetuto: solo migliaia a tre
       cifre (1.234.567), niente decimali impliciti. */
    const sep=numDots>1?'.':',';
    const groups=body.split(sep);
    if(groups.some((g,i)=>!/^\d+$/.test(g)||(i>0&&g.length!==3)||(i===0&&g.length>3))) return NaN;
    norm=groups.join('');
  } else {
    norm=body.replace(',','.');
    if(!/^(\d+(\.\d*)?|\.\d+)$/.test(norm)) return NaN;
  }
  const num=sign*Number(norm);
  return isFinite(num)?num:NaN;
}

let S={ci:0,fi:CATS[0].def[0],ti:CATS[0].def[1],v:'1'};
try{
  const r=JSON.parse(localStorage.getItem('convertitore-unita')||'null');
  if(r&&CATS[r.ci]&&CATS[r.ci].units[r.fi]&&CATS[r.ci].units[r.ti]){
    S.ci=r.ci;S.fi=r.fi;S.ti=r.ti;
    if(typeof r.v==='string') S.v=r.v;
  }
}catch(e){}
function save(){try{localStorage.setItem('convertitore-unita',JSON.stringify(S));}catch(e){}}

function renderCats(){
  const geoSide=(typeof UNITS_TOOL!=='undefined'&&UNITS_TOOL==='geo');
  $('#cats').innerHTML=CATS.map((c,i)=>({c,i}))
    .filter(({i})=>isGeoCat(i)===geoSide)
    .map(({c,i})=>`<button type="button" data-i="${i}" aria-pressed="${i===S.ci}">${cname(c)}</button>`).join('');
}
function renderSelects(){
  const opts=CATS[S.ci].units.map((u,i)=>`<option value="${i}">${uname(u)} (${usym(u)})</option>`).join('');
  $('#sf').innerHTML=opts; $('#st').innerHTML=opts;
  $('#sf').value=S.fi; $('#st').value=S.ti;
}
function update(){
  const c=CATS[S.ci], us=c.units, x=parse(S.v), ok=!isNaN(x);
  const v=$('#v');
  if(v.value!==S.v) v.value=S.v;
  v.setAttribute('aria-invalid',(!ok&&S.v.trim()!=='')?'true':'false');
  $('#sf').value=S.fi; $('#st').value=S.ti;

  const res=$('#res');
  const out=ok?convert(x,S.ci,S.fi,S.ti):NaN;
  res.innerHTML=ok?fmtHTML(out):'—';
  res.classList.toggle('long',res.textContent.length>13);
  res.dataset.plain=ok?fmt(out):'';

  const one=convert(1,S.ci,S.fi,S.ti);
  $('#eq').textContent=`1 ${usym(us[S.fi])} = ${fmt(one)} ${usym(us[S.ti])}`;
  $('#cs').textContent='';
  renderInfo();
  renderUSteps();

  $('#lt').textContent=T('list')(cname(c).toLowerCase());
  const listEl=$('#list');
  if(!listEl._ci||listEl._ci!==S.ci||listEl.children.length!==us.length){
    listEl.innerHTML=us.map((u,i)=>{
      const r=ok?convert(x,S.ci,S.fi,i):NaN;
      return `<button type="button" data-i="${i}"${i===S.ti?' aria-current="true"':''}>`+
        `<span class="n">${uname(u)}<span class="s">${usym(u)}</span></span>`+
        `<span class="x">${ok?fmtHTML(r):'—'}</span></button>`;
    }).join('');
    listEl._ci=S.ci;
  } else {
    for(let i=0;i<us.length;i++){
      const btn=listEl.children[i];
      if(btn){
        btn.setAttribute('aria-current',String(i===S.ti));
        const r=ok?convert(x,S.ci,S.fi,i):NaN;
        const xHtml=ok?fmtHTML(r):'—';
        const xSpan=btn.querySelector('.x');
        if(xSpan&&xSpan.innerHTML!==xHtml) xSpan.innerHTML=xHtml;
      }
    }
  }
  save();
  scheduleUnitHistory();
  renderUnitHistory();
}

/* --- Cronologia e preferiti delle conversioni di unità (localStorage) --- */
const UNIT_HIST_KEY='convertitore-unit-history',UNIT_FAV_KEY='convertitore-unit-favorites';
let unitHistory=[],unitFavorites=[],unitHistTimer=0,unitHistRendered='';
function loadUnitHistory(){
  const valid=e=>e&&CATS[e.ci]&&CATS[e.ci].units[e.fi]&&CATS[e.ci].units[e.ti];
  try{const h=JSON.parse(localStorage.getItem(UNIT_HIST_KEY)||'null');if(Array.isArray(h))unitHistory=h.filter(e=>valid(e)&&typeof e.v==='string').slice(0,10);}catch(e){}
  try{const f=JSON.parse(localStorage.getItem(UNIT_FAV_KEY)||'null');if(Array.isArray(f))unitFavorites=f.filter(valid).slice(0,12);}catch(e){}
}
function saveUnitHistory(){try{localStorage.setItem(UNIT_HIST_KEY,JSON.stringify(unitHistory));localStorage.setItem(UNIT_FAV_KEY,JSON.stringify(unitFavorites));}catch(e){}}
function unitPairLabel(e){const c=CATS[e.ci];if(!c)return '';return `${uname(c.units[e.fi])} \u2192 ${uname(c.units[e.ti])}`;}
let unitUserEditAt=0;
document.addEventListener('input',e=>{if(e.target.id==='v')unitUserEditAt=Date.now();},true);
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#swap,#cats,#ulist,#ufav,#uhist-list'))unitUserEditAt=Date.now();},true);
function scheduleUnitHistory(){
  if(Date.now()-unitUserEditAt>5000)return; /* niente cronologia dal solo avvio/cambio lingua */
  if(unitHistTimer)clearTimeout(unitHistTimer);
  unitHistTimer=setTimeout(()=>{
    const x=parse(S.v);
    if(isNaN(x)||!S.v.trim())return;
    const e={ci:S.ci,fi:S.fi,ti:S.ti,v:S.v};
    if(unitHistory.length&&JSON.stringify(unitHistory[0])===JSON.stringify(e))return;
    unitHistory=[e,...unitHistory.filter(h=>JSON.stringify(h)!==JSON.stringify(e))].slice(0,10);
    saveUnitHistory();renderUnitHistory();
  },700);
}
function applyUnitEntry(e){
  if(!CATS[e.ci])return;
  setCat(e.ci);
  S.fi=e.fi;S.ti=e.ti;S.v=e.v;
  update();
  document.querySelector('#v')?.focus();
}
function toggleUnitFavorite(){
  const e={ci:S.ci,fi:S.fi,ti:S.ti};
  const k=JSON.stringify(e);
  const i=unitFavorites.findIndex(f=>JSON.stringify(f)===k);
  if(i>=0)unitFavorites.splice(i,1);else unitFavorites=[e,...unitFavorites].slice(0,12);
  saveUnitHistory();unitHistRendered='';renderUnitHistory();
}
function renderUnitHistory(){
  const favEl=document.querySelector('#ufav'),histEl=document.querySelector('#uhist-list'),favBtn=document.querySelector('#fav-unit');
  if(!favEl||!histEl)return;
  const key=JSON.stringify([unitHistory,unitFavorites,LANG,S.ci,S.fi,S.ti]);
  if(key===unitHistRendered)return;unitHistRendered=key;
  const isFav=unitFavorites.some(f=>f.ci===S.ci&&f.fi===S.fi&&f.ti===S.ti);
  if(favBtn){favBtn.setAttribute('aria-pressed',String(isFav));favBtn.textContent=(isFav?'\u2605 ':'\u2606 ')+(LANG==='en'?'Favorite':'Preferito');}
  const item=e=>`<button type="button" class="hist-item" data-ci="${e.ci}" data-fi="${e.fi}" data-ti="${e.ti}" data-v="${encodeURIComponent(e.v||'')}"><span>${esc(unitPairLabel(e))}</span>${e.v?`<span class="hist-v">${esc(e.v)} ${esc(usym(CATS[e.ci].units[e.fi]))}</span>`:''}</button>`;
  favEl.innerHTML=unitFavorites.length?unitFavorites.map(item).join(''):`<p class="note">${LANG==='en'?'No favorites yet. Tap \u2606 Favorite on a conversion to save it here.':'Nessun preferito. Tocca \u2606 Preferito su una conversione per salvarla qui.'}</p>`;
  histEl.innerHTML=unitHistory.length?unitHistory.map(item).join(''):`<p class="note">${LANG==='en'?'No conversions yet.':'Nessuna conversione ancora.'}</p>`;
}
loadUnitHistory();
document.querySelector('#ufav')?.addEventListener('click',e=>{const b=e.target.closest('.hist-item');if(!b)return;applyUnitEntry({ci:+b.dataset.ci,fi:+b.dataset.fi,ti:+b.dataset.ti,v:document.querySelector('#v')?.value||''});});
document.querySelector('#uhist-list')?.addEventListener('click',e=>{const b=e.target.closest('.hist-item');if(!b)return;applyUnitEntry({ci:+b.dataset.ci,fi:+b.dataset.fi,ti:+b.dataset.ti,v:decodeURIComponent(b.dataset.v||'')});});
document.querySelector('#uhist-clear')?.addEventListener('click',()=>{unitHistory=[];saveUnitHistory();unitHistRendered='';renderUnitHistory();});
document.querySelector('#fav-unit')?.addEventListener('click',toggleUnitFavorite);
document.querySelector('#scopy')?.addEventListener('click',()=>copyText(document.querySelector('#sres')?.dataset.plain||'',document.querySelector('#scs')));
let unitsInitialized=false, unitExtrasTimer=0, unitExtrasIdle=0;
function scheduleUnitExtras(){
  if(unitExtrasTimer) clearTimeout(unitExtrasTimer);
  if(unitExtrasIdle&&window.cancelIdleCallback) cancelIdleCallback(unitExtrasIdle);
  const draw=()=>{
    unitExtrasTimer=0; unitExtrasIdle=0;
    if(MODE!=='units') return;
    renderScene(); renderExper(); calcBuild();
  };
  requestAnimationFrame(()=>{
    if(window.requestIdleCallback) unitExtrasIdle=requestIdleCallback(draw,{timeout:350});
    else unitExtrasTimer=setTimeout(draw,70);
  });
}
function initUnits(){
  if(!unitsInitialized){renderCats();renderSelects();update();renderUnitHistory();unitsInitialized=true;}
  scheduleUnitExtras();
}
function setCat(i,fi,ti){
  if(typeof i==='string') i=CATS.findIndex(c=>c.name===i);
  if(!CATS[i]) return;
  if(fi!==undefined&&!CATS[i].units[fi]) fi=undefined;
  if(ti!==undefined&&!CATS[i].units[ti]) ti=undefined;
  S.ci=i;
  S.fi=fi!==undefined?fi:CATS[i].def[0];
  S.ti=ti!==undefined?ti:CATS[i].def[1];
  /* Una categoria geometrica vive nel lato Geometria (strumento
     "Converti misure"), le altre nel lato Converti: ricerca, Cmd+K,
     cronologia, preferiti e link atterrano sempre al posto giusto. */
  if(typeof UNITS_TOOL!=='undefined'&&typeof GEO!=='undefined'){
    if(isGeoCat(i)){UNITS_TOOL='geo';GEO.tool='conv';}
    else if(UNITS_TOOL==='geo'&&GEO.tool==='conv'){UNITS_TOOL='convert';}
  }
  renderCats(); renderSelects(); update(); unitsInitialized=true;
  if(typeof setUnitsTool==='function'&&MODE==='units') setUnitsTool(UNITS_TOOL);
  $('#scene').hidden=true; $('#exper').hidden=true; $('#fx').hidden=true;
  scheduleUnitExtras();
}

$('#cats').addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b) return;
  const i=+b.dataset.i;
  if(i!==S.ci) setCat(i);
});
$('#v').addEventListener('input',e=>{S.v=e.target.value;update();});
$('#sf').addEventListener('change',e=>{S.fi=+e.target.value;update();});
$('#st').addEventListener('change',e=>{S.ti=+e.target.value;update();});
/* Animazione switch (v2.2.4): l'icona con le frecce ruota di 180° a ogni
   scambio, accumulando la rotazione (non torna indietro di scatto), e i due
   blocchi Da/A si scambiano con un breve scorrimento reciproco. Il calcolo
   resta immediato e click rapidi ripetuti non si bloccano: le animazioni
   in corso vengono annullate e ripartono dallo stato corrente. */
function animateSwap(btn){
  if(!btn) return;
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rot=(parseFloat(btn.dataset.swapRot)||0)+180;
  btn.dataset.swapRot=String(rot);
  btn.style.setProperty('--swap-rot',rot+'deg');
  const conv=btn.closest('.conv');
  if(conv&&typeof conv.animate==='function'){
    const fields=conv.querySelectorAll(':scope > .field');
    if(fields.length>=2){
      const opts={duration:260,easing:'cubic-bezier(.3,.9,.3,1)'};
      fields.forEach(f=>{if(f.getAnimations)f.getAnimations().forEach(a=>a.cancel());});
      fields[0].animate([{transform:'translateY(10px)',opacity:.5},{transform:'translateY(0)',opacity:1}],opts);
      fields[1].animate([{transform:'translateY(-10px)',opacity:.5},{transform:'translateY(0)',opacity:1}],opts);
    }
  }
  if(typeof haptic==='function') haptic(12);
}
$('#swap').addEventListener('click',e=>{[S.fi,S.ti]=[S.ti,S.fi];update();animateSwap(e.currentTarget);});
$('#list').addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b) return;
  const i=+b.dataset.i;
  const swapped=i===S.fi; if(swapped){[S.fi,S.ti]=[S.ti,S.fi];} else {S.ti=i;}
  update(); if(swapped) animateSwap($('#swap'));
});
$('#copy').addEventListener('click',async()=>{
  const t=$('#res').dataset.plain;
  const st=$('#cs');
  if(!t){st.textContent=T('nothing');return;}
  let done=false;
  try{await navigator.clipboard.writeText(t);done=true;}catch(e){}
  if(!done){
    try{
      const ta=document.createElement('textarea');
      ta.value=t; ta.style.position='fixed'; ta.style.opacity='0';
      document.body.appendChild(ta); ta.select();
      done=document.execCommand('copy'); ta.remove();
    }catch(e){}
  }
  st.textContent=done?T('copied'):T('copyFail');
});

$('#kirchhoff-host').addEventListener('input',e=>{
  const el=e.target.closest('input[data-kir]'); if(!el)return;
  KIR[el.dataset.kir]=el.value;
  calcKirchhoff($('#kirchhoff-host'));
});
$('#info').addEventListener('click',e=>{
  const b=e.target.closest('button.chip'); if(!b) return;
  const i=+b.dataset.i;
  const swapped=i===S.fi; if(swapped){[S.fi,S.ti]=[S.ti,S.fi];} else {S.ti=i;}
  update(); if(swapped) animateSwap($('#swap'));
});

/* ricerca */
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
$('#q').addEventListener('input',e=>{
  const q=norm(e.target.value.trim()), box=$('#hits');
  if(!q){box.hidden=true;box.innerHTML='';return;}
  const hits=[];
  CATS.forEach((c,ci)=>c.units.forEach((u,ui)=>{
    if(norm(u.name).includes(q)||norm(enName(u)).includes(q)||norm(u.sym).includes(q)||norm(EN_SYM[u.sym]||u.sym).includes(q)) hits.push({ci,ui,u,c});
  }));
  box.hidden=false;
  box.innerHTML=hits.length
    ? hits.slice(0,8).map(h=>`<li><button type="button" data-ci="${h.ci}" data-ui="${h.ui}"><span>${uname(h.u)} (${usym(h.u)})</span><span class="cat">${cname(h.c)}</span></button></li>`).join('')
    : `<li class="none">${T('none')}</li>`;
});
$('#hits').addEventListener('click',e=>{
  const b=e.target.closest('button[data-ci]'); if(!b) return;
  const ci=+b.dataset.ci, ui=+b.dataset.ui;
  if(ci!==S.ci){
    const d=CATS[ci].def;
    setCat(ci,ui,d[1]!==ui?d[1]:d[0]);
  } else {
    if(S.ti===ui) S.ti=S.fi;
    S.fi=ui; update();
  }
  $('#q').value=''; $('#hits').hidden=true; $('#hits').innerHTML='';
});

/* ===== valute e scale di disegno ===== */
const RATES_SNAP={base:'USD',ts:1791849451000,rates:{"USD":1,"AED":3.6725,"AFN":64.924614,"ALL":81.907653,"AMD":362.201696,"ANG":1.79,"AOA":928.339731,"ARS":1515.8766,"AUD":1.436501,"AWG":1.79,"AZN":1.699787,"BAM":1.750825,"BBD":2,"BDT":123.198998,"BGN":1.750825,"BHD":0.376,"BIF":3001.103523,"BMD":1,"BND":1.280792,"BOB":11.842148,"BRL":4.989911,"BSD":1,"BTN":95.913362,"BWP":13.974043,"BYN":3.011836,"BZD":2,"CAD":1.427373,"CDF":2312.138431,"CHF":0.834009,"CLF":0.024719,"CLP":977.033618,"CNH":6.694513,"CNY":6.70582,"COP":3198.099135,"CRC":455.303365,"CUP":24,"CVE":98.707321,"CZK":21.829017,"DJF":177.721,"DKK":6.684975,"DOP":60.873077,"DZD":134.631082,"EGP":52.658715,"ERN":15,"ETB":161.476064,"EUR":0.895156,"FJD":2.248408,"FKP":0.75643,"FOK":6.686339,"GBP":0.756615,"GEL":2.596409,"GGP":0.75643,"GHS":11.772815,"GIP":0.75643,"GMD":74.559797,"GNF":8800.490983,"GTQ":7.64477,"GYD":209.038401,"HKD":7.847659,"HNL":26.838812,"HRK":6.744754,"HTG":130.923287,"HUF":326.831837,"IDR":17924.343507,"ILS":3.076893,"IMP":0.75643,"INR":95.90693,"IQD":1508.260905,"IRR":1718298.042257,"ISK":122.079821,"JEP":0.75643,"JMD":158.979857,"JOD":0.709,"JPY":158.544079,"KES":129.690434,"KGS":87.469028,"KHR":4054.023004,"KID":1.43646,"KMF":440.40102,"KRW":1333.744079,"KWD":0.311015,"KYD":0.833333,"KZT":450.740106,"LAK":22218.824732,"LBP":89500,"LKR":330.778402,"LRD":170.808183,"LSL":16.543726,"LYD":6.423041,"MAD":9.71107,"MDL":17.871956,"MGA":4526.158467,"MKD":54.573615,"MMK":2098.574459,"MNT":3603.898415,"MOP":8.083243,"MRU":40.200665,"MUR":47.506193,"MVR":15.441956,"MWK":1742.182803,"MXN":18.293254,"MYR":4.083336,"MZN":63.723629,"NAD":16.543726,"NGN":1331.44261,"NIO":36.792486,"NOK":9.573394,"NPR":153.461379,"NZD":1.788691,"OMR":0.384497,"PAB":1,"PEN":3.434509,"PGK":4.407143,"PHP":62.786942,"PKR":276.919098,"PLN":3.92703,"PYG":5715.389721,"QAR":3.64,"RON":4.772581,"RSD":104.934937,"RUB":84.043643,"RWF":1477.750986,"SAR":3.75,"SBD":7.984757,"SCR":14.458129,"SDG":454.209545,"SEK":10.031647,"SGD":1.280778,"SHP":0.75643,"SLE":24.587682,"SLL":24587.681848,"SOS":571.628492,"SRD":37.649374,"SSP":5751.002658,"STN":21.931976,"SYP":121.714922,"SZL":16.543726,"THB":33.618266,"TJS":9.23153,"TMT":3.499779,"TND":3.006979,"TOP":2.392271,"TRY":49.355625,"TTD":6.785624,"TVD":1.43646,"TWD":31.958914,"TZS":2633.373235,"UAH":44.965677,"UGX":4004.878818,"UYU":40.220831,"UZS":11887.066267,"VES":876.7976,"VND":25897.062624,"VUV":119.457954,"WST":2.749526,"XAF":587.20136,"XCD":2.7,"XCG":1.79,"XDR":0.739486,"XOF":587.20136,"XPF":106.823942,"YER":236.158165,"ZAR":16.544146,"ZMW":20.088454,"ZWG":26.6492,"ZWL":26.6492}};
let RATES=RATES_SNAP, RSRC='snap', RFAIL=false;
let C={a:'1',f:'EUR',t:'USD'};
let CUR_PAIRS={favorites:[],recent:[]};
let SCS={m:'d2r',s1:'r:50',s2:'r:100',n1:'50',n2:'100',v:'3.2',su:'cm',ru:'m',calDraw:'6.4',calReal:'3.2',calDrawU:'cm',calRealU:'m',fitW:'20',fitH:'12',fitU:'m',fitPaper:'A3',fitOrient:'auto',fitMargin:'10',fitTitleBlock:'0'};
let MODE='units';
const LOC=()=>LANG==='en'?'en-US':'it-IT';
function esc(t){return String(t).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));}
const CUR_POP=['EUR','USD','GBP','CHF','JPY','CNY','CAD','AUD'];
const CUR_X={it:{CNH:'Renminbi offshore',FOK:'Corona faroese',KID:'Dollaro di Kiribati',TVD:'Dollaro di Tuvalu',GGP:'Sterlina di Guernsey',IMP:'Sterlina di Man',JEP:'Sterlina di Jersey'},en:{CNH:'Offshore Chinese yuan',FOK:'Faroese króna',KID:'Kiribati dollar',TVD:'Tuvaluan dollar',GGP:'Guernsey pound',IMP:'Manx pound',JEP:'Jersey pound'}};
const CUR_HISTORY={
  EUR:{it:'L’euro nacque nel 1999 come moneta per contabilità e pagamenti elettronici. Le banconote e le monete arrivarono il 1º gennaio 2002: per tre anni i prezzi potevano essere espressi in euro, ma si pagava ancora con il contante nazionale.',en:'The euro began in 1999 for accounting and electronic payments. Its banknotes and coins arrived on 1 January 2002: for three years, prices could be stated in euros while people still paid with national cash.',source:'Banca centrale europea',url:'https://www.ecb.europa.eu/euro/intro/html/index.en.html'},
  USD:{it:'Il simbolo $ fu adottato ufficialmente dagli Stati Uniti nel 1785 e deriva da un simbolo usato per il peso ispano-americano. Nel 1792 il Mint Act definì il sistema monetario decimale statunitense.',en:'The United States officially adopted the $ symbol in 1785; it evolved from a symbol used for the Spanish-American peso. The 1792 Mint Act established the U.S. decimal currency system.',source:'U.S. Currency Education Program',url:'https://www.uscurrency.gov/history'},
  GBP:{it:'Fino al 15 febbraio 1971 una sterlina era divisa in 20 scellini e ogni scellino in 12 penny: 240 penny per sterlina. Con la decimalizzazione si passò a 100 penny per sterlina.',en:'Until 15 February 1971, one pound was divided into 20 shillings, and each shilling into 12 pence: 240 pence to the pound. Decimalisation changed this to 100 pence per pound.',source:'Bank of England',url:'https://www.bankofengland.co.uk/education/education-resources/shillings-to-pounds-converter'},
  CHF:{it:'La Svizzera adottò il franco come valuta nazionale nel 1850. Per molti anni le banconote furono emesse da diverse banche cantonali e private: la Banca nazionale svizzera nacque solo nel 1907.',en:'Switzerland adopted the franc as its national currency in 1850. For many years, notes were issued by different cantonal and private banks; the Swiss National Bank was founded only in 1907.',source:'Banca nazionale svizzera',url:'https://www.snb.ch/en/snb-explained/history'},
  JPY:{it:'Lo yen fu introdotto nel 1871 con una riforma che sostituì il sistema di monete e banconote locali dell’epoca Edo. La nuova unità seguiva il sistema decimale: 1 yen equivaleva a 100 sen.',en:'The yen was introduced in 1871 as part of a reform that replaced the local coin and note systems of the Edo period. The new unit followed a decimal system: 1 yen equalled 100 sen.',source:'Banca del Giappone',url:'https://www.boj.or.jp/en/about/education/oshiete/money/c02.htm'},
  CAD:{it:'Nel 1858 la Provincia del Canada emise le prime monete canadesi a centesimi. Il dollaro divenne la valuta ufficiale del Canada nel 1871: una scelta che contribuì a uniformare sistemi monetari diversi.',en:'In 1858, the Province of Canada issued its first cent-denominated coins. The dollar became Canada’s official currency in 1871, helping unify different monetary systems.',source:'Banca del Canada',url:'https://www.bankofcanada.ca/2005/12/a-history-of-the-canadian-dollar-by-james-powell/'},
  AUD:{it:'L’Australia passò alla valuta decimale nel 1966 e introdusse la prima serie di banconote decimali. Nel 1988 emise una banconota commemorativa da 10 dollari in polimero: fu la prima banconota in polimero al mondo.',en:'Australia switched to decimal currency in 1966 and issued its first decimal banknote series. In 1988 it issued a commemorative $10 polymer note, the world’s first polymer banknote.',source:'Reserve Bank of Australia',url:'https://banknotes.rba.gov.au/australias-banknotes/history/'},
  INR:{it:'La rupia d’argento emessa da Sher Shah Suri nel XVI secolo è considerata un’antenata della rupia moderna. Pesava 178 grani: per secoli le monete d’argento sono state valutate anche in base al loro peso.',en:'The silver rupiya issued by Sher Shah Suri in the 16th century is considered a precursor of the modern rupee. It weighed 178 grains: for centuries, silver coins were valued in part by their weight.',source:'Museo della Reserve Bank of India',url:'https://systemhealth.rbi.org.in/Scripts/mc_mughal.aspx.html'},
  NZD:{it:'La Nuova Zelanda sostituì sterline, scellini e penny con dollari e centesimi il 10 luglio 1967. La campagna pubblica per il cambio fu chiamata “Mr Dollar” e servì a insegnare i nuovi valori.',en:'On 10 July 1967, New Zealand replaced pounds, shillings and pence with dollars and cents. A public education campaign called “Mr Dollar” helped people learn the new values.',source:'Reserve Bank of New Zealand',url:'https://www.rbnz.govt.nz/museum/currency/preparing-for-decimal-currency'},
  BRL:{it:'Il real entrò in circolazione il 1º luglio 1994 dopo anni di inflazione molto alta. Nei quattro mesi precedenti fu usata la URV, un’unità di conto che aiutava a separare il valore dei prezzi dalla moneta che perdeva rapidamente potere d’acquisto.',en:'The real entered circulation on 1 July 1994 after years of very high inflation. In the preceding four months, Brazil used the URV, a unit of account that helped separate prices from a currency rapidly losing purchasing power.',source:'Banco Central do Brasil',url:'https://www.bcb.gov.br/controleinflacao/planoreal'},
  MXN:{it:'Nel 1993 il Messico introdusse il “nuovo peso” togliendo tre zeri: 1 nuovo peso equivaleva a 1.000 pesos precedenti. La misura rese più semplici prezzi e pagamenti dopo un periodo di forte inflazione.',en:'In 1993, Mexico introduced the “new peso” by removing three zeros: 1 new peso equalled 1,000 old pesos. The change made prices and payments simpler after a period of high inflation.',source:'Banco de México',url:'https://www.banxico.org.mx/servicios/valor-billetes-que-ya-no-se-f.html'},
  TRY:{it:'Nel 2005 la Turchia tolse sei zeri dalla lira e la chiamò “nuova lira turca”. Nel 2009 il prefisso “nuova” fu eliminato: una riforma monetaria diventò anche un cambio di nome.',en:'In 2005, Türkiye removed six zeros from its currency and called it the “New Turkish lira”. In 2009, “New” was dropped: a monetary reform also became a name change.',source:'Banca centrale della Repubblica di Türkiye',url:'https://www.tcmb.gov.tr/wps/wcm/connect/EN/TCMB%2BEN/Main%2BMenu/About%2Bthe%2BBank/History/Our%2BHistory/'},
  ZAR:{it:'Il rand sudafricano entrò in circolazione il 14 febbraio 1961, pochi mesi prima che il Sudafrica diventasse una repubblica. Il nome richiama il Witwatersrand, la regione mineraria associata alla scoperta dell’oro.',en:'The South African rand entered circulation on 14 February 1961, a few months before South Africa became a republic. Its name refers to the Witwatersrand, the mining region associated with the discovery of gold.',source:'South African Reserve Bank',url:'https://www.sarb.co.za/en/home/about-us/history'}
};
let CN=null;
function curName(code){
  if(!CN||CN.lang!==LANG){let dn=null;try{dn=new Intl.DisplayNames([LANG],{type:'currency'});}catch(e){}CN={lang:LANG,dn:dn,cache:{}};}
  if(CN.cache[code]) return CN.cache[code];
  let n=(CUR_X[LANG]||{})[code];
  if(!n&&CN.dn){try{n=CN.dn.of(code);}catch(e){}}
  if(!n) n=code;
  n=n.charAt(0).toUpperCase()+n.slice(1);
  CN.cache[code]=n; return n;
}
const CUR_SYM_CACHE={};
function curSymbol(code){
  const key=LANG+':'+code;
  if(CUR_SYM_CACHE[key]) return CUR_SYM_CACHE[key];
  try{
    const val=new Intl.NumberFormat(LOC(),{style:'currency',currency:code,currencyDisplay:'narrowSymbol',maximumFractionDigits:0}).formatToParts(0).find(p=>p.type==='currency')?.value||code;
    CUR_SYM_CACHE[key]=val; return val;
  }catch(e){CUR_SYM_CACHE[key]=code; return code;}
}
const BANKNOTE_CACHE={};
function banknoteSVG(code){
  const key=LANG+':'+code;
  if(BANKNOTE_CACHE[key]) return BANKNOTE_CACHE[key];
  const hue=[...code].reduce((n,ch)=>n+ch.charCodeAt(0),0)%360, symbol=esc(curSymbol(code));
  const label=LANG==='en'?'BANKNOTE':'BANCONOTA', alt=LANG==='en'?'illustration of a banknote':'illustrazione di una banconota';
  const svg=`<svg class='banknote' viewBox='0 0 100 60' role='img' aria-label='${esc(curName(code))}, ${alt}'><rect x='1' y='1' width='98' height='58' rx='11' fill='hsl(${hue} 42% 89%)'/><rect x='7' y='7' width='86' height='46' rx='7' fill='none' stroke='hsl(${hue} 38% 62%)' stroke-width='1.4'/><path d='M12 16h11M77 44h11M15 44l10-10M75 26l10-10' stroke='hsl(${hue} 36% 68%)' stroke-width='2' stroke-linecap='round'/><circle cx='50' cy='30' r='17' fill='rgba(255,255,255,.55)' stroke='hsl(${hue} 38% 60%)' stroke-width='1.4'/><text x='50' y='37' text-anchor='middle' fill='hsl(${hue} 45% 30%)' font-size='20' font-family='-apple-system,system-ui,sans-serif' font-weight='700'>${symbol}</text><text x='12' y='18' fill='hsl(${hue} 45% 32%)' font-size='7' font-family='-apple-system,system-ui,sans-serif' font-weight='700'>${code}</text><text x='88' y='49' text-anchor='end' fill='hsl(${hue} 40% 38%)' font-size='5' font-family='-apple-system,system-ui,sans-serif' letter-spacing='.3'>${label}</text></svg>`;
  BANKNOTE_CACHE[key]=svg;
  return svg;
}
let CACHED_CODES=null;
const codes=()=>{
  if(!CACHED_CODES||CACHED_CODES._ratesRef!==RATES.rates){
    CACHED_CODES=Object.keys(RATES.rates).sort();
    CACHED_CODES._ratesRef=RATES.rates;
  }
  return CACHED_CODES;
};
const cConvert=(x,f,t)=>CalcolatorePure.convertCurrency(x,RATES.rates[f],RATES.rates[t]);
function fmtMoney(n){
  if(!isFinite(n)) return '—';
  const a=Math.abs(n);
  if(a===0) return '0';
  if(a>=1e12) return fmt(n);
  if(a>=1) return nf(LOC(),{minimumFractionDigits:2,maximumFractionDigits:2}).format(n);
  return nf(LOC(),{maximumSignificantDigits:4}).format(n);
}
const fmtRate=n=>isFinite(n)?nf(LOC(),{maximumSignificantDigits:6}).format(n):'—';
function fmtDate(ts){try{return new Date(ts).toLocaleDateString(LOC(),{day:'numeric',month:'short',year:'numeric'});}catch(e){return '';}}
function fmtDateTime(ts){try{return new Date(ts).toLocaleString(LOC(),{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});}catch(e){return '';}}

const I2={
it:{
tabsL:'Sezioni',exSum:'Cosa sono queste unità',thD:'Passa al tema scuro',thL:'Passa al tema chiaro',tabU:'Unità',tabC:'Valute',tabS:'Scale di disegno',
cConv:'Conversione di valute',cAmt:'Importo',cToL:'Convertito in',cFromU:'Valuta di partenza',cToU:'Valuta di arrivo',cSwap:'Inverti le valute',cMain:'Principali',cAll:'Tutte le valute',cRef:'Aggiorna i tassi',cRefing:'Aggiornamento…',cList:'Il tuo importo in tutte le valute',cFlt:'Filtra per codice o nome (es. yen, CHF)',cNone:'Nessuna valuta trovata',cFavTitle:'Coppie preferite',cRecentTitle:'Usate di recente',cFavAdd:'☆ Salva coppia',cFavRemove:'★ Coppia salvata',cFavEmpty:'Salva una coppia con ☆ per ritrovarla qui.',cRecentEmpty:'Le coppie che selezioni appariranno qui.',cHistTitle:'Storia e curiosità',cHistFrom:'Valuta di partenza',cHistTo:'Valuta di arrivo',cHistMore:'Fonte storica',cHistNoFact:c=>`Il codice ${c} identifica questa valuta nei cambi internazionali. Nell’app non è ancora disponibile una curiosità storica verificata per questa valuta.`,
cSnap:d=>`Tassi incorporati nell'app, aggiornati al ${d}. Con internet tocca «Aggiorna i tassi».`,
cSaved:d=>`Tassi aggiornati al ${d} (salvati sul dispositivo).`,
cLive:d=>`Tassi aggiornati al ${d}.`,
cFail:`Impossibile aggiornare: controlla la connessione. Uso gli ultimi tassi disponibili.`,
cOld:n=>`Attenzione: questi tassi hanno ${n} giorni.`,
cDisc:`I tassi sono indicativi e si aggiornano una volta al giorno: banche e carte applicano cambi e commissioni diversi. Non usarli per operazioni finanziarie.`,
cCredit:'Tassi forniti da',
sSegL:'Cosa vuoi fare con le scale',
sWelcome:'Cosa vuoi fare?',sWelcomeCopy:'Scegli un’operazione: ti mostro solo i campi che servono.',sMode:{d2r:'Dal foglio alla realtà',r2d:'Dalla realtà al foglio',s2s:'Cambio la scala',cal:'Trova la scala',fit:'Sta nel foglio?'},sModeDesc:{d2r:'Misura sul foglio, trova la misura vera',r2d:'Trova quanto disegnare sul foglio',s2s:'Ridimensiona o stampa',cal:'Da una misura vera già nota',fit:'Trova la scala che ci sta'},sIntro:{d2r:'Inserisci la misura sul disegno e leggi la dimensione reale.',r2d:'Inserisci la dimensione reale e scopri quanto tracciare sul disegno.',s2s:'Inserisci la misura attuale e scegli la nuova scala.',cal:'Scrivi una misura sul foglio e la sua misura vera già nota. Ottieni la scala del foglio.',fit:'Scrivi le misure vere e scegli il foglio. Ottieni la scala standard più dettagliata che ci sta.'},sCalTitle:'Trova la scala di un disegno o di una scansione',sCalCopy:'Sai già una misura vera sul disegno? Scrivi quanto misura sul foglio e quanto vale davvero. Esempio: 6,4 cm sul foglio = 3,2 m veri, quindi scala 1:50.',sCalDraw:'Misura sul foglio',sCalReal:'Misura vera corrispondente',sCalResult:'Scala trovata',sCalApply:'Usa questa scala nel calcolo',sQuick:'Scale frequenti',sBatch:'Converti più misure',sBatchCopy:'Scrivi una misura per riga. Uso la stessa operazione, la scala e le unità scelte qui sopra.',sBatchLabel:'Misure (una per riga)',sBatchRun:'Calcola la tabella',sBatchCopyBtn:'Copia risultati',sBatchEmpty:'Inserisci almeno una misura.',sFitTitle:'Sta nel foglio? Scala consigliata',sFitCopy:'Scrivi larghezza e altezza vere. Poi scegli il foglio. Ti propongo la scala standard più dettagliata che ci sta, lasciando liberi i margini.',sFitW:'Larghezza reale',sFitH:'Altezza reale',sFitUnit:'Unità delle dimensioni reali',sFitPaper:'Formato foglio',sFitOrient:'Orientamento',sFitAuto:'Automatico (consigliato)',sFitPortrait:'Verticale',sFitLandscape:'Orizzontale',sFitMargin:'Margine su ogni lato (mm)',sFitTitleBlock:'Spazio in basso per titolo e dati (cartiglio, mm)',sFitResult:'Scala consigliata',sFitCustom:'Scala su misura necessaria (almeno)',sFitApply:'Usa questa scala nel calcolo',sFitInvalid:'Scrivi larghezza e altezza vere, entrambe più grandi di zero. I margini devono essere zero o più.',sFitMarginErr:'I margini occupano tutto il foglio. Riduci il margine o lo spazio per il cartiglio, oppure scegli un foglio più grande.',sFitSheet:'Foglio',sFitUsable:'Spazio libero sul foglio',sFitDrawn:'Sul foglio misura',sFitMargins:'Margini veri intorno al disegno',sFitOcc:'Spazio libero occupato',sFitAlso:'Ci sta anche a queste scale',sFitLeft:'sinistra',sFitRight:'destra',sFitTop:'sopra',sFitBottom:'sotto',sFitSuggested:'consigliato',sFitFits:(paper,orient,scale)=>`Sì, ci sta su ${paper} ${orient}. ${scale} è la scala standard più dettagliata che ci sta con questi margini.`,sFitNoFit:(paper,custom)=>`No: su ${paper} non ci sta nemmeno a 1:5.000, la scala standard più piccola. Serve una scala su misura 1:${custom} o con un numero più grande.`,sFitLarger:(paper,scale)=>`Su ${paper} invece sta a ${scale}.`,sFitNoLarger:'Non ci sta a una scala standard nemmeno su A0. Usa la scala su misura qui sopra.',sFitPreview:(paper,w,h,scale)=>`Anteprima del foglio ${paper}, ${w} per ${h} millimetri. L’oggetto è disegnato a ${scale}, al centro dello spazio libero.`,
sScale:'Scala del disegno',sFrom:'Scala di partenza',sNew:'Nuova scala',sCustom:'Scala su misura (1:N)',sRed:'Riduzione (il disegno è più piccolo)',sEnl:'Ingrandimento (il disegno è più grande)',sImp:'Scale in pollici e piedi',sNat:'grandezza naturale',
sInD:'Misura sul disegno (sul foglio)',sInR:'Misura reale (nella realtà)',sInS:'Misura sul disegno nella scala di partenza',
sOutR:'Misura reale (nella realtà)',sOutD:'Misura da tracciare sul disegno',sOutS:'Misura sul disegno nella nuova scala',
sUnitIn:'Unità della misura',sUnitOut:'Unità del risultato',sCustomN:'Numero N in 1:N (esempio: 50)',
sHowTo:'Come si arriva al risultato',sNeed:'Scrivi una misura valida e scegli una scala. Poi vedi i passaggi.',
sBarReal:'Realtà',sBarDraw:'Disegno',sBarA:'Scala di partenza',sBarB:'Nuova scala',
sTable:'Valori utili con questa scala',sT1:'Sul disegno → nella realtà',sT2:'Nella realtà → sul disegno',
sHowT:'Come si leggono le scale di disegno',
sHowH:`<p><b>1:50</b> vuol dire: <b>1 cm sul foglio = 50 cm veri</b>, cioè mezzo metro. I due numeri usano la stessa unità.</p><ul><li><b>Riduzione (1:N, N &gt; 1):</b> il disegno è più piccolo della realtà. Esempio: edifici in 1:50 o 1:100. Più N è grande, più il disegno è piccolo e meno dettagli si leggono.</li><li><b>Grandezza naturale (1:1):</b> foglio e realtà sono uguali. 1 cm sul foglio = 1 cm vero.</li><li><b>Ingrandimento (N:1, N &gt; 1):</b> il disegno è più grande della realtà. Esempio: 2:1 vuol dire 2 cm sul foglio = 1 cm vero. Serve per pezzi molto piccoli.</li></ul><p><b>Scale frequenti:</b> dettagli 1:1–1:20; edifici 1:50–1:100; piani di città 1:500–1:2.000; mappe del territorio 1:25.000 e oltre (numero più grande). Scegli in base a quanto è grande l’oggetto, al foglio e ai dettagli che servono.</p><p><b>Pollici e piedi:</b> «1/4″ = 1′» è la stessa cosa di 1:48.</p><p><b>Stampa:</b> se stampi ingrandendo o riducendo, la scala cambia. Controlla una misura già nota o la barra con le tacche sul disegno. Le misure scritte sul disegno restano valide, salvo errori.</p>`,
sx:c=>{
 const F=fmt,o=[];
 const mean=(L,r)=>`Scala ${L}: 1 cm sul foglio = ${F(r)} cm veri. `+(r>1?`La realtà è ${F(r)} volte più grande del disegno.`:r<1?`Il disegno è ${F(1/r)} volte più grande della realtà.`:`Foglio e realtà sono uguali.`);
 if(c.m==='d2r'){
  o.push(mean(c.L,c.r));
  o.push(`Misura sul disegno: ${F(c.a)} ${c.si}.`);
  o.push(`Moltiplica per ${F(c.r)}: ${F(c.a)} ${c.si} × ${F(c.r)} = ${F(c.b)} ${c.si}.`);
  if(c.si!==c.so) o.push(`Converti in ${c.so}: ${F(c.b)} ${c.si} = ${F(c.res)} ${c.so}.`);
  return {steps:o,result:`Nella realtà misura ${F(c.res)} ${c.so}.`};
 }
 if(c.m==='r2d'){
  o.push(mean(c.L,c.r));
  o.push(`Misura reale: ${F(c.a)} ${c.si}.`);
  o.push(`Dividi per ${F(c.r)}: ${F(c.a)} ${c.si} ÷ ${F(c.r)} = ${F(c.b)} ${c.si}.`);
  if(c.si!==c.so) o.push(`Converti in ${c.so}: ${F(c.b)} ${c.si} = ${F(c.res)} ${c.so}.`);
  return {steps:o,result:`Sul disegno devi tracciare ${F(c.res)} ${c.so}.`};
 }
 o.push(`Passi dalla scala ${c.LA} alla scala ${c.LB}.`);
 o.push(`Misura sul disegno in scala ${c.LA}: ${F(c.a)} ${c.si}.`);
 o.push(`Trova la misura reale: ${F(c.a)} ${c.si} × ${F(c.rA)} = ${F(c.b)} ${c.si}.`);
 o.push(`Passa alla nuova scala, dividendo per il suo numero: ${F(c.b)} ${c.si} ÷ ${F(c.rB)} = ${F(c.c0)} ${c.si}.`);
 if(c.si!==c.so) o.push(`Converti in ${c.so}: ${F(c.c0)} ${c.si} = ${F(c.res)} ${c.so}.`);
 o.push(c.f===1?`Le due scale sono uguali: la misura non cambia.`:`Scorciatoia per stampa e fotocopia: usa ${c.f>1?'un ingrandimento':'una riduzione'} e imposta la dimensione al ${F(c.pct)}% di quella attuale. (${F(c.rA)} ÷ ${F(c.rB)} = ${F(c.f)}.)`);
 return {steps:o,result:`Sul disegno in scala ${c.LB} misura ${F(c.res)} ${c.so}.`};
}
},
en:{
tabsL:'Sections',exSum:'What these units are',thD:'Switch to dark theme',thL:'Switch to light theme',tabU:'Units',tabC:'Currencies',tabS:'Drawing scales',
cConv:'Currency conversion',cAmt:'Amount',cToL:'Converted to',cFromU:'Source currency',cToU:'Target currency',cSwap:'Swap currencies',cMain:'Main',cAll:'All currencies',cRef:'Refresh rates',cRefing:'Updating…',cList:'Your amount in all currencies',cFlt:'Filter by code or name (e.g. yen, CHF)',cNone:'No currency found',cFavTitle:'Favorite pairs',cRecentTitle:'Recently used',cFavAdd:'☆ Save pair',cFavRemove:'★ Pair saved',cFavEmpty:'Save a pair with ☆ to find it here.',cRecentEmpty:'Pairs you select will appear here.',cHistTitle:'History and facts',cHistFrom:'Source currency',cHistTo:'Target currency',cHistMore:'Historical source',cHistNoFact:c=>`The code ${c} identifies this currency in international exchange. The app does not yet have a verified historical fact for this currency.`,
cSnap:d=>`Rates built into the app, as of ${d}. With internet, tap «Refresh rates».`,
cSaved:d=>`Rates as of ${d} (saved on this device).`,
cLive:d=>`Rates as of ${d}.`,
cFail:`Could not update: check your connection. Using the latest available rates.`,
cOld:n=>`Note: these rates are ${n} days old.`,
cDisc:`Rates are indicative and update once a day: banks and cards apply different rates and fees. Don't use them for financial transactions.`,
cCredit:'Rates provided by',
sSegL:'What do you want to do with scales',
sWelcome:'What do you want to do?',sWelcomeCopy:'Choose a task and you’ll only see the fields you need.',sMode:{d2r:'Paper to real life',r2d:'Real life to paper',s2s:'Change the scale',cal:'Find the scale',fit:'Does it fit?'},sModeDesc:{d2r:'Measure on paper, get the real size',r2d:'Get the length to draw on paper',s2s:'Resize or print',cal:'From a known real size',fit:'Find a scale that fits'},sIntro:{d2r:'Enter the measurement on the drawing to find its real size.',r2d:'Enter the real size to find how long to draw it.',s2s:'Enter the current measurement and choose the new scale.',cal:'Enter a measurement on paper and its known real size. You get the scale of the sheet.',fit:'Enter the real sizes and choose the sheet. You get the most detailed standard scale that fits.'},sCalTitle:'Find the scale of a drawing or scan',sCalCopy:'Do you already know one real size on the drawing? Enter how long it is on paper and what it really measures. Example: 6.4 cm on paper = 3.2 m in real life, so the scale is 1:50.',sCalDraw:'Measurement on paper',sCalReal:'Matching real size',sCalResult:'Scale found',sCalApply:'Use this scale in the calculator',sQuick:'Common scales',sBatch:'Convert multiple measurements',sBatchCopy:'Write one measurement per line. I will use the same task, scale and units chosen above.',sBatchLabel:'Measurements (one per line)',sBatchRun:'Build the table',sBatchCopyBtn:'Copy results',sBatchEmpty:'Enter at least one measurement.',sFitTitle:'Does it fit the sheet? Recommended scale',sFitCopy:'Enter the real width and height. Then choose the sheet. I will suggest the most detailed standard scale that fits, leaving your margins free.',sFitW:'Real width',sFitH:'Real height',sFitUnit:'Unit of the real dimensions',sFitPaper:'Sheet format',sFitOrient:'Orientation',sFitAuto:'Automatic (recommended)',sFitPortrait:'Portrait',sFitLandscape:'Landscape',sFitMargin:'Margin on each side (mm)',sFitTitleBlock:'Space at the bottom for title and details (title block, mm)',sFitResult:'Recommended scale',sFitCustom:'Custom scale needed (at least)',sFitApply:'Use this scale in the calculator',sFitInvalid:'Enter a real width and height, both greater than zero. Margins must be zero or more.',sFitMarginErr:'The margins take up the whole sheet. Reduce the margin or the title-block space, or choose a larger sheet.',sFitSheet:'Sheet',sFitUsable:'Free space on the sheet',sFitDrawn:'On the sheet it measures',sFitMargins:'Actual margins around the drawing',sFitOcc:'Free space used',sFitAlso:'It also fits at these scales',sFitLeft:'left',sFitRight:'right',sFitTop:'top',sFitBottom:'bottom',sFitSuggested:'recommended',sFitFits:(paper,orient,scale)=>`Yes, it fits on ${paper} ${orient}. ${scale} is the most detailed standard scale that fits with these margins.`,sFitNoFit:(paper,custom)=>`No: on ${paper} it does not fit even at 1:5,000, the smallest standard scale. You need a custom scale of 1:${custom} or with a larger number.`,sFitLarger:(paper,scale)=>`On ${paper} it fits at ${scale} instead.`,sFitNoLarger:'It does not fit at a standard scale even on A0. Use the custom scale above.',sFitPreview:(paper,w,h,scale)=>`Preview of the ${paper} sheet, ${w} by ${h} millimetres. The object is drawn at ${scale}, in the centre of the free space.`,
sScale:'Drawing scale',sFrom:'Starting scale',sNew:'New scale',sCustom:'Custom scale (1:N)',sRed:'Reduction (drawing is smaller)',sEnl:'Enlargement (drawing is bigger)',sImp:'Scales in inches and feet',sNat:'full size',
sInD:'Measurement on the drawing (on paper)',sInR:'Real measurement (in real life)',sInS:'Measurement on the drawing at the starting scale',
sOutR:'Real measurement (in real life)',sOutD:'Length to draw on the drawing',sOutS:'Measurement on the drawing at the new scale',
sUnitIn:'Unit of the measurement',sUnitOut:'Unit of the result',sCustomN:'Number N in 1:N (for example 50)',
sHowTo:'How to get the result',sNeed:'Enter a valid measurement and choose a scale. Then you will see the steps.',
sBarReal:'Real life',sBarDraw:'Drawing',sBarA:'Starting scale',sBarB:'New scale',
sTable:'Handy values at this scale',sT1:'On the drawing → in real life',sT2:'In real life → on the drawing',
sHowT:'How to read drawing scales',
sHowH:`<p><b>1:50</b> means: <b>1 cm on paper = 50 cm in real life</b>, that is half a metre. The two numbers use the same unit.</p><ul><li><b>Reduction (1:N, N &gt; 1):</b> the drawing is smaller than real life. Example: buildings at 1:50 or 1:100. The larger N is, the smaller the drawing and the less detail you can read.</li><li><b>Full size (1:1):</b> paper and real life are the same. 1 cm on paper = 1 cm in real life.</li><li><b>Enlargement (N:1, N &gt; 1):</b> the drawing is bigger than real life. Example: 2:1 means 2 cm on paper = 1 cm in real life. It is used for very small parts.</li></ul><p><b>Common scales:</b> details 1:1–1:20; buildings 1:50–1:100; city plans 1:500–1:2,000; land maps 1:25,000 and beyond (larger number). Choose by how big the object is, the sheet, and the detail you need.</p><p><b>Inches and feet:</b> «1/4″ = 1′» is the same as 1:48.</p><p><b>Printing:</b> if you print bigger or smaller, the scale changes. Check a size you already know, or the marked bar on the drawing. The sizes written on the drawing stay valid, unless they contain an error.</p>`,
sx:c=>{
 const F=fmt,o=[];
 const mean=(L,r)=>`Scale ${L}: 1 cm on paper = ${F(r)} cm in real life. `+(r>1?`Real life is ${F(r)} times bigger than the drawing.`:r<1?`The drawing is ${F(1/r)} times bigger than real life.`:`Paper and real life are the same.`);
 if(c.m==='d2r'){
  o.push(mean(c.L,c.r));
  o.push(`Measurement on the drawing: ${F(c.a)} ${c.si}.`);
  o.push(`Multiply by ${F(c.r)}: ${F(c.a)} ${c.si} × ${F(c.r)} = ${F(c.b)} ${c.si}.`);
  if(c.si!==c.so) o.push(`Convert to ${c.so}: ${F(c.b)} ${c.si} = ${F(c.res)} ${c.so}.`);
  return {steps:o,result:`In real life it measures ${F(c.res)} ${c.so}.`};
 }
 if(c.m==='r2d'){
  o.push(mean(c.L,c.r));
  o.push(`Real measurement: ${F(c.a)} ${c.si}.`);
  o.push(`Divide by ${F(c.r)}: ${F(c.a)} ${c.si} ÷ ${F(c.r)} = ${F(c.b)} ${c.si}.`);
  if(c.si!==c.so) o.push(`Convert to ${c.so}: ${F(c.b)} ${c.si} = ${F(c.res)} ${c.so}.`);
  return {steps:o,result:`On the drawing you must draw ${F(c.res)} ${c.so}.`};
 }
 o.push(`You are going from scale ${c.LA} to scale ${c.LB}.`);
 o.push(`Measurement on the drawing at scale ${c.LA}: ${F(c.a)} ${c.si}.`);
 o.push(`Find the real measurement: ${F(c.a)} ${c.si} × ${F(c.rA)} = ${F(c.b)} ${c.si}.`);
 o.push(`Move to the new scale by dividing by its number: ${F(c.b)} ${c.si} ÷ ${F(c.rB)} = ${F(c.c0)} ${c.si}.`);
 if(c.si!==c.so) o.push(`Convert to ${c.so}: ${F(c.c0)} ${c.si} = ${F(c.res)} ${c.so}.`);
 o.push(c.f===1?`The two scales are the same: the measurement doesn't change.`:`Shortcut for printing and photocopying: use ${c.f>1?'an enlargement':'a reduction'} and set the size to ${F(c.pct)}% of the current size. (${F(c.rA)} ÷ ${F(c.rB)} = ${F(c.f)}.)`);
 return {steps:o,result:`On the drawing at scale ${c.LB} it measures ${F(c.res)} ${c.so}.`};
}
}
};
const T2=k=>I2[LANG][k];

/* ===== esperimenti famosi (uno per categoria) ===== */

const I4={
it:{exT:'Un esperimento famoso',exDid:'Come si è svolto.',exFound:'Cosa si è scoperto.',exLink:'Il legame con le unità.',exNote:'Illustrazione schematica e non in scala (non è una fotografia).',exMore:'Foto e approfondimenti su Wikipedia'},
en:{exT:'A famous experiment',exDid:'What happened.',exFound:'What was found.',exLink:'The link with the units.',exNote:'Schematic illustration, not to scale (not a photograph).',exMore:'Photos and more on Wikipedia'}
};
const T4=k=>I4[LANG][k];
let _experKey='';
function renderExper(){
  const box=$('#exper');
  if(!EXPER){box.hidden=true;return;}
  const c=CATS[S.ci], ex=EXPER[c.name];
  const key=S.ci+'|'+LANG;
  if(key===_experKey&&box.innerHTML) { box.hidden=!ex; return; }
  _experKey=key;
  if(!ex){box.hidden=true;box.innerHTML='';return;}
  const t=LANG==='en'?ex.en:ex.it;
  const url=`https://${LANG}.wikipedia.org/w/index.php?search=${encodeURIComponent(t[5])}`;
  box.hidden=false;
  box.innerHTML=`<h2>${T4('exT')}</h2><div class='exfig'>${ex.svg}</div><h3>${esc(t[0])}</h3><p class='exwho'>${esc(t[1])}</p><p><b>${T4('exDid')}</b> ${esc(t[2])}</p><p><b>${T4('exFound')}</b> ${esc(t[3])}</p><p><b>${T4('exLink')}</b> ${esc(t[4])}</p><p class='note'>${T4('exNote')} <a href='${url}' target='_blank' rel='noopener'>${T4('exMore')}</a></p>`;
}

/* ===== CALC-START: calcolatore con formule ===== */
const G0=9.80665;
const LN=(it,en)=>({it:it,en:en});
const CX=(id,it,en,sym,f)=>({id:id,name:{it:it,en:en},sym:sym,f:f});
const CU={
'@c':[CX('jkgk','joule al chilogrammo per kelvin','joule per kilogram kelvin','J/(kg·K)',1),CX('kjkgk','kilojoule al chilogrammo per kelvin','kilojoule per kilogram kelvin','kJ/(kg·K)',1000),CX('calgc','caloria al grammo per °C','calorie per gram °C','cal/(g·°C)',4184),CX('btulbf','BTU alla libbra per °F','BTU per pound °F','BTU/(lb·°F)',4186.8)],
'@dT':[CX('k','kelvin','kelvin','K',1),CX('c','grado Celsius','degree Celsius','°C',1),CX('f','grado Fahrenheit','degree Fahrenheit','°F',5/9)],
'@kk':[CX('npm','newton al metro','newton per meter','N/m',1),CX('npcm','newton al centimetro','newton per centimeter','N/cm',100),CX('npmm','newton al millimetro','newton per millimeter','N/mm',1000),CX('knpm','kilonewton al metro','kilonewton per meter','kN/m',1000),CX('lbfin','libbra-forza al pollice','pound-force per inch','lbf/in',175.126835)],
'@bw':[CX('bps','bit al secondo','bit per second','bit/s',0.125),CX('kbps','kilobit al secondo','kilobit per second','kbit/s',125),CX('mbit','megabit al secondo','megabit per second','Mbit/s',125000),CX('gbit','gigabit al secondo','gigabit per second','Gbit/s',125000000),CX('bs','byte al secondo','byte per second','B/s',1),CX('kbs','kilobyte al secondo','kilobyte per second','kB/s',1000),CX('mbs','megabyte al secondo','megabyte per second','MB/s',1e6),CX('gbs','gigabyte al secondo','gigabyte per second','GB/s',1e9)],
'@Q':[CX('c','coulomb','coulomb','C',1),CX('mc','millicoulomb','millicoulomb','mC',1e-3),CX('uc','microcoulomb','microcoulomb','µC',1e-6),CX('nc','nanocoulomb','nanocoulomb','nC',1e-9),CX('ah','amperora','ampere-hour','Ah',3600),CX('mah','milliamperora','milliampere-hour','mAh',3.6)],
'@rho':[CX('ohmm','ohm metro','ohm meter','Ω·m',1),CX('ohmmm2m','ohm millimetro quadrato al metro','ohm square millimeter per meter','Ω·mm²/m',1e-6),CX('ohmcm','ohm centimetro','ohm centimeter','Ω·cm',0.01)],
'@cd':[CX('cd','candela','candela','cd',1),CX('mcd','millicandela','millicandela','mcd',1e-3)],
'@lm':[CX('lm','lumen','lumen','lm',1),CX('klm','kilolumen','kilolumen','klm',1000)]
};
const FV=(id,sym,it,en,src,u,val,x)=>Object.assign({id:id,sym:sym,it:it,en:en,src:src,u:u,val:val},x||{});
const FM=(id,eq,nm,unk,vars,mono,x)=>Object.assign({id:id,eq:eq,nm:nm,unk:unk,vars:vars,mono:mono},x||{});
const PI=Math.PI;
/* ===== FIG-START: figure e spiegazioni dei calcoli ===== */
const PL=(id,x,y,a)=>`<g class='lb' data-v='${id}' data-x='${x}' data-y='${y}' data-a='${a||'m'}'><rect class='lbr' rx='9' width='10' height='20'/><text class='dl'></text></g>`;
const GH=(id,s)=>`<g data-h='${id}'>${s}</g>`;
const FG=s=>`<svg viewBox='0 0 320 150' aria-hidden='true' focusable='false'>${s}</svg>`;
const VEC=(x1,y1,x2,y2)=>{const a=Math.atan2(y2-y1,x2-x1),hl=9,hw=4.6,bx=x2-hl*Math.cos(a),by=y2-hl*Math.sin(a),px=-Math.sin(a)*hw,py=Math.cos(a)*hw,f=n=>n.toFixed(1);return `<path class='vec' d='M${x1} ${y1}L${f(bx)} ${f(by)}'/><path class='head' d='M${x2} ${y2}L${f(bx+px)} ${f(by+py)}L${f(bx-px)} ${f(by-py)}Z'/>`;};
const DIM=(x1,y1,x2,y2)=>{const a=Math.atan2(y2-y1,x2-x1),nx=-Math.sin(a)*5,ny=Math.cos(a)*5,f=n=>n.toFixed(1);return `<path class='dim' d='M${x1} ${y1}L${x2} ${y2}M${f(x1-nx)} ${f(y1-ny)}L${f(x1+nx)} ${f(y1+ny)}M${f(x2-nx)} ${f(y2-ny)}L${f(x2+nx)} ${f(y2+ny)}'/>`;};
const PTH=(d,c)=>`<path class='${c||'obj'}' d='${d}'/>`;
const RCT=(x,y,w,h,r,c)=>`<rect class='${c||'obj'}' x='${x}' y='${y}' width='${w}' height='${h}' rx='${r==null?5:r}'/>`;
const CIR=(x,y,r,c)=>`<circle class='${c||'obj'}' cx='${x}' cy='${y}' r='${r}'/>`;
const GRD=y=>`<path class='ground' d='M14 ${y}H306'/>`;
const wheelF=(x,y)=>`<circle class='tire' cx='${x}' cy='${y}' r='6.5'/><circle class='hub' cx='${x}' cy='${y}' r='2.4'/>`;
const carF=(x,y)=>`<g transform='translate(${x} ${y})'>${PTH('M2 26V19Q2 14 7 13L15 11L23 2Q25 0 28 0H42Q45 0 47 2L54 11L59 13Q64 14 64 19V26Z')}${PTH('M26 4H34V11H20ZM38 4H43L49 11H38Z','win')}${wheelF(17,26)}${wheelF(49,26)}</g>`;
const clkF=(x,y,r)=>`${CIR(x,y,r)}<path class='thin' d='M${x} ${y-r+3}v3M${x} ${y+r-3}v-3M${x-r+3} ${y}h3M${x+r-3} ${y}h-3'/><path class='hand' d='M${x} ${y}V${y-Math.round(r*0.6)}M${x} ${y}L${x+Math.round(r*0.45)} ${y+Math.round(r*0.25)}'/>`;
const bulbF=(x,y)=>`${CIR(x,y-4,15)}${RCT(x-6,y+9,12,8,2)}<path class='thin' d='M${x-6} ${y}l3 -7l3 9l3 -9l3 7'/>`;
const batF=(x,y)=>`${RCT(x,y,60,34,6)}${RCT(x+60,y+10,6,14,2)}<text class='cap' x='${x+17}' y='${y+22}'>+</text><text class='cap' x='${x+43}' y='${y+22}'>−</text>`;
const meterF=(x,y)=>`${RCT(x,y,62,42,7)}<text class='cap' x='${x+31}' y='${y+26}'>kWh</text>`;
const fileF=(x,y)=>`<path class='obj' d='M${x} ${y}H${x+26}L${x+40} ${y+14}V${y+56}H${x}Z'/><path class='thin' d='M${x+26} ${y}V${y+14}H${x+40}M${x+8} ${y+28}H${x+32}M${x+8} ${y+38}H${x+32}M${x+8} ${y+48}H${x+22}'/>`;
const boltF=(x,y)=>`<path class='bolt' d='M${x+6} ${y}L${x-6} ${y+14}H${x+1}L${x-3} ${y+26}L${x+9} ${y+10}H${x+2}Z'/>`;
const OPS=(c,x,y)=>`<text class='op' x='${x}' y='${y}'>${c}</text>`;
const circF=(lamp,vid,lid,iid)=>{const t=lamp?62:56,b=lamp?90:96;return PTH(`M62 66V34H258V${t}M258 ${b}V120H62V76`,'line')+GH(vid,`<path class='vec' d='M48 66H76'/><path class='vec' style='stroke-width:6' d='M54 76H70'/>`)+GH(lid,lamp?`${CIR(258,76,14)}<path class='thin' d='M248 66L268 86M268 66L248 86'/>`:RCT(248,56,20,40,3))+`<text class='cap' x='36' y='70'>+</text>`+GH(iid,VEC(126,20,186,20))};
const waveF=(pid,fid,vid)=>FG(`${PTH(wavy(84,30,44,16,10),'wave')}${GH(pid,DIM(91,46,151,46)+PTH('M91 46V62M151 46V62','guide'))}${PL(pid,121,28)}${GH(fid,DIM(16,118,304,118))}<text class='cap' x='160' y='112'>1 s</text>${PL(fid,160,136)}`+(vid?GH(vid,VEC(196,32,298,32))+PL(vid,247,14):''));
const blkF=()=>FG(`${GRD(112)}${GH('V',RCT(96,52,100,60,6,'soft'))}${GH('rho',PTH('M112 68H180M112 96H180','dots'))}${PL('V',146,38)}${PL('rho',146,82)}${RCT(222,84,78,36,7)}${GH('m',PTH('M230 114H292','bar'))}${PL('m',261,100)}`);
const capF=(qid,mode)=>FG(`${GH('C',PTH('M116 46H204M116 104H204','plate'))}${PTH('M116 46H72V66M72 78V104H116','line')}${GH('V',`<path class='vec' d='M60 66H84'/><path class='vec' style='stroke-width:6' d='M66 78H78'/>`)}<text class='cap' x='136' y='40'>+</text><text class='cap' x='160' y='40'>+</text><text class='cap' x='184' y='40'>+</text><text class='cap' x='136' y='124'>−</text><text class='cap' x='160' y='124'>−</text><text class='cap' x='184' y='124'>−</text>${PL('C',160,75)}${PL('V',72,134)}${mode==='E'?GH('E',boltF(238,58)):GH('Q',PTH('M224 64V88','bar'))}${PL(qid,274,76)}`);
/* ===== FIG-END ===== */

const cfUnits=v=>v.src.charAt(0)==='@'?CU[v.src]:CATS.find(c=>c.name===v.src).units;
const cfUnit=(v,id)=>cfUnits(v).find(u=>u.id===id)||cfUnits(v)[0];
const cuName=u=>(typeof u.name==='object')?u.name[LANG]:uname(u);
const cuSym=u=>(typeof u.name==='object')?u.sym:usym(u);
const cfFu=v=>v.fu||BASE[v.src][2];
const cfToF=(v,u,n)=>((u.f!==undefined)?n*u.f:u.to(n))*(v.m||1);
const cfFromF=(v,u,fv)=>{const b=fv/(v.m||1);return(u.f!==undefined)?b/u.f:u.from(b);};
function cfSolve(F,t,x){
  if(F.man) return F.man.solve[t](x);
  const M=F.mono,e=M.e;
  if(t===M.z){let r=M.k;for(const k in e)r*=Math.pow(x[k],e[k]);return r;}
  let d=M.k;for(const k in e){if(k!==t)d*=Math.pow(x[k],e[k]);}
  return Math.pow(x[M.z]/d,1/e[t]);
}
const cfRatio=(num,den)=>{const n=num.length?num.join(' × '):'1';if(!den.length)return n;return `${n} ÷ ${den.length>1?'('+den.join(' × ')+')':den[0]}`;};
function cfExpr(F,t,L){
  if(F.man) return F.man.expr[t](L);
  const M=F.mono,e=M.e;
  const fac=(key,a)=>{const s=L(key);return a===1?s:a===2?s+'²':a===3?s+'³':a===0.5?'√'+s:`${s}^${a}`;};
  let num=[],den=[];
  if(t===M.z){
    if(M.k!==1) num.push(L('#k'));
    for(const k in e){(e[k]>0?num:den).push(fac(k,Math.abs(e[k])));}
    return cfRatio(num,den);
  }
  num.push(L(M.z));
  if(M.k!==1) den.push(L('#k'));
  for(const k in e){if(k===t)continue;(e[k]>0?den:num).push(fac(k,Math.abs(e[k])));}
  const ej=e[t];
  if(ej<0){const tmp=num;num=den;den=tmp;}
  const r=cfRatio(num,den),a=Math.abs(ej);
  return a===1?r:a===2?`√(${r})`:a===0.5?`(${r})²`:`(${r})^(1/${a})`;
}
const I5={
it:{calcT:'Calcola con le formule',calcSub:'Scegli cosa vuoi trovare e inserisci gli altri valori: le formule inverse fanno il resto.',calcWhat:'Cosa vuoi calcolare?',calcNeed:'Inserisci tutti i valori per vedere il risultato e i passaggi.',calcBad:'Con questi valori il calcolo non è possibile (per esempio divisione per zero o radice di un numero negativo).',calcSteps:'Passaggi del calcolo',
 calcWho:v=>`Stai calcolando: ${v.it} (${v.sym}). Nel disegno è evidenziata in azzurro; le altre grandezze sono i dati che inserisci qui sotto.`,
 sx:c=>{const N=fmtHTML,o=[];
  o.push({t:'Formula',b:`${c.eq}${c.nm?' — '+c.nm:''}`});
  o.push({t:c.direct?'Incognita già isolata':`Formula inversa per trovare ${c.tsym}`,b:`${c.tsym} = ${c.eqSym}`});
  o.push({t:'Dati nelle unità del calcolo',b:c.rows.map(r=>`${r.sym} = ${N(r.n)} ${r.us}`+(r.us!==r.fu?` = ${N(r.f)} ${r.fu}`:'')).join('<br>')+(c.g?`<br>g = ${N(G0)} m/s² (gravità standard)`:'')});
  o.push({t:'Sostituisci i numeri e calcola',b:`${c.tsym} = ${c.eqNum} = ${N(c.fres)} ${c.tfu}`});
  if(c.uos!==c.tfu) o.push({t:'Converti nell\'unità scelta',b:`${N(c.fres)} ${c.tfu} = ${N(c.res)} ${c.uos}`});
  return {steps:o,result:`${c.tsym} = ${N(c.res)} ${c.uos}`};}},
en:{calcT:'Calculate with formulas',calcSub:'Choose what you want to find and enter the other values: the inverse formulas do the rest.',calcWhat:'What do you want to calculate?',calcNeed:'Enter all the values to see the result and the steps.',calcBad:'These values make the calculation impossible (for example division by zero or the root of a negative number).',calcSteps:'Calculation steps',
 calcWho:v=>`You are calculating: ${v.en} (${v.sym}). In the picture it is highlighted in blue; the other quantities are the data you enter below.`,
 sx:c=>{const N=fmtHTML,o=[];
  o.push({t:'Formula',b:`${c.eq}${c.nm?' — '+c.nm:''}`});
  o.push({t:c.direct?'Unknown already isolated':`Inverse formula to find ${c.tsym}`,b:`${c.tsym} = ${c.eqSym}`});
  o.push({t:'Data in the calculation units',b:c.rows.map(r=>`${r.sym} = ${N(r.n)} ${r.us}`+(r.us!==r.fu?` = ${N(r.f)} ${r.fu}`:'')).join('<br>')+(c.g?`<br>g = ${N(G0)} m/s² (standard gravity)`:'')});
  o.push({t:'Substitute the numbers and calculate',b:`${c.tsym} = ${c.eqNum} = ${N(c.fres)} ${c.tfu}`});
  if(c.uos!==c.tfu) o.push({t:'Convert to the chosen unit',b:`${N(c.fres)} ${c.tfu} = ${N(c.res)} ${c.uos}`});
  return {steps:o,result:`${c.tsym} = ${N(c.res)} ${c.uos}`};}}
};
const T5=k=>I5[LANG][k];
let CALC={fi:{},d:{}};
function calcLoad(){try{const r=JSON.parse(localStorage.getItem('convertitore-calc')||'null');if(r&&r.fi&&typeof r.fi==='object'&&r.d&&typeof r.d==='object'){CALC={fi:{},d:{}};Object.keys(r.fi).forEach(k=>{if(Number.isInteger(r.fi[k])&&r.fi[k]>=0)CALC.fi[k]=r.fi[k];});Object.keys(r.d).forEach(k=>{const st=r.d[k];if(st&&typeof st.u==='string'&&st.x&&typeof st.x==='object'){const x={};Object.keys(st.x).forEach(v=>{const e=st.x[v];if(e&&typeof e.v==='string'&&typeof e.u==='string')x[v]={v:e.v,u:e.u};});CALC.d[k]={u:st.u,x:x};}});}}catch(e){}}
function calcSave(){try{localStorage.setItem('convertitore-calc',JSON.stringify(CALC));}catch(e){}}
function calcCur(){const c=CATS[S.ci].name,list=CALC_F[c];const i=Math.max(0,Math.min(CALC.fi[c]||0,list.length-1));return list[i];}
function calcGather(F,st){
  const xf={},rows=[];let ok=true;
  F.vars.forEach(v=>{
    if(v.id===st.u) return;
    const s=st.x[v.id],u=cfUnit(v,s.u),n=parse(s.v);
    if(isNaN(n)||String(s.v).trim()===''){ok=false;return;}
    const f=cfToF(v,u,n);xf[v.id]=f;rows.push({v:v,u:u,n:n,f:f});
  });
  return {xf:xf,rows:rows,ok:ok};
}
function calcState(F){
  let st=CALC.d[F.id];
  if(!st||!st.x||st.u===undefined){
    st=CALC.d[F.id]={u:F.unk,x:{}};
    F.vars.forEach(v=>{st.x[v.id]={v:v.val===null?'':String(v.val),u:v.u};});
    const g=calcGather(F,st);
    if(g.ok){const tv=F.vars.find(v=>v.id===st.u),fr=cfSolve(F,st.u,g.xf);if(isFinite(fr)){const r=cfFromF(tv,cfUnit(tv,st.x[tv.id].u),fr);if(isFinite(r))st.x[tv.id].v=String(Number(r.toPrecision(7)));}}
  }
  return st;
}
function calcLabels(F,st,res,uo){
  const fig=document.querySelector('#fxfig');
  if(!fig) return;
  const sh=n=>fmt(Number(n.toPrecision(6)));
  const place=(g,txt,unk)=>{
    const t=g.querySelector('text'),r=g.querySelector('rect');
    t.textContent=txt;
    let w=0;try{w=t.getComputedTextLength();}catch(e){}
    if(!w) w=txt.length*6.6;
    const pw=Math.ceil(w)+16,cx=Number(g.dataset.x),cy=Number(g.dataset.y),a=g.dataset.a||'m';
    let x0=a==='s'?cx:a==='e'?cx-pw:cx-pw/2;
    x0=Math.max(3,Math.min(317-pw,x0));
    r.setAttribute('x',x0);r.setAttribute('y',cy-10);r.setAttribute('width',pw);r.setAttribute('height',20);
    t.setAttribute('x',x0+pw/2);t.setAttribute('y',cy+4);t.setAttribute('text-anchor','middle');
    g.classList.toggle('unk',unk);
  };
  F.vars.forEach(v=>{
    const isU=v.id===st.u,s=st.x[v.id],un=cuSym(cfUnit(v,s.u));
    let txt;
    if(isU) txt=(res!==null&&isFinite(res))?`${v.sym} = ${sh(res)} ${un}`:`${v.sym} = ?`;
    else {const n=parse(s.v);txt=(!isNaN(n)&&String(s.v).trim()!=='')?`${v.sym} = ${sh(n)} ${un}`:`${v.sym} = ?`;}
    fig.querySelectorAll(`g.lb[data-v='${v.id}']`).forEach(g=>place(g,txt,isU));
    fig.querySelectorAll(`[data-h='${v.id}']`).forEach(g=>g.classList.toggle('on',isU));
  });
}
let _calcKey='';
function calcBuild(){
  const cat=CATS[S.ci].name,box=document.querySelector('#fx');
  if(!CALC_F){box.hidden=true;return;}
  const list=CALC_F[cat];
  if(list&&box.innerHTML){
    const F0=calcCur(),st0=calcState(F0);
    const key=[cat,LANG,F0.id,st0.u].join('|');
    if(key===_calcKey){ box.hidden=false; calcCompute(); return; }
    _calcKey=key;
  } else _calcKey='';
  if(!list){box.hidden=true;box.innerHTML='';return;}
  box.hidden=false;
  const F=calcCur(),st=calcState(F),tv=F.vars.find(v=>v.id===st.u);
  const opts=(v,sel)=>cfUnits(v).map(u=>`<option value='${u.id}'${u.id===sel?' selected':''}>${esc(cuName(u))} (${esc(cuSym(u))})</option>`).join('');
  let h=`<h2>${T5('calcT')}</h2><p class='note' style='margin:0 0 .4rem'>${T5('calcSub')}</p>`;
  if(list.length>1) h+=`<div class='cchips' role='group'>${list.map((f,i)=>`<button type='button' data-f='${i}' aria-pressed='${f===F}'>${esc(f.eq)}</button>`).join('')}</div>`;
  h+=`<p class='eqbig'>${esc(F.eq)}</p><p class='note' style='margin:0 0 .5rem'>${esc(F.nm[LANG])}${F.nt?' — '+esc(F.nt[LANG]):''}</p><p class='fxw'>${esc(FW[F.id][LANG])}</p><div class='fxfig' id='fxfig'>${FIG[F.id]}</div>`;
  h+=`<p class='clbl'>${T5('calcWhat')}</p><div class='cchips' role='group'>${F.vars.map(v=>`<button type='button' data-u='${v.id}' aria-pressed='${v.id===st.u}'>${esc(v.sym)} — ${esc(v[LANG])}</button>`).join('')}</div>`;
  h+=`<p class='fxwhat'>${esc(T5('calcWho')(tv))}</p><div class='cvars'>${F.vars.filter(v=>v.id!==st.u).map(v=>{const s=st.x[v.id];return `<div class='cvar'><label for='fxi-${v.id}'>${esc(v.sym)} — ${esc(v[LANG])}</label><div class='cline'><input id='fxi-${v.id}' class='cin' data-v='${v.id}' type='text' inputmode='decimal' autocomplete='off' spellcheck='false' value='${esc(s.v)}'><select class='csel' data-v='${v.id}' aria-label='${esc(v[LANG])}'>${opts(v,s.u)}</select></div></div>`;}).join('')}</div>`;
  h+=`<div class='cvar cout'><span class='clbl2'>${esc(tv.sym)} — ${esc(tv[LANG])}</span><output id='fxres' class='big-out' aria-live='polite'></output><select class='csel' data-v='${tv.id}' aria-label='${esc(tv[LANG])}'>${opts(tv,st.x[tv.id].u)}</select></div><div id='fxsteps'></div>`;
  box.innerHTML=h;
  calcCompute();
}
function calcCompute(){
  const F=calcCur(),st=calcState(F),tv=F.vars.find(v=>v.id===st.u);
  const out=document.querySelector('#fxres'),stp=document.querySelector('#fxsteps');
  if(!out||!stp) return;
  const g=calcGather(F,st);
  const msg=m=>{out.textContent='—';stp.innerHTML=`<p class='note'>${m}</p>`;calcLabels(F,st,null,null);calcSave();};
  if(!g.ok) return msg(T5('calcNeed'));
  const fres=cfSolve(F,st.u,g.xf);
  if(!isFinite(fres)) return msg(T5('calcBad'));
  const uo=cfUnit(tv,st.x[tv.id].u),res=cfFromF(tv,uo,fres);
  if(!isFinite(res)) return msg(T5('calcBad'));
  out.innerHTML=fmtHTML(res);
  out.classList.toggle('long',out.textContent.length>13);
  st.x[tv.id].v=String(Number(res.toPrecision(7)));
  calcLabels(F,st,res,uo);
  const symOf=k=>F.vars.find(v=>v.id===k).sym;
  const eqSym=cfExpr(F,st.u,k=>k==='#k'?F.mono.kt:symOf(k));
  const eqNum=cfExpr(F,st.u,k=>k==='#k'?fmtHTML(F.mono.k):fmtHTML(g.xf[k]));
  const ctx={eq:F.eq,nm:F.nm[LANG],direct:!F.man&&st.u===F.mono.z,tsym:tv.sym,eqSym:eqSym,eqNum:eqNum,rows:g.rows.map(r=>({sym:r.v.sym,n:r.n,us:cuSym(r.u),f:r.f,fu:cfFu(r.v)})),g:!!F.g,tfu:cfFu(tv),fres:fres,res:res,uos:cuSym(uo)};
  const e=T5('sx')(ctx);
  stp.innerHTML=`<h3 class='stt'>${T5('calcSteps')}</h3><ol>${e.steps.map(x=>`<li><b>${x.t}</b><br>${x.b}</li>`).join('')}</ol><p class='final'>${e.result}</p><p class='note' style='margin:.6rem 0 0'>${T3('uRound')}</p>`;
  calcSave();
}
(function(){
  const box=document.querySelector('#fx');
  box.addEventListener('input',e=>{const el=e.target.closest('.cin');if(!el)return;const F=calcCur(),st=calcState(F);st.x[el.dataset.v].v=el.value;calcCompute();});
  box.addEventListener('change',e=>{const el=e.target.closest('.csel');if(!el)return;const F=calcCur(),st=calcState(F);st.x[el.dataset.v].u=el.value;calcCompute();});
  box.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    const cat=CATS[S.ci].name;
    if(b.dataset.f!==undefined){CALC.fi[cat]=Number(b.dataset.f);calcBuild();}
    else if(b.dataset.u){const F=calcCur(),st=calcState(F);st.u=b.dataset.u;calcBuild();}
  });
})();
/* ===== CALC-END ===== */

/* ===== passaggi matematici (unità e valute) ===== */
const BASE={'Lunghezza':['metro','meter','m'],'Area':['metro quadrato','square meter','m²'],'Volume':['metro cubo','cubic meter','m³'],'Massa':['chilogrammo','kilogram','kg'],'Tempo':['secondo','second','s'],'Velocità':['metro al secondo','meter per second','m/s'],'Accelerazione':['metro al secondo quadrato','meter per second squared','m/s²'],'Forza':['newton','newton','N'],'Pressione':['pascal','pascal','Pa'],'Energia':['joule','joule','J'],'Potenza':['watt','watt','W'],'Coppia':['newton metro','newton meter','N·m'],'Angolo':['grado','degree','°'],'Dati':['byte','byte','B'],'Frequenza':['hertz','hertz','Hz'],'Consumo carburante':['chilometro al litro','kilometer per liter','km/L'],'Densità':['chilogrammo al metro cubo','kilogram per cubic meter','kg/m³'],'Portata':['metro cubo al secondo','cubic meter per second','m³/s'],'Corrente':['ampere','ampere','A'],'Tensione':['volt','volt','V'],'Resistenza':['ohm','ohm','Ω'],'Capacità':['farad','farad','F'],'Illuminamento':['lux','lux','lx']};
const TEMP_TO={f:(x,N)=>`(${N(x)} − 32) × 5/9`,k:(x,N)=>`${N(x)} − ${N(273.15)}`,r:(x,N)=>`(${N(x)} − ${N(491.67)}) × 5/9`,re:(x,N)=>`${N(x)} × 5/4`};
const TEMP_FROM={f:(v,N)=>`${N(v)} × 9/5 + 32`,k:(v,N)=>`${N(v)} + ${N(273.15)}`,r:(v,N)=>`(${N(v)} + ${N(273.15)}) × 9/5`,re:(v,N)=>`${N(v)} × 4/5`};
const I3={
it:{
uTitle:'Passaggi: come si calcola',uNeed:'Inserisci un numero per vedere i passaggi.',
uRound:'Per leggerli meglio, i numeri mostrati sono arrotondati; il calcolo interno usa più cifre.',
ux:c=>{
 const N=fmtHTML,o=[];
 if(c.same) return {steps:[`Hai scelto la stessa unità (${c.sa}) in partenza e in arrivo: il valore non cambia.`],result:`${N(c.x)} ${c.sa} = ${N(c.res)} ${c.sb}`};
 if(c.kind==='lin'){
  const a=c.a,b=c.b,k=a.f/b.f;
  o.push(`Ogni unità si confronta con un'unità di riferimento. Per questa categoria è il ${c.bn} (${c.bs}): 1 ${c.sa} = ${N(a.f)} ${c.bs} e 1 ${c.sb} = ${N(b.f)} ${c.bs}.`);
  o.push(a.f===1?`${N(c.x)} ${c.sa} è già nell'unità di riferimento: qui non serve calcolare.`:`Porta la misura all'unità di riferimento, moltiplicando: ${N(c.x)} ${c.sa} × ${N(a.f)} = ${N(c.v)} ${c.bs}.`);
  o.push(b.f===1?`Anche l'unità di arrivo è quella di riferimento: ${N(c.v)} ${c.bs} = ${N(c.res)} ${c.sb}.`:`Passa all'unità di arrivo, dividendo: ${N(c.v)} ${c.bs} ÷ ${N(b.f)} = ${N(c.res)} ${c.sb}.`);
  o.push(`Scorciatoia con un solo fattore: ${N(a.f)} ÷ ${N(b.f)} = ${N(k)}, cioè 1 ${c.sa} = ${N(k)} ${c.sb}. Quindi ${N(c.x)} × ${N(k)} = ${N(c.res)} ${c.sb}.`);
  if(Math.abs(k-1)<1e-12) o.push(`I due valori di riferimento sono uguali: le unità sono equivalenti e il numero non cambia.`);
  return {steps:o,result:`${N(c.x)} ${c.sa} = ${N(c.res)} ${c.sb}`};
 }
 if(c.kind==='temp'){
  o.push(`Le temperature non si convertono con un semplice fattore: oltre alla scala cambia anche lo zero. Si passa sempre dai gradi Celsius (°C).`);
  o.push(c.a.id==='c'?`La temperatura di partenza è già in °C.`:`Da ${c.sa} a °C: ${TEMP_TO[c.a.id](c.x,N)} = ${N(c.cv)} °C.`);
  o.push(c.b.id==='c'?`L'arrivo è in °C: non servono altri passaggi.`:`Da °C a ${c.sb}: ${TEMP_FROM[c.b.id](c.cv,N)} = ${N(c.res)} ${c.sb}.`);
  return {steps:o,result:`${N(c.x)} ${c.sa} = ${N(c.res)} ${c.sb}`};
 }
 o.push(`Il consumo in litri per 100 km è l'inverso dei km/L: più basso è il valore, meno carburante si usa. Per questo qui si usa una divisione. Si passa dai chilometri al litro (km/L).`);
 o.push(c.a.id==='l100'?`Da L/100km a km/L: 100 ÷ ${N(c.x)} = ${N(c.kv)} km/L.`:c.a.f===1?`Il consumo di partenza è già in km/L.`:`Da ${c.sa} a km/L: ${N(c.x)} × ${N(c.a.f)} = ${N(c.kv)} km/L.`);
 o.push(c.b.id==='l100'?`Da km/L a L/100km: 100 ÷ ${N(c.kv)} = ${N(c.res)} L/100km.`:c.b.f===1?`L'arrivo è in km/L: non servono altri passaggi.`:`Da km/L a ${c.sb}: ${N(c.kv)} ÷ ${N(c.b.f)} = ${N(c.res)} ${c.sb}.`);
 if(!isFinite(c.res)) o.push(`Con valore 0 la divisione non è possibile, quindi il risultato non esiste.`);
 return {steps:o,result:`${N(c.x)} ${c.sa} = ${N(c.res)} ${c.sb}`};
},
cx:c=>{
 const M=fmtMoney,R=fmtRate,o=[];
 if(c.f===c.t) return {steps:[`Hai scelto la stessa valuta due volte: l'importo non cambia.`],result:`${M(c.x)} ${c.f} = ${M(c.res)} ${c.t}`};
 const ref=[]; if(c.f!=='USD') ref.push(`1 USD = ${R(c.rf)} ${c.f}`); if(c.t!=='USD') ref.push(`1 USD = ${R(c.rt)} ${c.t}`);
 o.push(`I tassi sono espressi rispetto al dollaro USA (USD): ${ref.join(' e ')}.`);
 o.push(c.f==='USD'?`L'importo di partenza è già in dollari.`:`Converti l'importo in dollari, dividendo per il tasso di partenza: ${M(c.x)} ${c.f} ÷ ${R(c.rf)} = ${R(c.usd)} USD.`);
 o.push(c.t==='USD'?`L'arrivo è in dollari: non servono altri passaggi.`:`Converti i dollari nella valuta di arrivo, moltiplicando per il suo tasso: ${R(c.usd)} USD × ${R(c.rt)} = ${M(c.res)} ${c.t}.`);
 if(c.f!=='USD'&&c.t!=='USD') o.push(`Scorciatoia con un solo cambio: ${R(c.rt)} ÷ ${R(c.rf)} = ${R(c.rate)}, cioè 1 ${c.f} = ${R(c.rate)} ${c.t}. Quindi ${M(c.x)} × ${R(c.rate)} = ${M(c.res)} ${c.t}.`);
 return {steps:o,result:`${M(c.x)} ${c.f} = ${M(c.res)} ${c.t}`};
}
},
en:{
uTitle:'Steps: how it is calculated',uNeed:'Enter a number to see the steps.',
uRound:'To make them easier to read, the numbers shown are rounded; the internal calculation uses more digits.',
ux:c=>{
 const N=fmtHTML,o=[];
 if(c.same) return {steps:[`You picked the same unit (${c.sa}) as source and target: the value doesn't change.`],result:`${N(c.x)} ${c.sa} = ${N(c.res)} ${c.sb}`};
 if(c.kind==='lin'){
  const a=c.a,b=c.b,k=a.f/b.f;
  o.push(`Every unit is compared with a reference unit. For this category it is the ${c.bn} (${c.bs}): 1 ${c.sa} = ${N(a.f)} ${c.bs} and 1 ${c.sb} = ${N(b.f)} ${c.bs}.`);
  o.push(a.f===1?`${N(c.x)} ${c.sa} is already in the reference unit: nothing to calculate here.`:`Bring the measurement to the reference unit by multiplying: ${N(c.x)} ${c.sa} × ${N(a.f)} = ${N(c.v)} ${c.bs}.`);
  o.push(b.f===1?`The target unit is also the reference unit: ${N(c.v)} ${c.bs} = ${N(c.res)} ${c.sb}.`:`Move to the target unit by dividing: ${N(c.v)} ${c.bs} ÷ ${N(b.f)} = ${N(c.res)} ${c.sb}.`);
  o.push(`Shortcut with a single factor: ${N(a.f)} ÷ ${N(b.f)} = ${N(k)}, i.e. 1 ${c.sa} = ${N(k)} ${c.sb}. So ${N(c.x)} × ${N(k)} = ${N(c.res)} ${c.sb}.`);
  if(Math.abs(k-1)<1e-12) o.push(`The two reference values are equal: the units are equivalent and the number doesn't change.`);
  return {steps:o,result:`${N(c.x)} ${c.sa} = ${N(c.res)} ${c.sb}`};
 }
 if(c.kind==='temp'){
  o.push(`Temperatures can't be converted with a simple factor: besides the scale, the zero point changes too. We always go through degrees Celsius (°C).`);
  o.push(c.a.id==='c'?`The starting temperature is already in °C.`:`From ${c.sa} to °C: ${TEMP_TO[c.a.id](c.x,N)} = ${N(c.cv)} °C.`);
  o.push(c.b.id==='c'?`The target is °C: no more steps needed.`:`From °C to ${c.sb}: ${TEMP_FROM[c.b.id](c.cv,N)} = ${N(c.res)} ${c.sb}.`);
  return {steps:o,result:`${N(c.x)} ${c.sa} = ${N(c.res)} ${c.sb}`};
 }
 o.push(`Liters per 100 km is the inverse of km/L: the lower the value, the less fuel is used. That is why a division is used here. We go through kilometers per liter (km/L).`);
 o.push(c.a.id==='l100'?`From L/100km to km/L: 100 ÷ ${N(c.x)} = ${N(c.kv)} km/L.`:c.a.f===1?`The starting consumption is already in km/L.`:`From ${c.sa} to km/L: ${N(c.x)} × ${N(c.a.f)} = ${N(c.kv)} km/L.`);
 o.push(c.b.id==='l100'?`From km/L to L/100km: 100 ÷ ${N(c.kv)} = ${N(c.res)} L/100km.`:c.b.f===1?`The target is km/L: no more steps needed.`:`From km/L to ${c.sb}: ${N(c.kv)} ÷ ${N(c.b.f)} = ${N(c.res)} ${c.sb}.`);
 if(!isFinite(c.res)) o.push(`With a value of 0 the division is impossible, so there is no result.`);
 return {steps:o,result:`${N(c.x)} ${c.sa} = ${N(c.res)} ${c.sb}`};
},
cx:c=>{
 const M=fmtMoney,R=fmtRate,o=[];
 if(c.f===c.t) return {steps:[`You picked the same currency twice: the amount doesn't change.`],result:`${M(c.x)} ${c.f} = ${M(c.res)} ${c.t}`};
 const ref=[]; if(c.f!=='USD') ref.push(`1 USD = ${R(c.rf)} ${c.f}`); if(c.t!=='USD') ref.push(`1 USD = ${R(c.rt)} ${c.t}`);
 o.push(`Rates are expressed against the US dollar (USD): ${ref.join(' and ')}.`);
 o.push(c.f==='USD'?`The starting amount is already in dollars.`:`Convert the amount to dollars by dividing by the starting rate: ${M(c.x)} ${c.f} ÷ ${R(c.rf)} = ${R(c.usd)} USD.`);
 o.push(c.t==='USD'?`The target is dollars: no more steps needed.`:`Convert the dollars to the target currency by multiplying by its rate: ${R(c.usd)} USD × ${R(c.rt)} = ${M(c.res)} ${c.t}.`);
 if(c.f!=='USD'&&c.t!=='USD') o.push(`Shortcut with a single exchange rate: ${R(c.rt)} ÷ ${R(c.rf)} = ${R(c.rate)}, i.e. 1 ${c.f} = ${R(c.rate)} ${c.t}. So ${M(c.x)} × ${R(c.rate)} = ${M(c.res)} ${c.t}.`);
 return {steps:o,result:`${M(c.x)} ${c.f} = ${M(c.res)} ${c.t}`};
}
}
};
const T3=k=>I3[LANG][k];
function renderUSteps(){
  const box=$('#usteps'), c=CATS[S.ci], us=c.units, a=us[S.fi], b=us[S.ti], x=parse(S.v);
  if(isNaN(x)){box.innerHTML=`<h2>${T3('uTitle')}</h2><p class='note' style='margin:0'>${T3('uNeed')}</p>`;return;}
  const res=convert(x,S.ci,S.fi,S.ti);
  const ctx={a:a,b:b,sa:usym(a),sb:usym(b),x:x,res:res,same:S.fi===S.ti};
  if(a.f!==undefined&&b.f!==undefined){const bs=BASE[c.name];ctx.kind='lin';ctx.bn=LANG==='en'?bs[1]:bs[0];ctx.bs=bs[2];ctx.v=x*a.f;}
  else if(c.name==='Temperatura'){ctx.kind='temp';ctx.cv=toBase(a,x);}
  else {ctx.kind='fuel';ctx.kv=toBase(a,x);}
  const e=T3('ux')(ctx);
  box.innerHTML=`<h2>${T3('uTitle')}</h2><ol>${e.steps.map(t=>`<li>${t}</li>`).join('')}</ol><p class='final'>${e.result}</p><p class='note' style='margin:.6rem 0 0'>${T3('uRound')}</p>`;
}
function renderCSteps(x,ok,out){
  const box=$('#csteps');
  if(!ok||!isFinite(out)){box.innerHTML=`<h2>${T3('uTitle')}</h2><p class='note' style='margin:0'>${T3('uNeed')}</p>`;return;}
  const rf=RATES.rates[C.f], rt=RATES.rates[C.t];
  const ctx={x:x,f:C.f,t:C.t,rf:rf,rt:rt,usd:x/rf,rate:rt/rf,res:out};
  const e=T3('cx')(ctx);
  box.innerHTML=`<h2>${T3('uTitle')}</h2><ol>${e.steps.map(t=>`<li>${t}</li>`).join('')}</ol><p class='final'>${e.result}</p><p class='note' style='margin:.6rem 0 0'>${T3('uRound')}</p>`;
}

/* --- valute --- */
function renderCurSelects(){
  const cs=codes(), pop=CUR_POP.filter(c=>cs.includes(c));
  const opt=c=>`<option value='${c}'>${c} — ${esc(curName(c))}</option>`;
  const html=`<optgroup label='${esc(T2('cMain'))}'>${pop.map(opt).join('')}</optgroup><optgroup label='${esc(T2('cAll'))}'>${cs.map(opt).join('')}</optgroup>`;
  $('#cf').innerHTML=html; $('#ct').innerHTML=html;
  $('#cf').value=C.f; $('#ct').value=C.t;
}
function renderCurrencyHistory(){
  const items=C.f===C.t?[[C.t,'cHistTo']]:[[C.f,'cHistFrom'],[C.t,'cHistTo']];
  $('#chistory').innerHTML=`<h2>${T2('cHistTitle')}</h2><div class='currency-history-grid'>${items.map(([code,role])=>{
    const h=CUR_HISTORY[code], fact=h?h[LANG]:T2('cHistNoFact')(code);
    const source=h?`<a href='${h.url}' target='_blank' rel='noopener'>${T2('cHistMore')} · ${esc(h.source)}</a>`:'';
    return `<article><h3><small>${T2(role)}</small>${esc(curName(code))} (${code})</h3><p>${esc(fact)}</p>${source}</article>`;
  }).join('')}</div>`;
}
function pairKey(f=C.f,t=C.t){return `${f}:${t}`;}
function pairLabel(key){const [f,t]=key.split(':');return `${f} → ${t}`;}
function savePairHistory(){
  const key=pairKey(); CUR_PAIRS.recent=[key,...CUR_PAIRS.recent.filter(x=>x!==key)].slice(0,5);
  try{localStorage.setItem('convertitore-cur-pairs',JSON.stringify(CUR_PAIRS));}catch(e){}
}
function toggleFavoritePair(){
  const key=pairKey(); CUR_PAIRS.favorites=CUR_PAIRS.favorites.includes(key)?CUR_PAIRS.favorites.filter(x=>x!==key):[key,...CUR_PAIRS.favorites].slice(0,12);
  try{localStorage.setItem('convertitore-cur-pairs',JSON.stringify(CUR_PAIRS));}catch(e){}
  renderCurrencyShortcuts();
}
function initCurrencyShortcuts(){
  const box=$('#cshortcuts');
  if(!box||box._delegated) return;
  box._delegated=true;
  box.addEventListener('click',e=>{
    const fav=e.target.closest('#cfav');
    if(fav){toggleFavoritePair();return;}
    const pair=e.target.closest('button[data-pair]');
    if(pair){
      const [f,t]=pair.dataset.pair.split(':');
      if(RATES.rates[f]&&RATES.rates[t]){C.f=f;C.t=t;savePairHistory();renderCurSelects();renderCur();}
      return;
    }
    const rem=e.target.closest('button[data-remove]');
    if(rem){
      const k=rem.dataset.remove;CUR_PAIRS.favorites=CUR_PAIRS.favorites.filter(x=>x!==k);
      try{localStorage.setItem('convertitore-cur-pairs',JSON.stringify(CUR_PAIRS));}catch(err){}
      renderCurrencyShortcuts();
      return;
    }
  });
}
function renderCurrencyShortcuts(){
  initCurrencyShortcuts();
  const key=pairKey(), fav=CUR_PAIRS.favorites.includes(key), favorites=CUR_PAIRS.favorites;
  const chips=(items,removable)=>items.length?'<div class="currency-shortcuts-list">'+items.map(k=>{const remove=removable?`<button type="button" class="remove" data-remove="${esc(k)}" aria-label="${LANG==='en'?'Remove favorite':'Rimuovi dai preferiti'} ${esc(pairLabel(k))}">×</button>`:'';return `<span class="currency-chip"><button type="button" data-pair="${esc(k)}" aria-pressed="${k===key}">${esc(pairLabel(k))}</button>${remove}</span>`;}).join('')+'</div>':'';
  $('#cshortcuts').innerHTML=`<div class='currency-shortcuts-head'><h3>${T2('cFavTitle')}</h3><button type='button' id='cfav' aria-pressed='${fav}'>${fav?T2('cFavRemove'):T2('cFavAdd')}</button></div>${chips(favorites,true)||`<p class='note'>${T2('cFavEmpty')}</p>`}<div class='currency-shortcuts-head' style='margin-top:.6rem'><h3>${T2('cRecentTitle')}</h3></div>${chips(CUR_PAIRS.recent,false)||`<p class='note'>${T2('cRecentEmpty')}</p>`}`;
}
function renderCur(){
  const x=parse(C.a), ok=!isNaN(x);
  const ca=$('#ca');
  if(ca.value!==C.a) ca.value=C.a;
  ca.setAttribute('aria-invalid',(!ok&&C.a.trim()!=='')?'true':'false');
  $('#cf').value=C.f; $('#ct').value=C.t;
  renderCurrencyHistory();
  renderCurrencyShortcuts();
  const out=ok?cConvert(x,C.f,C.t):NaN;
  const r=$('#cres');
  r.innerHTML=ok?fmtMoney(out).replace(/e(-?\d+)$/,' × 10<sup>$1</sup>'):'—';
  r.classList.toggle('long',r.textContent.length>13);
  r.dataset.plain=ok?fmtMoney(out):'';
  $('#ceq').textContent=`1 ${C.f} = ${fmtRate(cConvert(1,C.f,C.t))} ${C.t}`;
  $('#ccs').textContent='';
  renderCSteps(x,ok,out);
  const d=fmtDate(RATES.ts);
  let msg=RSRC==='snap'?T2('cSnap')(d):RSRC==='saved'?T2('cSaved')(d):T2('cLive')(d);
  const age=Math.floor((Date.now()-RATES.ts)/86400000);
  if(age>=3) msg+=' '+T2('cOld')(age);
  if(RFAIL) msg=T2('cFail')+' '+msg;
  $('#cstat').textContent=msg;
  const warn=$('#crate-warn');
  if(warn){
    if(RSRC!=='live'){
      warn.hidden=false;
      warn.textContent=(LANG==='en'?`Last update: ${fmtDateTime(RATES.ts)} \u2014 rates may be out of date.`:`Ultimo aggiornamento: ${fmtDateTime(RATES.ts)} \u2014 tassi non aggiornati, potresti essere offline.`)+(RFAIL?' '+(LANG==='en'?'Update failed.':'Aggiornamento non riuscito.'):'');
    } else warn.hidden=true;
  }
  if(!$('#cref').disabled) $('#cref').textContent=T2('cRef');
  const q=norm($('#cflt').value.trim());
  const rows=codes().filter(c=>!q||norm(c).includes(q)||norm(curName(c)).includes(q));
  const clist=$('#clist');
  const cacheKey=q+'|'+LANG+'|'+C.t;
  if(clist._key!==cacheKey||clist.children.length!==rows.length){
    /* Elenco lungo (~160 valute): costruito a blocchi tra un frame e
       l'altro, così il cambio sezione non perde frame. Un token annulla
       la costruzione se nel frattempo cambia filtro o coppia. */
    const token=(clist._token=(clist._token||0)+1);
    clist._key=cacheKey;
    if(!rows.length){clist.innerHTML=`<p class='note' style='padding:.7rem 1rem'>${T2('cNone')}</p>`;}
    else{
      const rowHtml=c=>`<button type='button' data-c='${c}'${c===C.t?" aria-current='true'":''}><span class='n'>${banknoteSVG(c)}<span class='currency-copy'><span class='code'>${c}</span><span class='s'>${esc(curName(c))}</span></span></span><span class='x'>${ok?fmtMoney(cConvert(x,C.f,c)).replace(/e(-?\d+)$/,' × 10<sup>$1</sup>'):'—'}</span></button>`;
      clist.innerHTML=rows.slice(0,40).map(rowHtml).join('');
      let i=40;
      const step=()=>{ if(clist._token!==token||i>=rows.length) return;
        const html=rows.slice(i,i+40).map(rowHtml).join(''); if(clist.insertAdjacentHTML)clist.insertAdjacentHTML('beforeend',html);else clist.innerHTML+=html; i+=40;
        if(i<rows.length) requestAnimationFrame(step); };
      if(i<rows.length) requestAnimationFrame(step);
    }
  } else {
    /* v2.3.3: i ~160 valori della lista si aggiornano 120 ms dopo
       l'ultimo tasto (o subito se la lista è visibile a schermo):
       il risultato principale sopra resta istantaneo a ogni tasto. */
    const upd=()=>{
      clist._valTimer=0;
      const xx=parse(C.a), okk=!isNaN(xx);
      for(let i=0;i<rows.length;i++){
        const btn=clist.children[i];
        if(btn){
          const xEl=btn.querySelector('.x');
          if(xEl){
            const val=okk?fmtMoney(cConvert(xx,C.f,rows[i])).replace(/e(-?\d+)$/,' × 10<sup>$1</sup>'):'—';
            if(xEl.innerHTML!==val) xEl.innerHTML=val;
          }
        }
      }
    };
    const r=clist.getBoundingClientRect();
    if(r.top<window.innerHeight&&r.bottom>0){ if(clist._valTimer)clearTimeout(clist._valTimer); upd(); }
    else { if(clist._valTimer)clearTimeout(clist._valTimer); clist._valTimer=setTimeout(upd,120); }
  }
  try{localStorage.setItem('convertitore-cur',JSON.stringify(C));}catch(e){}
}
async function refreshRates(manual){
  try{
    const lt=Number(localStorage.getItem('convertitore-lasttry')||0);
    if(!manual&&((RSRC!=='snap'&&RATES.next&&Date.now()<RATES.next)||Date.now()-lt<3600000)) return;
    localStorage.setItem('convertitore-lasttry',String(Date.now()));
  }catch(e){}
  const btn=$('#cref');
  btn.disabled=true; btn.textContent=T2('cRefing'); RFAIL=false;
  try{
    const ctl=new AbortController(); const tm=setTimeout(()=>ctl.abort(),9000);
    const res=await fetch('https://open.er-api.com/v6/latest/USD',{signal:ctl.signal,cache:'no-store'});
    clearTimeout(tm);
    const j=await res.json();
    const parsed=CalcolatorePure.parseRatesResponse(j);
    if(parsed){
      RATES={base:'USD',ts:parsed.ts,next:parsed.next,rates:parsed.rates}; RSRC='live';
      try{localStorage.setItem('convertitore-rates',JSON.stringify(RATES));}catch(e){}
      if(!RATES.rates[C.f]) C.f='EUR'; if(!RATES.rates[C.t]) C.t='USD'; _curRendered=false;
      renderCurSelects();
    } else RFAIL=true;
  }catch(e){ RFAIL=true; }
  btn.disabled=false; renderCur();
}
async function copyText(t,st){
  if(!t){st.textContent=T('nothing');return;}
  let done=false;
  try{await navigator.clipboard.writeText(t);done=true;}catch(e){}
  if(!done){try{const ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();done=document.execCommand('copy');ta.remove();}catch(e){}}
  st.textContent=done?T('copied'):T('copyFail');
}

/* --- scale di disegno --- */
const SC_UNITS=['mm','cm','m','km','in','ft','yd','mi'];
const scU=()=>SC_UNITS.map(id=>CATS[0].units.find(u=>u.id===id));
const SC_RED=[1,2,5,10,20,25,50,75,100,125,150,200,250,500,1000,2000,5000,10000,25000,50000];
const SC_ENL=[2,5,10,20,50,100];
const SC_IMP=[['1/8″ = 1′',96],['3/16″ = 1′',64],['1/4″ = 1′',48],['3/8″ = 1′',32],['1/2″ = 1′',24],['3/4″ = 1′',16],['1″ = 1′',12],['1½″ = 1′',8],['3″ = 1′',4],['1″ = 10′',120],['1″ = 20′',240],['1″ = 30′',360],['1″ = 40′',480],['1″ = 50′',600],['1″ = 100′',1200]];
function scRatio(sel,cust){
  if(sel==='c'){const n=parse(cust);return(isFinite(n)&&n>0)?n:NaN;}
  const k=sel.split(':')[0], n=Number(sel.split(':')[1]);
  return k==='e'?1/n:n;
}
function scLabel(sel,cust){
  const nf=n=>n.toLocaleString(LOC());
  if(sel==='c'){const n=parse(cust);return(isFinite(n)&&n>0)?(n<1?`${nf(1/n)}:1`:`1:${nf(n)}`):'1:?';}
  const k=sel.split(':')[0], n=Number(sel.split(':')[1]);
  if(k==='r') return `1:${nf(n)}`;
  if(k==='e') return `${n}:1`;
  const it=SC_IMP.find(x=>x[1]===n);
  return it?`${it[0]} (1:${n})`:`1:${n}`;
}
function scFill(){
  const o=(v,t)=>`<option value='${v}'>${esc(t)}</option>`;
  const nf=n=>n.toLocaleString(LOC());
  const opts=`<optgroup label='${esc(T2('sRed'))}'>${SC_RED.map(n=>o('r:'+n,`1:${nf(n)}`+(n===1?` (${T2('sNat')})`:''))).join('')}</optgroup><optgroup label='${esc(T2('sEnl'))}'>${SC_ENL.map(n=>o('e:'+n,`${n}:1`)).join('')}</optgroup><optgroup label='${esc(T2('sImp'))}'>${SC_IMP.map(x=>o('i:'+x[1],`${x[0]} (1:${x[1]})`)).join('')}</optgroup>${o('c',T2('sCustom'))}`;
  $('#sc1').innerHTML=opts; $('#sc2').innerHTML=opts;
  $('#sc1').value=SCS.s1; $('#sc2').value=SCS.s2;
  const uo=scU().map(u=>`<option value='${u.id}'>${esc(uname(u))} (${esc(usym(u))})</option>`).join('');
  $('#su').innerHTML=uo; $('#sru').innerHTML=uo; $('#s-cal-draw-u').innerHTML=uo; $('#s-cal-real-u').innerHTML=uo; $('#s-cal-draw-u').value=SCS.calDrawU||'cm'; $('#s-cal-real-u').value=SCS.calRealU||'m'; $('#s-cal-draw').value=SCS.calDraw||'6.4'; $('#s-cal-real').value=SCS.calReal||'3.2';
  $('#su').value=SCS.su; $('#sru').value=SCS.ru;
  $('#sv').value=SCS.v; $('#sc1n').value=SCS.n1; $('#sc2n').value=SCS.n2;
  const fu=scU().filter(u=>['mm','cm','m','km'].includes(u.id));
  $('#s-fit-u').innerHTML=fu.map(u=>`<option value='${u.id}'>${esc(uname(u))} (${esc(usym(u))})</option>`).join('');
  $('#s-fit-u').value=SCS.fitU||'m';
  $('#s-fit-paper').innerHTML=CalcolatorePure.PAPER_ORDER.map(k=>{const d=CalcolatorePure.PAPER_SIZES[k];return `<option value='${k}'>${k} · ${d[0]} × ${d[1]} mm</option>`;}).join('');
  $('#s-fit-paper').value=SCS.fitPaper||'A3';
  $('#s-fit-orient').innerHTML=`<option value='auto'>${esc(T2('sFitAuto'))}</option><option value='portrait'>${esc(T2('sFitPortrait'))}</option><option value='landscape'>${esc(T2('sFitLandscape'))}</option>`;
  $('#s-fit-orient').value=SCS.fitOrient||'auto';
  $('#s-fit-w').value=SCS.fitW??'20'; $('#s-fit-h').value=SCS.fitH??'12';
  $('#s-fit-margin').value=SCS.fitMargin??'10'; $('#s-fit-titleblock').value=SCS.fitTitleBlock??'0';
}
function nice(mt){
  const a=Math.abs(mt), id=a>=1000?'km':a>=1?'m':a>=0.01?'cm':'mm';
  const u=scU().find(x=>x.id===id);
  return `${fmt(mt/u.f)} ${usym(u)}`;
}


function renderScaleCalibration(){
  const us=scU(), du=us.find(u=>u.id===SCS.calDrawU), ru=us.find(u=>u.id===SCS.calRealU);
  $('#s-cal-title').textContent=T2('sCalTitle'); $('#s-cal-copy').textContent=T2('sCalCopy');
  $('#s-cal-draw-label').textContent=T2('sCalDraw'); $('#s-cal-real-label').textContent=T2('sCalReal');
  $('#s-cal-result-label').textContent=T2('sCalResult'); $('#s-cal-apply').textContent=T2('sCalApply');
  const d=parse(SCS.calDraw), r=parse(SCS.calReal), n=(isFinite(d)&&d>0&&isFinite(r)&&r>0)?r*ru.f/(d*du.f):NaN;
  $('#s-cal-result').textContent=isFinite(n)?(n<1?`${fmt(1/n)}:1`:`1:${fmt(n)}`):'—';
  $('#s-cal-apply').disabled=!(isFinite(n)&&n>0);
  try{localStorage.setItem('convertitore-scale',JSON.stringify(SCS));}catch(e){}
}

const fmtMm=n=>fmt(Math.round(n*10)/10);
function fitResult(){
  const w=parse(SCS.fitW), h=parse(SCS.fitH);
  return CalcolatorePure.fitOnSheet({
    objWmm:CalcolatorePure.toMm(w,SCS.fitU), objHmm:CalcolatorePure.toMm(h,SCS.fitU),
    paper:SCS.fitPaper, orientation:SCS.fitOrient,
    marginMm:parse(SCS.fitMargin), titleBlockMm:parse(SCS.fitTitleBlock),
  });
}
function renderScaleFit(){
  $('#s-fit-title').textContent=T2('sFitTitle'); $('#s-fit-copy').textContent=T2('sFitCopy');
  $('#s-fit-w-label').textContent=T2('sFitW'); $('#s-fit-h-label').textContent=T2('sFitH');
  $('#s-fit-u').setAttribute('aria-label',T2('sFitUnit'));
  $('#s-fit-paper-label').textContent=T2('sFitPaper'); $('#s-fit-orient-label').textContent=T2('sFitOrient');
  $('#s-fit-margin-label').textContent=T2('sFitMargin'); $('#s-fit-titleblock-label').textContent=T2('sFitTitleBlock');
  $('#s-fit-apply').textContent=T2('sFitApply');
  const r=fitResult();
  const badW=!(parse(SCS.fitW)>0), badH=!(parse(SCS.fitH)>0);
  const badM=!(parse(SCS.fitMargin)>=0), badT=!(parse(SCS.fitTitleBlock)>=0);
  $('#s-fit-w').setAttribute('aria-invalid',String(badW&&String(SCS.fitW).trim()!==''));
  $('#s-fit-h').setAttribute('aria-invalid',String(badH&&String(SCS.fitH).trim()!==''));
  $('#s-fit-margin').setAttribute('aria-invalid',String(badM&&String(SCS.fitMargin).trim()!==''));
  $('#s-fit-titleblock').setAttribute('aria-invalid',String(badT&&String(SCS.fitTitleBlock).trim()!==''));
  try{localStorage.setItem('convertitore-scale',JSON.stringify(SCS));}catch(e){}
  const out=$('#s-fit-result'), det=$('#s-fit-details'), prev=$('#s-fit-preview');
  if(!r.ok){
    $('#s-fit-result-label').textContent=T2('sFitResult');
    out.textContent='—'; $('#s-fit-apply').disabled=true; prev.innerHTML=''; prev.setAttribute('aria-label','');
    det.innerHTML=`<p class='note' style='margin:0'>${esc(T2(r.error==='margin'?'sFitMarginErr':'sFitInvalid'))}</p>`;
    return;
  }
  const orientTxt=r.orientation==='portrait'?T2('sFitPortrait'):T2('sFitLandscape');
  const scaleTxt=r.fits?r.scale.label:`1:${fmt(Math.ceil(r.customDenominator))}`;
  $('#s-fit-result-label').textContent=r.fits?T2('sFitResult'):T2('sFitCustom');
  out.textContent=scaleTxt; $('#s-fit-apply').disabled=false;
  let verdict;
  if(r.fits){
    verdict=T2('sFitFits')(r.paper,orientTxt.toLowerCase(),r.scale.label);
  }else{
    verdict=T2('sFitNoFit')(r.paper,fmt(Math.ceil(r.customDenominator)));
    const order=CalcolatorePure.PAPER_ORDER, idx=order.indexOf(r.paper);
    let larger=null;
    for(let i=idx+1;i<order.length&&!larger;i++){
      const alt=CalcolatorePure.fitOnSheet({objWmm:CalcolatorePure.toMm(parse(SCS.fitW),SCS.fitU),objHmm:CalcolatorePure.toMm(parse(SCS.fitH),SCS.fitU),paper:order[i],orientation:SCS.fitOrient,marginMm:parse(SCS.fitMargin),titleBlockMm:parse(SCS.fitTitleBlock)});
      if(alt.ok&&alt.fits) larger={paper:order[i],scale:alt.scale.label};
    }
    verdict+=' '+(larger?T2('sFitLarger')(larger.paper,larger.scale):T2('sFitNoLarger'));
  }
  const also=r.fittingScales.slice(1,5);
  const facts=[
    [T2('sFitSheet'),`${r.paper} ${orientTxt.toLowerCase()}${r.suggestedOrientation?` (${T2('sFitSuggested')})`:''} · ${fmtMm(r.sheetW)} × ${fmtMm(r.sheetH)} mm`],
    [T2('sFitUsable'),`${fmtMm(r.usableW)} × ${fmtMm(r.usableH)} mm`],
    [T2('sFitDrawn'),`${fmtMm(r.drawnW)} × ${fmtMm(r.drawnH)} mm (${fmtMm(r.drawnW/10)} × ${fmtMm(r.drawnH/10)} cm)`],
    [T2('sFitMargins'),`${T2('sFitLeft')}/${T2('sFitRight')} ${fmtMm(r.margins.left)} mm · ${T2('sFitTop')} ${fmtMm(r.margins.top)} mm · ${T2('sFitBottom')} ${fmtMm(r.margins.bottom)} mm`],
    [T2('sFitOcc'),`${fmtMm(r.occupancy)}%`],
  ];
  if(also.length) facts.push([T2('sFitAlso'),also.join(', ')+(r.fittingScales.length>5?'…':'')]);
  det.innerHTML=`<p class='final scale-answer'>${esc(verdict)}</p><dl class='s-fit-facts'>${facts.map(f=>`<div><dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd></div>`).join('')}</dl>`;
  // Anteprima proporzionata: foglio, area utile (tratteggiata), oggetto.
  const W=r.sheetW,H=r.sheetH,pad=Math.max(W,H)*0.04,fs=Math.max(W,H)/26;
  const ox=r.margins.left, oy=r.margins.top;
  const tb=r.titleBlockMm>0?`<rect class='s-fit-tb' x='${r.marginMm}' y='${H-r.marginMm-r.titleBlockMm}' width='${r.usableW}' height='${r.titleBlockMm}'/>`:'';
  prev.setAttribute('aria-label',T2('sFitPreview')(r.paper,fmtMm(W),fmtMm(H),scaleTxt));
  prev.innerHTML=`<svg viewBox='${-pad} ${-pad-fs} ${W+2*pad} ${H+2*pad+fs}' role='presentation' aria-hidden='true'>`+
    `<rect class='s-fit-sheet' x='0' y='0' width='${W}' height='${H}' rx='${fs*0.35}'/>`+
    `<rect class='s-fit-usable' x='${r.marginMm}' y='${r.marginMm}' width='${r.usableW}' height='${r.usableH}'/>`+tb+
    `<rect class='s-fit-obj' x='${ox}' y='${oy}' width='${r.drawnW}' height='${r.drawnH}' rx='${fs*0.25}'/>`+
    `<text class='s-fit-lbl' x='${W/2}' y='${-pad*0.35}' text-anchor='middle' font-size='${fs}'>${esc(r.paper)} · ${fmtMm(W)} × ${fmtMm(H)} mm</text>`+
    `<text class='s-fit-lbl s-fit-lbl-obj' x='${ox+r.drawnW/2}' y='${oy+r.drawnH/2}' text-anchor='middle' dominant-baseline='middle' font-size='${fs*0.92}'>${fmtMm(r.drawnW)} × ${fmtMm(r.drawnH)} mm</text></svg>`;
}
function runScaleBatch(){
  const lines=$('#s-batch-values').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
  if(!lines.length){$('#s-batch-result').textContent=T2('sBatchEmpty');$('#s-batch-copy-btn').disabled=true;return;}
  const m=SCS.m,u=scU(),ui=u.find(x=>x.id===SCS.su),uo=u.find(x=>x.id===SCS.ru),r1=scRatio(SCS.s1,SCS.n1),r2=scRatio(SCS.s2,SCS.n2);
  const factor=m==='d2r'?r1:m==='r2d'?1/r1:r1/r2;
  const rows=lines.map(v=>{const x=parse(v);if(!isFinite(x))return `${v} → —`;const y=x*ui.f*factor/uo.f;return `${fmt(x)} ${usym(ui)} → ${fmt(y)} ${usym(uo)}`;});
  $('#s-batch-result').textContent=rows.join('\n');$('#s-batch-copy-btn').disabled=false;
}
function renderScale(){
  const m=SCS.m, us=scU();
  const uIn=us.find(u=>u.id===SCS.su), uOut=us.find(u=>u.id===SCS.ru);
  document.querySelectorAll('#sseg button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.m===m)));
  const isCal=m==='cal', isFit=m==='fit';
  $('#s-standard').hidden=isCal||isFit; $('#s-calibration').hidden=!isCal; $('#s-fit').hidden=!isFit;
  if(isCal){renderScaleCalibration();return;}
  if(isFit){renderScaleFit();return;}
  if(!['d2r','r2d','s2s'].includes(m)){SCS.m='d2r';renderScale();return;}
  $('#s-batch-result').textContent=''; $('#s-batch-copy-btn').disabled=true;
  $('#sl1').textContent=m==='s2s'?T2('sFrom'):T2('sScale');
  $('#sl2').textContent=T2('sNew');
  $('#sf2').hidden=(m!=='s2s');
  $('#sc1c').hidden=(SCS.s1!=='c'); $('#sc2c').hidden=(SCS.s2!=='c');
  $('#svl').textContent=m==='d2r'?T2('sInD'):m==='r2d'?T2('sInR'):T2('sInS');
  $('#srl').textContent=m==='d2r'?T2('sOutR'):m==='r2d'?T2('sOutD'):T2('sOutS');
  const x=parse(SCS.v), r1=scRatio(SCS.s1,SCS.n1), r2=scRatio(SCS.s2,SCS.n2);
  const okIn=!isNaN(x), ok=okIn&&isFinite(r1)&&(m!=='s2s'||isFinite(r2));
  let res=NaN;
  if(ok) res=m==='d2r'?x*uIn.f*r1/uOut.f:m==='r2d'?x*uIn.f/r1/uOut.f:x*uIn.f*r1/r2/uOut.f;
  const out=$('#sres');
  out.innerHTML=ok?fmtHTML(res):'—';
  out.dataset.plain=ok?fmt(res):'';
  out.classList.toggle('long',out.textContent.length>13);
  $('#sv').setAttribute('aria-invalid',(!okIn&&SCS.v.trim()!=='')?'true':'false');
  const ex=$('#sexp'), eq=$('#seqt');
  try{localStorage.setItem('convertitore-scale',JSON.stringify(SCS));}catch(e){}
  if(!ok){ex.innerHTML=`<p class='note' style='margin:0'>${T2('sNeed')}</p>`;eq.hidden=true;return;}
  const si=usym(uIn), so=usym(uOut), L1=scLabel(SCS.s1,SCS.n1), L2=scLabel(SCS.s2,SCS.n2);
  const ctx={m:m,L:L1,LA:L1,LB:L2,r:r1,rA:r1,rB:r2,a:x,si:si,so:so,res:res};
  if(m==='d2r') ctx.b=x*r1;
  else if(m==='r2d') ctx.b=x/r1;
  else {ctx.b=x*r1; ctx.c0=x*r1/r2; ctx.f=r1/r2; ctx.pct=ctx.f*100;}
  const e=T2('sx')(ctx);
  let l1,l2,w1,w2,compare='';
  if(m==='s2s'){
    const factor=r1/r2, percent=factor*100, A=1/r1, B=1/r2, mx=Math.max(A,B);
    l1=`${LANG==='en'?'Starting scale':'Scala iniziale'} (${L1})`;
    l2=`${LANG==='en'?'New scale':'Nuova scala'} (${L2})`;
    w1=A/mx*100;w2=B/mx*100;
    const change=factor>1?`${LANG==='en'?'becomes':'diventa lunga il'} ${fmt(percent)}%`:factor<1?`${LANG==='en'?'becomes':'diventa lunga il'} ${fmt(percent)}%`:`${LANG==='en'?'stays the same length':'resta lunga uguale'} (${fmt(percent)}%)`;
    compare=`<p class='scale-compare-note'><strong>${LANG==='en'?'On paper:':'Sul foglio:'}</strong> ${LANG==='en'?`the same real size ${change} as before.`:`una stessa misura vera ${change} rispetto a prima.`}</p>`;
  } else {l1=T2('sBarReal');l2=T2('sBarDraw');if(r1>=1){w1=100;w2=100/r1;}else{w2=100;w1=100*r1;}}
  w1=Math.max(w1,1.5); w2=Math.max(w2,1.5);
  const pct1=m==='s2s'?'100%':'', pct2=m==='s2s'?`${fmt(r1/r2*100)}%`:'';
  const classTitle=LANG==='en'?'What kind of scale is this':'Che tipo di scala è';
  const classify=(r,L)=>r>1?(LANG==='en'?`Reduction ${esc(L)}: 1 cm on paper = ${fmt(r)} cm in real life. The drawing is ${fmt(r)} times smaller than real life.`:`Riduzione ${esc(L)}: 1 cm sul foglio = ${fmt(r)} cm veri. Il disegno è ${fmt(r)} volte più piccolo della realtà.`):r<1?(LANG==='en'?`Enlargement ${esc(L)}: ${fmt(1/r)} cm on paper = 1 cm in real life. The drawing is ${fmt(1/r)} times bigger than real life.`:`Ingrandimento ${esc(L)}: ${fmt(1/r)} cm sul foglio = 1 cm vero. Il disegno è ${fmt(1/r)} volte più grande della realtà.`):(LANG==='en'?`Full size 1:1: 1 cm on paper = 1 cm in real life.`:`Grandezza naturale 1:1: 1 cm sul foglio = 1 cm vero.`);
  const classText=m==='s2s'?`<div>${classify(r1,L1)}</div><div style="margin-top:.45rem">${classify(r2,L2)}</div>`:classify(r1,L1);
  ex.innerHTML=`<p class='final scale-answer'>${esc(e.result)}</p><div class='scale-classification'><strong>${classTitle}</strong>${classText}</div>`+
    `<details class='how'><summary>${T2('sHowTo')}</summary><ol>${e.steps.map(t=>`<li>${esc(t)}</li>`).join('')}</ol>${compare}`+
    `<div class='bars'><div class='bar real'><b>${esc(l1)}</b><div class='track'><i style='width:100%;transform-origin:0 50%;transform:scaleX(${w1/100})'></i></div>${pct1?`<small>${pct1}</small>`:''}</div><div class='bar'><b>${esc(l2)}</b><div class='track'><i style='width:100%;transform-origin:0 50%;transform:scaleX(${w2/100})'></i></div>${pct2?`<small>${pct2}</small>`:''}</div></div></details>`;
  if(m==='s2s'){eq.hidden=true;return;}
  eq.hidden=false;
  const dr=[[1,'mm'],[5,'mm'],[1,'cm'],[10,'cm']].map(a=>{const u=us.find(z=>z.id===a[1]);return `<li>${fmt(a[0])} ${usym(u)} → ${nice(a[0]*u.f*r1)}</li>`;}).join('');
  const rd=[[0.5,'m'],[1,'m'],[3,'m'],[10,'m']].map(a=>{const u=us.find(z=>z.id===a[1]);return `<li>${fmt(a[0])} ${usym(u)} → ${nice(a[0]*u.f/r1)}</li>`;}).join('');
  eq.innerHTML=`<h2>${T2('sTable')} (${esc(L1)})</h2><div class='eqt'><div><h3>${T2('sT1')}</h3><ul>${dr}</ul></div><div><h3>${T2('sT2')}</h3><ul>${rd}</ul></div></div>`;
}

function applyLang2(){
  const set=(sel,t)=>{const e=document.querySelector(sel);if(e)e.textContent=t;};
  const attr=(sel,a,v)=>{const e=document.querySelector(sel);if(e)e.setAttribute(a,v);};
  attr('#tabs','aria-label',T2('tabsL')); set('#explt',T2('exSum')); applyTheme();
  set('#tabs [data-mode=units]',T2('tabU')); set('#tabs [data-mode=cur]',T2('tabC')); set('#tabs [data-mode=scale]',T2('tabS')); attr('#units-seg','aria-label',gT('segLabel')); set('#units-seg [data-utool=convert] strong',gT('segConvert')); set('#units-seg [data-utool=convert] small',gT('segConvertDesc')); set('#units-seg [data-utool=geo] strong',gT('segGeo')); set('#units-seg [data-utool=geo] small',gT('segGeoDesc')); set('#tabs [data-mode=graph]',LANG==='en'?'Function study':'Studio di funzione'); set('#tabs [data-mode=static]',LANG==='en'?'Structural analysis':'Calcoli statici'); if(typeof staticTranslate==='function')staticTranslate();
  set('#btn-share-label',LANG==='en'?'Share':'Condividi'); set('#btn-install-label',LANG==='en'?'Install':'Installa');
  attr('#btn-share','title',LANG==='en'?'Copy shareable link':'Copia link condivisibile'); attr('#btn-spotlight','title',LANG==='en'?'Quick search (Cmd+K)':'Ricerca rapida (Cmd+K)');
  attr('#sp-input','placeholder',LANG==='en'?'Search units, formulas, currencies, beam tools...':'Cerca unità, formule, valute, strumenti statici...');
  attr('#cconv','aria-label',T2('cConv')); set('#cal',T2('cAmt')); set('#cto',T2('cToL'));
  attr('#cf','aria-label',T2('cFromU')); attr('#ct','aria-label',T2('cToU')); attr('#cswap','aria-label',T2('cSwap'));
  set('#ccopy',T('copy')); set('#scopy',T('copy')); set('#clt',T2('cList')); attr('#cflt','placeholder',T2('cFlt')); attr('#cflt','aria-label',T2('cFlt'));
  set('#cdisc',T2('cDisc')); set('#ccr',T2('cCredit'));
  attr('#sseg','aria-label',T2('sSegL'));
  set('#sseg [data-m=d2r] strong',T2('sMode').d2r); set('#sseg [data-m=d2r] small',T2('sModeDesc').d2r); set('#sseg [data-m=r2d] strong',T2('sMode').r2d); set('#sseg [data-m=r2d] small',T2('sModeDesc').r2d); set('#sseg [data-m=s2s] strong',T2('sMode').s2s); set('#sseg [data-m=s2s] small',T2('sModeDesc').s2s); set('#sseg [data-m=cal] strong',T2('sMode').cal); set('#sseg [data-m=cal] small',T2('sModeDesc').cal); set('#sseg [data-m=fit] strong',T2('sMode').fit); set('#sseg [data-m=fit] small',T2('sModeDesc').fit);
  set('#s-batch-title',T2('sBatch')); set('#s-batch-help',T2('sBatchCopy')); set('#s-batch-copy-btn',T2('sBatchCopyBtn')); set('#s-batch-label',T2('sBatchLabel')); set('#s-batch-run',T2('sBatchRun'));
  attr('#su','aria-label',T2('sUnitIn')); attr('#sru','aria-label',T2('sUnitOut'));
  attr('#sc1n','aria-label',T2('sCustomN')); attr('#sc2n','aria-label',T2('sCustomN'));
  set('#showt',T2('sHowT')); $('#showb').innerHTML=T2('sHowH');
}

/* --- Geometria e pendenze --- */
const GT={
it:{tab:'Geometria',title:'Geometria e pendenze',segConvert:'Converti unità',segConvertDesc:"Da un'unità all'altra",segGeo:'Geometria e pendenze',segGeoDesc:'Misure, aree, volumi, Pitagora, rampe',segLabel:'Unità di misura',
 intro:'Conversioni di lunghezza, area, volume e angoli, più aree, perimetri, volumi, Pitagora, pendenze e strumenti da cantiere e rilievo. Scrivi le misure: il risultato si aggiorna da solo.',
 tools:{conv:'Converti misure',shapes:'Figure piane',pyth:'Pitagora',slope:'Pendenze',solids:'Volumi',site:'Cantiere e rilievo'},
 toolDesc:{conv:'Lunghezza, area, volume, angoli',shapes:'Area e perimetro',pyth:'Trova il lato che manca',slope:'Rampe e tetti',solids:'Solidi comuni',site:'Coordinate, scavi, materiali'},
 unit:'Unità delle misure',area:'Area',perimeter:'Perimetro',volume:'Volume',surface:'Superficie totale',
 circumference:'Circonferenza',copy:'Copia risultato',optional:'facoltativo',
 shapes:{square:'Quadrato',rectangle:'Rettangolo',triangle:'Triangolo',circle:'Cerchio',trapezoid:'Trapezio',parallelogram:'Parallelogramma'},
 solids:{box:'Parallelepipedo',cylinder:'Cilindro',prism:'Prisma triangolare'},
 fields:{side:'Lato',width:'Larghezza',height:'Altezza',base:'Base',sideA:'Lato a',sideB:'Lato b',sideC:'Lato c',
  radius:'Raggio',diameter:'Diametro',baseMajor:'Base maggiore',baseMinor:'Base minore',legA:'Lato obliquo 1',legB:'Lato obliquo 2',
  length:'Lunghezza',depth:'Profondità'},
 formulas:{square:'Area = lato × lato · Perimetro = lato × 4',
  rectangle:'Area = larghezza × altezza · Perimetro = 2 × (larghezza + altezza)',
  triangle:'Area = base × altezza ÷ 2 · Perimetro = somma dei tre lati',
  circle:'Area = π × raggio² · Circonferenza = 2 × π × raggio',
  trapezoid:'Area = (base maggiore + base minore) × altezza ÷ 2',
  parallelogram:'Area = base × altezza · Perimetro = 2 × (base + lato)',
  box:'Volume = lunghezza × profondità × altezza',
  cylinder:'Volume = π × raggio² × altezza',
  prism:'Volume = (base × altezza ÷ 2) × lunghezza'},
 notes:{triangle:'Per il perimetro scrivi anche i tre lati. Senza lati vedi solo l’area.',
  trapezoid:'Per il perimetro scrivi anche i due lati obliqui. Senza lati vedi solo l’area.',
  parallelogram:'L’altezza è la distanza tra le due basi, non la lunghezza del lato obliquo. Per il perimetro scrivi anche il lato.',
  circle:'Il raggio va dal centro al bordo. Il diametro è il doppio del raggio: scrivi uno dei due.',
  cylinder:'Il raggio va dal centro al bordo della base rotonda. Scrivi raggio oppure diametro.',
  prism:'Prima calcoli l’area del triangolo di base, poi la moltiplichi per la lunghezza del prisma.'},
 errInvalid:'Scrivi misure più grandi di zero. Usa la virgola per i decimali, per esempio 2,5.',
 errTriangle:'Questi tre lati non chiudono un triangolo: ogni lato deve essere più corto della somma degli altri due. Controlla le misure.',
 errInconsistent:'Queste misure non possono stare insieme nella stessa figura (per esempio altezza più lunga dei lati, oppure raggio e diametro che non corrispondono). Controlla i numeri.',
 errTooLargeGeo:'Numeri troppo grandi: il risultato non è più rappresentabile. Controlla le misure.',
 errPythCount:'Scrivi due lati e lascia vuoto quello da trovare.',
 errPythLeg:'Un cateto non può essere lungo quanto l’ipotenusa, né più lungo. L’ipotenusa è sempre il lato più lungo.',
 pythIntro:'In un triangolo rettangolo, il lato più lungo si chiama ipotenusa. Scrivi due lati e lascia vuoto quello da trovare.',
 pythA:'Cateto a',pythB:'Cateto b',pythC:'Ipotenusa c',pythFound:'Lato trovato',
 pythFormula:'a² + b² = c². Esempio: 3² + 4² = 9 + 16 = 25, quindi c = 5.',
 pythArea:'Area del triangolo',
 slopeIntro:'La pendenza dice quanto sali mentre vai avanti. 10% vuol dire: ogni 10 metri in avanti sali di 1 metro.',
 slopeModes:{rise:'Dislivello e distanza',percent:'Pendenza e distanza',convert:'Percentuale e gradi'},
 rise:'Dislivello (quanto sali)',run:'Distanza orizzontale (quanto vai avanti)',
 percent:'Pendenza (%)',degrees:'Angolo (gradi)',
 slopeResult:'Pendenza',slopeDegrees:'Angolo',slopeRise:'Dislivello',oneIn:'Cioè 1 ogni',
 slopeSentence:(p,rise,run)=>`Con il ${p}% sali di ${rise} ogni ${run} in avanti.`,
 slopeDown:(p,rise,run)=>`Con il ${p}% scendi di ${rise} ogni ${run} in avanti.`,
 slopeFlat:'Pendenza zero: il percorso è in piano.',
 slopeFormula:'Pendenza % = dislivello ÷ distanza orizzontale × 100. La distanza è quella in piano, non quella lungo la salita.',
 errSlope:'Scrivi una distanza orizzontale più grande di zero. Il dislivello può anche essere negativo, se scendi.',
 errDegrees:'Scrivi un angolo tra −90° e 90°, senza arrivare a 90°: a 90° la salita sarebbe verticale.',
 degToPct:'da gradi a percentuale',pctToDeg:'da percentuale a gradi',
 site:{modes:{points:'Due punti',polygon:'Area da coordinate',excavation:'Scavo',materials:'Materiali'},
  metres:'Misure in metri. X verso Est, Y verso Nord, Z è la quota.',
  pointA:'Punto A',pointB:'Punto B',
  plan:'Distanza in piano',rise:'Dislivello B − A',slopeDist:'Distanza inclinata',
  azimuth:'Azimut A → B',
  pointsNote:'L’azimut si misura dal Nord in senso orario: Nord 0°, Est 90°, Sud 180°, Ovest 270°. La pendenza usa la distanza in piano, non quella inclinata.',
  pointsFormula:'Distanza in piano = √(ΔX² + ΔY²) · Azimut = atan2(ΔX, ΔY) dal Nord in senso orario',
  errPoints:'Scrivi tutte le coordinate dei due punti, in metri. Possono anche essere negative.',
  errSamePoint:'I due punti coincidono: stesse coordinate X, Y e Z, quindi non c’è nessuna distanza da calcolare.',
  polyLabel:'Punti del poligono, uno per riga: X Y',
  polyNote:'Scrivi i punti in ordine lungo il contorno, uno per riga con X e Y separati da spazio. La chiusura dall’ultimo al primo punto è automatica.',
  polyFormula:'Area con la formula di Gauss (shoelace): metà della somma dei prodotti incrociati delle coordinate',
  polyCount:'Punti usati',hectares:'ettari',
  errPoly:'Servono almeno 3 punti validi, uno per riga: X Y, per esempio “20 15”. Controlla le righe scritte male.',
  errPolyDegenerate:'Questi punti sono allineati o si chiudono su una linea: l’area è zero. Controlla le coordinate e l’ordine dei punti.',errPolyCross:'I punti si incrociano: il perimetro si taglia da solo, così l’area non ha senso. Metti i punti in ordine lungo il contorno, senza incroci.',errVertical:'I due punti sono uno sopra l’altro (stesse X e Y): azimut e pendenza non sono definiti.',
  excLength:'Lunghezza del fondo (m)',excWidth:'Larghezza del fondo (m)',excDepth:'Profondità (m)',
  excSlope:'Scarpa: allargamento per lato ogni 1 m di profondità (m)',
  excTop:'Bocca dello scavo (in alto)',excBottomArea:'Area del fondo',excTopArea:'Area della bocca',
  excNote:'Ipotesi: scavo a pianta rettangolare, fondo piano e scarpa uguale su tutti i lati. Con scarpa 0 le pareti sono verticali; con 0,5 ogni lato si allarga di mezzo metro per ogni metro di profondità.',
  excFormula:'Volume = profondità ÷ 6 × (area fondo + area bocca + 4 × area a metà profondità)',
  errExc:'Scrivi lunghezza, larghezza e profondità più grandi di zero. La scarpa può essere zero, ma non negativa.',
  matModes:{concrete:'Calcestruzzo',masonry:'Muratura',plaster:'Intonaco',tiles:'Piastrelle'},
  matKind:'Materiale',matLength:'Lunghezza (m)',matWidth:'Larghezza (m)',matHeight:'Altezza (m)',
  matThickness:'Spessore (m)',matOpenings:'Da sottrarre: porte e finestre (m²)',
  matWaste:'Sfrido (%)',tileWidth:'Piastrella: larghezza (cm)',tileHeight:'Piastrella: altezza (cm)',
  net:'Quantità netta',withWaste:'Con lo sfrido',tilesCount:'Piastrelle da comprare',
  tilesNet:'senza sfrido',tileArea:'una piastrella',
  matNote:{concrete:'Volume della soletta o del getto: lunghezza × larghezza × spessore. Lo sfrido copre perdite e irregolarità del fondo.',
   masonry:'Superficie del muro meno porte e finestre; il volume usa lo spessore scritto. Non conta malta e tagli dei blocchi oltre lo sfrido.',
   plaster:'Superficie di una faccia del muro, meno porte e finestre. Se intonachi due facce, raddoppia la lunghezza o calcola due volte.',
   tiles:'Superficie da rivestire meno le aperture. Il numero di piastrelle è arrotondato per eccesso e include lo sfrido; fughe non conteggiate.'},
  matFormula:'Quantità con sfrido = quantità netta × (1 + sfrido ÷ 100)',
  errMat:'Scrivi misure più grandi di zero e uno sfrido tra 0% e 200%.',
  errOpenings:'Le aperture da sottrarre sono più grandi della superficie totale: controlla lunghezza, altezza e aperture.',
  errTooLarge:'Numeri troppo grandi: il risultato non è più rappresentabile. Controlla le misure.'}},
en:{tab:'Geometry',title:'Geometry and slopes',segConvert:'Convert units',segConvertDesc:'From one unit to another',segGeo:'Geometry and slopes',segGeoDesc:'Measures, areas, volumes, Pythagoras, ramps',segLabel:'Units of measure',
 intro:'Length, area, volume and angle conversions, plus areas, perimeters, volumes, Pythagoras, slopes and site & survey tools. Enter the measurements: the result updates by itself.',
 tools:{conv:'Convert measures',shapes:'Plane shapes',pyth:'Pythagoras',slope:'Slopes',solids:'Volumes',site:'Site & survey'},
 toolDesc:{conv:'Length, area, volume, angles',shapes:'Area and perimeter',pyth:'Find the missing side',slope:'Ramps and roofs',solids:'Common solids',site:'Coordinates, excavation, materials'},
 unit:'Unit of the measurements',area:'Area',perimeter:'Perimeter',volume:'Volume',surface:'Total surface',
 circumference:'Circumference',copy:'Copy result',optional:'optional',
 shapes:{square:'Square',rectangle:'Rectangle',triangle:'Triangle',circle:'Circle',trapezoid:'Trapezoid',parallelogram:'Parallelogram'},
 solids:{box:'Cuboid',cylinder:'Cylinder',prism:'Triangular prism'},
 fields:{side:'Side',width:'Width',height:'Height',base:'Base',sideA:'Side a',sideB:'Side b',sideC:'Side c',
  radius:'Radius',diameter:'Diameter',baseMajor:'Longer base',baseMinor:'Shorter base',legA:'Sloping side 1',legB:'Sloping side 2',
  length:'Length',depth:'Depth'},
 formulas:{square:'Area = side × side · Perimeter = side × 4',
  rectangle:'Area = width × height · Perimeter = 2 × (width + height)',
  triangle:'Area = base × height ÷ 2 · Perimeter = sum of the three sides',
  circle:'Area = π × radius² · Circumference = 2 × π × radius',
  trapezoid:'Area = (longer base + shorter base) × height ÷ 2',
  parallelogram:'Area = base × height · Perimeter = 2 × (base + side)',
  box:'Volume = length × depth × height',
  cylinder:'Volume = π × radius² × height',
  prism:'Volume = (base × height ÷ 2) × length'},
 notes:{triangle:'For the perimeter, also enter the three sides. Without sides you only get the area.',
  trapezoid:'For the perimeter, also enter the two sloping sides. Without them you only get the area.',
  parallelogram:'The height is the distance between the two bases, not the length of the sloping side. For the perimeter, also enter the side.',
  circle:'The radius goes from the centre to the edge. The diameter is twice the radius: enter one of the two.',
  cylinder:'The radius goes from the centre to the edge of the round base. Enter the radius or the diameter.',
  prism:'First work out the area of the triangular base, then multiply it by the length of the prism.'},
 errInvalid:'Enter measurements greater than zero. Use a decimal point, for example 2.5.',
 errTriangle:'These three sides do not close a triangle: each side must be shorter than the sum of the other two. Check the measurements.',
 errInconsistent:'These measurements cannot belong to the same figure (for example a height longer than the sides, or a radius and diameter that do not match). Check the numbers.',
 errTooLargeGeo:'Numbers too large: the result can no longer be represented. Check the measurements.',
 errPythCount:'Enter two sides and leave the one to find empty.',
 errPythLeg:'A leg cannot be as long as the hypotenuse, or longer. The hypotenuse is always the longest side.',
 pythIntro:'In a right triangle, the longest side is called the hypotenuse. Enter two sides and leave the one to find empty.',
 pythA:'Leg a',pythB:'Leg b',pythC:'Hypotenuse c',pythFound:'Side found',
 pythFormula:'a² + b² = c². Example: 3² + 4² = 9 + 16 = 25, so c = 5.',
 pythArea:'Triangle area',
 slopeIntro:'Slope tells you how much you rise as you move forward. 10% means: every 10 metres forward, you rise 1 metre.',
 slopeModes:{rise:'Rise and distance',percent:'Slope and distance',convert:'Percent and degrees'},
 rise:'Rise (how much you go up)',run:'Horizontal distance (how far forward)',
 percent:'Slope (%)',degrees:'Angle (degrees)',
 slopeResult:'Slope',slopeDegrees:'Angle',slopeRise:'Rise',oneIn:'That is 1 in',
 slopeSentence:(p,rise,run)=>`At ${p}% you rise ${rise} for every ${run} forward.`,
 slopeDown:(p,rise,run)=>`At ${p}% you drop ${rise} for every ${run} forward.`,
 slopeFlat:'Zero slope: the path is level.',
 slopeFormula:'Slope % = rise ÷ horizontal distance × 100. The distance is the flat distance, not the distance along the slope.',
 errSlope:'Enter a horizontal distance greater than zero. The rise can also be negative, if you go down.',
 errDegrees:'Enter an angle between −90° and 90°, without reaching 90°: at 90° the slope would be vertical.',
 degToPct:'degrees to percent',pctToDeg:'percent to degrees',
 site:{modes:{points:'Two points',polygon:'Area from coordinates',excavation:'Excavation',materials:'Materials'},
  metres:'Measurements in metres. X points East, Y points North, Z is the elevation.',
  pointA:'Point A',pointB:'Point B',
  plan:'Plan distance',rise:'Rise B − A',slopeDist:'Slope distance',
  azimuth:'Azimuth A → B',
  pointsNote:'Azimuth is measured clockwise from North: North 0°, East 90°, South 180°, West 270°. Slope uses the plan distance, not the slope distance.',
  pointsFormula:'Plan distance = √(ΔX² + ΔY²) · Azimuth = atan2(ΔX, ΔY), clockwise from North',
  errPoints:'Enter all coordinates of both points, in metres. They can also be negative.',
  errSamePoint:'The two points coincide: same X, Y and Z, so there is no distance to work out.',
  polyLabel:'Polygon points, one per line: X Y',
  polyNote:'Enter the points in order around the boundary, one per line with X and Y separated by a space. Closing back to the first point is automatic.',
  polyFormula:'Area by the Gauss (shoelace) formula: half the sum of the crossed coordinate products',
  polyCount:'Points used',hectares:'hectares',
  errPoly:'At least 3 valid points are needed, one per line: X Y, for example “20 15”. Check any badly written lines.',
  errPolyDegenerate:'These points are in a line or close onto a line: the area is zero. Check the coordinates and their order.',errPolyCross:'The points cross over: the boundary cuts itself, so the area makes no sense. Put the points in order along the outline, without crossings.',errVertical:'The two points are one above the other (same X and Y): azimuth and slope are undefined.',
  excLength:'Bottom length (m)',excWidth:'Bottom width (m)',excDepth:'Depth (m)',
  excSlope:'Side slope: widening per side for each 1 m of depth (m)',
  excTop:'Excavation mouth (at the top)',excBottomArea:'Bottom area',excTopArea:'Mouth area',
  excNote:'Assumptions: rectangular plan, flat bottom and the same side slope on every side. Slope 0 means vertical sides; 0.5 widens each side by half a metre for every metre of depth.',
  excFormula:'Volume = depth ÷ 6 × (bottom area + mouth area + 4 × area at mid-depth)',
  errExc:'Enter length, width and depth greater than zero. The side slope can be zero, but not negative.',
  matModes:{concrete:'Concrete',masonry:'Masonry',plaster:'Plaster',tiles:'Tiles'},
  matKind:'Material',matLength:'Length (m)',matWidth:'Width (m)',matHeight:'Height (m)',
  matThickness:'Thickness (m)',matOpenings:'Subtract: doors and windows (m²)',
  matWaste:'Waste (%)',tileWidth:'Tile width (cm)',tileHeight:'Tile height (cm)',
  net:'Net quantity',withWaste:'With waste',tilesCount:'Tiles to buy',
  tilesNet:'without waste',tileArea:'one tile',
  matNote:{concrete:'Slab or pour volume: length × width × thickness. Waste covers losses and an uneven base.',
   masonry:'Wall area minus doors and windows; volume uses the thickness entered. Mortar and block cuts are only covered by the waste allowance.',
   plaster:'Area of one wall face, minus doors and windows. For two faces, double the length or calculate twice.',
   tiles:'Area to tile minus openings. The tile count is rounded up and includes waste; grout joints are not counted.'},
  matFormula:'Quantity with waste = net quantity × (1 + waste ÷ 100)',
  errMat:'Enter measurements greater than zero and waste between 0% and 200%.',
  errOpenings:'The openings to subtract are larger than the total area: check length, height and openings.',
  errTooLarge:'Numbers too large: the result can no longer be represented. Check the measurements.'}}
};
const gT=k=>GT[LANG][k];
const GEO_SHAPE_FIELDS={
 square:[['side','4']],rectangle:[['width','5'],['height','3']],
 triangle:[['base','6'],['height','4'],['sideA','5','opt'],['sideB','5','opt'],['sideC','6','opt']],
 circle:[['radius','2','alt'],['diameter','','alt']],
 trapezoid:[['baseMajor','10'],['baseMinor','6'],['height','4'],['legA','5','opt'],['legB','5','opt']],
 parallelogram:[['base','7'],['height','3'],['side','4','opt']]};
const GEO_SOLID_FIELDS={
 box:[['length','2'],['depth','3'],['height','4']],
 cylinder:[['radius','1','alt'],['diameter','','alt'],['height','3']],
 prism:[['base','6'],['height','4'],['length','10']]};
let GEO={tool:'shapes',shape:'rectangle',solid:'box',unit:'m',vals:{},
 pyth:{a:'3',b:'4',c:''},slopeMode:'rise',
 slope:{rise:'1',run:'10',percent:'10',pctIn:'10',degIn:'45'},
 siteMode:'points',matMode:'concrete',
 site:{ax:'0',ay:'0',az:'10',bx:'30',by:'40',bz:'13',
  poly:'0 0\n20 0\n20 15\n5 15',
  excL:'10',excW:'2',excH:'2',excSlope:'0,5',
  matL:'5',matW:'4',matH:'2,7',matT:'0,2',matOpen:'0',matWaste:'10',
  tileW:'60',tileH:'60'}};
function geoSave(){try{localStorage.setItem('convertitore-geo',JSON.stringify(GEO));}catch(e){}}
function geoVal(scope,key,def){const k=scope+'_'+key;return GEO.vals[k]!==undefined?GEO.vals[k]:def;}
function geoSvg(kind){
 const s='class="geo-shape" viewBox="0 0 320 190" role="img" aria-hidden="true"';
 const dim=(x,y,t)=>`<text class="geo-dim" x="${x}" y="${y}" text-anchor="middle">${t}</text>`;
 const L={side:gT('fields').side.toLowerCase(),width:gT('fields').width.toLowerCase(),base:gT('fields').base.toLowerCase(),major:gT('fields').baseMajor.toLowerCase(),minor:gT('fields').baseMinor.toLowerCase(),length:gT('fields').length.toLowerCase(),run:LANG==='en'?'distance':'distanza',rise:LANG==='en'?'rise':'salita'};
 const art={
 square:`<rect class="geo-fill" x="105" y="35" width="110" height="110"/><path class="geo-line" d="M105 160h110M105 154v12M215 154v12"/>${dim(160,182,L.side)}`,
 rectangle:`<rect class="geo-fill" x="60" y="50" width="200" height="105"/><path class="geo-line" d="M60 170h200M60 164v12M260 164v12M278 50v105M272 50h12M272 155h12"/>${dim(160,186,L.width)}${dim(300,108,'h')}`,
 triangle:`<path class="geo-fill" d="M55 150 160 40 275 150Z"/><path class="geo-dash" d="M160 40v110"/><path class="geo-line" d="M160 138h12v12"/>${dim(165,172,L.base)}${dim(182,100,'h')}`,
 circle:`<circle class="geo-fill" cx="160" cy="95" r="68"/><path class="geo-line" d="M160 95h68"/><circle class="geo-dot" cx="160" cy="95" r="4"/>${dim(194,86,'r')}`,
 trapezoid:`<path class="geo-fill" d="M95 55h130l45 95H50Z"/><path class="geo-dash" d="M95 55v95"/><path class="geo-line" d="M95 138h12v12"/>${dim(160,172,L.major)}${dim(160,44,L.minor)}${dim(76,108,'h')}`,
 parallelogram:`<path class="geo-fill" d="M95 50h170l-45 100H50Z"/><path class="geo-dash" d="M95 50v100"/><path class="geo-line" d="M95 138h12v12"/>${dim(135,172,L.base)}${dim(76,108,'h')}`,
 box:`<path class="geo-fill" d="M75 70h150v85H75Z"/><path class="geo-soft" d="M75 70l45-35h150l-45 35M270 35v85l-45 35"/>${dim(150,176,L.length)}${dim(292,100,'h')}`,
 cylinder:`<path class="geo-fill" d="M95 45v100a65 18 0 0 0 130 0V45"/><ellipse class="geo-soft" cx="160" cy="45" rx="65" ry="18"/><path class="geo-line" d="M160 45h65"/>${dim(192,38,'r')}${dim(248,100,'h')}`,
 prism:`<path class="geo-fill" d="M70 150 130 55l60 95Z"/><path class="geo-soft" d="M130 55l75-25 60 95-75 25M70 150l75 25h120"/>${dim(205,182,L.length)}${dim(130,172,L.base)}`,
 pyth:`<path class="geo-fill" d="M70 150V55l180 95Z"/><path class="geo-line" d="M70 132h18v18"/>${dim(48,108,'a')}${dim(160,174,'b')}${dim(185,82,'c')}`,
 slope:`<path class="geo-fill" d="M45 150h230L45 70Z"/><path class="geo-line" d="M45 150h230M275 150V78"/>${dim(160,174,L.run)}${dim(292,118,L.rise)}`,
 sitePoints:`<path class="geo-line" d="M70 150V35M70 35l-7 12M70 35l7 12"/>${dim(70,24,'N')}<path class="geo-dash" d="M70 150h150V70"/><path class="geo-line" d="M70 150L220 70"/><circle class="geo-dot" cx="70" cy="150" r="6"/><circle class="geo-dot" cx="220" cy="70" r="6"/>${dim(52,168,'A')}${dim(238,64,'B')}${dim(145,168,'ΔX')}${dim(252,112,'ΔY')}`,
 sitePolygon:`<path class="geo-fill" d="M60 150L250 150L250 55L110 55Z"/><circle class="geo-dot" cx="60" cy="150" r="5"/><circle class="geo-dot" cx="250" cy="150" r="5"/><circle class="geo-dot" cx="250" cy="55" r="5"/><circle class="geo-dot" cx="110" cy="55" r="5"/>${dim(155,108,LANG==='en'?'area':'area')}`,
 siteExcavation:`<path class="geo-line" d="M25 45h270"/><path class="geo-fill" d="M60 45h200l-35 100H95Z"/><path class="geo-dash" d="M60 45v100M260 45v100"/>${dim(160,34,LANG==='en'?'mouth':'bocca')}${dim(160,168,LANG==='en'?'bottom':'fondo')}${dim(292,100,'h')}`,
 siteMaterials:`<rect class="geo-fill" x="70" y="40" width="180" height="115"/><path class="geo-line" d="M70 78h180M70 117h180M130 40v115M190 40v115"/>${dim(160,176,LANG==='en'?'quantity + waste':'quantità + sfrido')}`};
 return `<svg ${s}>${art[kind]||art.rectangle}</svg>`;
}
function geoAlt(n,unit,power){
 /* Conversione sensata accanto al risultato: cm²→m², mm²→cm², m²→cm² se piccolo. */
 const conv={mm:['cm',10],cm:['m',100],m:['cm',0.01]};
 const c=conv[unit]; if(!c||!isFinite(n)) return '';
 const v=n/Math.pow(c[1],power);
 if(unit==='m'&&Math.abs(v)<0.01) return '';
 return ` = ${fmt(v)} ${c[0]}${power===2?'²':'³'}`;
}
function geoResultCard(label,value,sub){
 return `<div class="geo-result"><span>${esc(label)}</span><output>${esc(value)}</output>${sub?`<small>${esc(sub)}</small>`:''}</div>`;
}
let geoFieldsKey='';
function renderGeo(){
 const host=$('#units-geo'); if(!host) return;
 $('#geo-title').textContent=gT('title'); $('#geo-intro').textContent=gT('intro');
 document.querySelectorAll('#geo-seg button').forEach(b=>{
  b.querySelector('strong').textContent=gT('tools')[b.dataset.tool];
  b.querySelector('small').textContent=gT('toolDesc')[b.dataset.tool];
  b.setAttribute('aria-pressed',String(b.dataset.tool===GEO.tool));});
 if(GEO.tool!=='conv') placeConverter();
 if(GEO.tool==='conv'){
  /* Convertitore geometrico: lo stesso blocco di conversione (niente
     doppioni) spostato qui, con le sole categorie geometriche. */
  restoreSide('geo'); placeConverter(); renderCats(); renderSelects(); update(); scheduleUnitExtras(); geoSave();
  return;
 }
 $('#geo-unit-label').textContent=gT('unit');
 const unitSel=$('#geo-unit');
 if(unitSel.options.length!==3) unitSel.innerHTML=['mm','cm','m'].map(u=>`<option value="${u}">${u}</option>`).join('');
 unitSel.value=GEO.unit;
 /* Cantiere e rilievo lavora sempre in metri: niente selettore unità,
    così coordinate e quantità non si confondono con cm/mm. */
 const unitField=unitSel.closest('.field'); if(unitField)unitField.hidden=GEO.tool==='site';
 const isShape=GEO.tool==='shapes', isSolid=GEO.tool==='solids', isSite=GEO.tool==='site';
 const chips=$('#geo-chips');
 if(isShape||isSolid||isSite){
  const names=isSite?gT('site').modes:(isShape?gT('shapes'):gT('solids')),
        cur=isSite?GEO.siteMode:(isShape?GEO.shape:GEO.solid);
  chips.hidden=false;
  chips.innerHTML=Object.keys(names).map(k=>`<button type="button" data-geo-kind="${k}" aria-pressed="${k===cur}">${esc(names[k])}</button>`).join('');
 } else chips.hidden=true;
 /* Campi: ricostruiti solo quando cambia strumento/figura/lingua,
    così scrivere in un campo non perde mai il fuoco. */
 const key=[GEO.tool,GEO.shape,GEO.solid,GEO.slopeMode,GEO.siteMode,GEO.matMode,LANG].join('|');
 if(key!==geoFieldsKey){
  geoFieldsKey=key;
  const field=(id,label,value,opt)=>`<div class="field geo-field"><label for="geo-${id}">${esc(label)}${opt?` <span class="geo-opt">(${esc(gT('optional'))})</span>`:''}</label><input id="geo-${id}" data-geo-field="${id}" class="big-in geo-in" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" value="${esc(value)}"></div>`;
  let html='';
  if(isShape||isSolid){
   const kind=isShape?GEO.shape:GEO.solid;
   const defs=(isShape?GEO_SHAPE_FIELDS:GEO_SOLID_FIELDS)[kind];
   html=defs.map(([k,def,flag])=>field(kind+'_'+k,gT('fields')[k],geoVal(kind,k,def),flag==='opt')).join('');
  } else if(GEO.tool==='pyth'){
   html=field('pyth_a',gT('pythA'),GEO.pyth.a)+field('pyth_b',gT('pythB'),GEO.pyth.b)+field('pyth_c',gT('pythC'),GEO.pyth.c);
  } else if(isSite){
   const S=gT('site'), v=GEO.site;
   const sf=(id,label)=>field('site_'+id,label,v[id]);
   html=`<p class="site-unit-note">${esc(S.metres)}</p>`;
   if(GEO.siteMode==='points'){
    html+=`<div class="site-grid site-grid-3">`
      +sf('ax',S.pointA+' · X ('+(LANG==='en'?'East':'Est')+')')+sf('ay',S.pointA+' · Y ('+(LANG==='en'?'North':'Nord')+')')+sf('az',S.pointA+' · Z ('+(LANG==='en'?'elevation':'quota')+')')
      +sf('bx',S.pointB+' · X ('+(LANG==='en'?'East':'Est')+')')+sf('by',S.pointB+' · Y ('+(LANG==='en'?'North':'Nord')+')')+sf('bz',S.pointB+' · Z ('+(LANG==='en'?'elevation':'quota')+')')
      +`</div>`;
   } else if(GEO.siteMode==='polygon'){
    html+=`<div class="field geo-field"><label for="geo-site_poly">${esc(S.polyLabel)}</label><textarea id="geo-site_poly" data-geo-field="site_poly" class="site-poly" rows="6" autocomplete="off" spellcheck="false">${esc(v.poly)}</textarea></div>`;
   } else if(GEO.siteMode==='excavation'){
    html+=`<div class="site-grid">`
      +sf('excL',S.excLength)+sf('excW',S.excWidth)+sf('excH',S.excDepth)+sf('excSlope',S.excSlope)
      +`</div>`;
   } else {
    html+=`<div class="field geo-field"><label for="geo-site-matmode">${esc(S.matKind)}</label><select id="geo-site-matmode">${Object.keys(S.matModes).map(k=>`<option value="${k}"${k===GEO.matMode?' selected':''}>${esc(S.matModes[k])}</option>`).join('')}</select></div><div class="site-grid">`;
    if(GEO.matMode==='concrete') html+=sf('matL',S.matLength)+sf('matW',S.matWidth)+sf('matT',S.matThickness)+sf('matWaste',S.matWaste);
    else if(GEO.matMode==='masonry') html+=sf('matL',S.matLength)+sf('matH',S.matHeight)+sf('matT',S.matThickness)+sf('matOpen',S.matOpenings)+sf('matWaste',S.matWaste);
    else if(GEO.matMode==='plaster') html+=sf('matL',S.matLength)+sf('matH',S.matHeight)+sf('matOpen',S.matOpenings)+sf('matWaste',S.matWaste);
    else html+=sf('matL',S.matLength)+sf('matH',S.matHeight)+sf('matOpen',S.matOpenings)+sf('tileW',S.tileWidth)+sf('tileH',S.tileHeight)+sf('matWaste',S.matWaste);
    html+=`</div>`;
   }
  } else {
   html=`<div class="field geo-field"><label for="geo-slope-mode">${esc(gT('slopeResult'))}</label><select id="geo-slope-mode">${Object.keys(gT('slopeModes')).map(k=>`<option value="${k}"${k===GEO.slopeMode?' selected':''}>${esc(gT('slopeModes')[k])}</option>`).join('')}</select></div>`;
   if(GEO.slopeMode==='rise') html+=field('slope_rise',gT('rise'),GEO.slope.rise)+field('slope_run',gT('run'),GEO.slope.run);
   else if(GEO.slopeMode==='percent') html+=field('slope_percent',gT('percent'),GEO.slope.percent)+field('slope_run',gT('run'),GEO.slope.run);
   else html+=field('slope_pctIn',gT('percent'),GEO.slope.pctIn)+field('slope_degIn',gT('degrees'),GEO.slope.degIn);
  }
  $('#geo-fields').innerHTML=html;
 }
 computeGeo();
}
function geoDims(kind,defs){
 const d={};
 defs.forEach(([k,def])=>{const raw=geoVal(kind,k,def);d[k]=String(raw).trim()===''?undefined:parse(raw);});
 /* Nel parallelepipedo la profondità è la larghezza del solido puro. */
 if(kind==='box') d.width=d.depth;
 return d;
}
function computeGeo(){
 const u=GEO.unit, out=$('#geo-results'), err=$('#geo-error'),
       note=$('#geo-note'), art=$('#geo-art'), formula=$('#geo-formula');
 let cards='', plain='', error='', noteTxt='', artKind='rectangle', formulaTxt='';
 const bad=(msg)=>{error=msg;};
 if(GEO.tool==='shapes'||GEO.tool==='solids'){
  const isShape=GEO.tool==='shapes', kind=isShape?GEO.shape:GEO.solid;
  artKind=kind; formulaTxt=gT('formulas')[kind]; noteTxt=gT('notes')[kind]||'';
  const defs=(isShape?GEO_SHAPE_FIELDS:GEO_SOLID_FIELDS)[kind];
  const r=isShape?CalcolatorePure.planeShape(kind,geoDims(kind,defs))
                 :CalcolatorePure.solidVolume(kind,geoDims(kind,defs));
  if(!r.ok) bad(r.error==='triangle'?gT('errTriangle'):(r.error==='inconsistent'?gT('errInconsistent'):(r.error==='tooLarge'?gT('errTooLargeGeo'):gT('errInvalid'))));
  else if(isShape){
   const name=gT('shapes')[kind];
   cards+=geoResultCard(gT('area'),`${fmt(r.area)} ${u}²`,geoAlt(r.area,u,2).replace(/^ = /,''));
   plain=`${name}: ${gT('area')} ${fmt(r.area)} ${u}²`;
   if(r.perimeter!==null&&r.perimeter!==undefined){
    const lbl=kind==='circle'?gT('circumference'):gT('perimeter');
    cards+=geoResultCard(lbl,`${fmt(r.perimeter)} ${u}`,'');
    plain+=`, ${lbl.toLowerCase()} ${fmt(r.perimeter)} ${u}`;
   }
  } else {
   const name=gT('solids')[kind];
   cards+=geoResultCard(gT('volume'),`${fmt(r.volume)} ${u}³`,geoAlt(r.volume,u,3).replace(/^ = /,''));
   plain=`${name}: ${gT('volume')} ${fmt(r.volume)} ${u}³`;
   if(r.surface){cards+=geoResultCard(gT('surface'),`${fmt(r.surface)} ${u}²`,geoAlt(r.surface,u,2).replace(/^ = /,''));
    plain+=`, ${gT('surface').toLowerCase()} ${fmt(r.surface)} ${u}²`;}
  }
 } else if(GEO.tool==='pyth'){
  artKind='pyth'; formulaTxt=gT('pythFormula'); noteTxt=gT('pythIntro');
  const sides={};['a','b','c'].forEach(k=>{const raw=GEO.pyth[k];sides[k]=String(raw).trim()===''?undefined:parse(raw);});
  const r=CalcolatorePure.pythagoras(sides);
  if(!r.ok) bad(r.error==='leg'?gT('errPythLeg'):(r.error==='tooLarge'?gT('errTooLargeGeo'):gT('errPythCount')));
  else{
   const lbl={a:gT('pythA'),b:gT('pythB'),c:gT('pythC')}[r.found];
   cards+=geoResultCard(`${gT('pythFound')}: ${lbl}`,`${fmt(r[r.found])} ${u}`,'');
   cards+=geoResultCard(gT('pythArea'),`${fmt(r.area)} ${u}²`,geoAlt(r.area,u,2).replace(/^ = /,''));
   cards+=geoResultCard(gT('perimeter'),`${fmt(r.perimeter)} ${u}`,'');
   plain=`${lbl} = ${fmt(r[r.found])} ${u}, ${gT('pythArea').toLowerCase()} ${fmt(r.area)} ${u}²`;
  }
 } else if(GEO.tool==='site'){
  const S=gT('site'), v=GEO.site, P=CalcolatorePure;
  if(GEO.siteMode==='points'){
   artKind='sitePoints'; formulaTxt=S.pointsFormula; noteTxt=S.pointsNote;
   const r=P.surveyPoints(
    {x:parse(v.ax),y:parse(v.ay),z:parse(v.az)},
    {x:parse(v.bx),y:parse(v.by),z:parse(v.bz)});
   if(!r.ok) bad(r.error==='samePoint'?S.errSamePoint:(r.error==='tooLarge'?S.errTooLarge:S.errPoints));
   else{
    cards+=geoResultCard(S.plan,`${fmt(r.plan)} m`,`ΔX ${fmt(r.dx)} m · ΔY ${fmt(r.dy)} m`);
    cards+=geoResultCard(S.rise,`${fmt(r.dz)} m`,'');
    cards+=geoResultCard(S.slopeDist,`${fmt(r.slopeDist)} m`,'');
    if(r.vertical){
     cards+=geoResultCard(gT('slopeResult'),'—',S.errVertical);
     cards+=geoResultCard(S.azimuth,'—','');
     plain=`${S.plan} 0 m, ${S.rise.toLowerCase()} ${fmt(r.dz)} m, ${S.slopeDist.toLowerCase()} ${fmt(r.slopeDist)} m`;
    }else{
     cards+=geoResultCard(gT('slopeResult'),`${fmt(r.percent)}%`,`${fmt(r.degrees)}°`);
     cards+=geoResultCard(S.azimuth,`${fmt(r.azimuth)}°`,'');
     plain=`${S.plan} ${fmt(r.plan)} m, ${S.rise.toLowerCase()} ${fmt(r.dz)} m, ${S.slopeDist.toLowerCase()} ${fmt(r.slopeDist)} m, ${gT('slopeResult').toLowerCase()} ${fmt(r.percent)}% (${fmt(r.degrees)}°), ${S.azimuth.toLowerCase()} ${fmt(r.azimuth)}°`;
    }
   }
  } else if(GEO.siteMode==='polygon'){
   artKind='sitePolygon'; formulaTxt=S.polyFormula; noteTxt=S.polyNote;
   /* Una riga per punto: "X Y" (spazio, tabulazione o punto e virgola).
      Righe vuote ignorate; una riga mal scritta ferma il calcolo con
      un messaggio chiaro, senza rompere il resto dell'app. */
   const lines=String(v.poly||'').split(/\r?\n/).map(t=>t.trim()).filter(Boolean);
   const pts=[]; let lineBad=false;
   lines.forEach(t=>{
    const parts=t.split(/[\s;]+/).filter(Boolean);
    if(parts.length!==2){lineBad=true;return;}
    const x=parse(parts[0]), y=parse(parts[1]);
    if(!isFinite(x)||!isFinite(y)){lineBad=true;return;}
    pts.push({x,y});
   });
   const r=lineBad?{ok:false,error:'invalid'}:P.polygonArea(pts);
   if(!r.ok) bad(r.error==='degenerate'?S.errPolyDegenerate:(r.error==='selfIntersect'?S.errPolyCross:(r.error==='tooLarge'?S.errTooLarge:S.errPoly)));
   else{
    cards+=geoResultCard(gT('area'),`${fmt(r.area)} m²`,
      r.area>=10000?`${fmt(r.area/10000)} ${S.hectares}`:'');
    cards+=geoResultCard(gT('perimeter'),`${fmt(r.perimeter)} m`,'');
    cards+=geoResultCard(S.polyCount,fmt(r.count),'');
    plain=`${gT('area')} ${fmt(r.area)} m², ${gT('perimeter').toLowerCase()} ${fmt(r.perimeter)} m (${r.count} ${LANG==='en'?'points':'punti'})`;
   }
  } else if(GEO.siteMode==='excavation'){
   artKind='siteExcavation'; formulaTxt=S.excFormula; noteTxt=S.excNote;
   const r=P.excavationVolume({length:parse(v.excL),width:parse(v.excW),
    depth:parse(v.excH),slope:parse(v.excSlope)});
   if(!r.ok) bad(r.error==='tooLarge'?S.errTooLarge:S.errExc);
   else{
    cards+=geoResultCard(gT('volume'),`${fmt(r.volume)} m³`,'');
    cards+=geoResultCard(S.excTop,`${fmt(r.topLength)} × ${fmt(r.topWidth)} m`,'');
    cards+=geoResultCard(S.excBottomArea,`${fmt(r.bottomArea)} m²`,'');
    cards+=geoResultCard(S.excTopArea,`${fmt(r.topArea)} m²`,'');
    plain=`${gT('volume')} ${S.modes.excavation.toLowerCase()} ${fmt(r.volume)} m³, ${S.excTop.toLowerCase()} ${fmt(r.topLength)} × ${fmt(r.topWidth)} m`;
   }
  } else {
   artKind='siteMaterials'; formulaTxt=S.matFormula; noteTxt=S.matNote[GEO.matMode];
   const r=P.materialQuantity(GEO.matMode,{
    length:parse(v.matL),width:parse(v.matW),height:parse(v.matH),
    thickness:parse(v.matT),openings:String(v.matOpen).trim()===''?0:parse(v.matOpen),
    waste:String(v.matWaste).trim()===''?0:parse(v.matWaste),
    tileWidthCm:parse(v.tileW),tileHeightCm:parse(v.tileH)});
   if(!r.ok) bad(r.error==='openings'?S.errOpenings:(r.error==='tooLarge'?S.errTooLarge:S.errMat));
   else{
    const un=r.unit==='m3'?'m³':'m²', name=S.matModes[GEO.matMode];
    cards+=geoResultCard(`${name} · ${S.net.toLowerCase()}`,`${fmt(r.net)} ${un}`,'');
    cards+=geoResultCard(`${name} · ${S.withWaste.toLowerCase()}`,`${fmt(r.withWaste)} ${un}`,
      `${S.matWaste.replace(' (%)','')} ${fmt(r.waste)}%`);
    plain=`${name}: ${S.net.toLowerCase()} ${fmt(r.net)} ${un}, ${S.withWaste.toLowerCase()} ${fmt(r.withWaste)} ${un}`;
    if(GEO.matMode==='masonry'){
     cards+=geoResultCard(`${gT('volume')} · ${S.net.toLowerCase()}`,`${fmt(r.volume)} m³`,'');
     cards+=geoResultCard(`${gT('volume')} · ${S.withWaste.toLowerCase()}`,`${fmt(r.volumeWithWaste)} m³`,'');
     plain+=`, ${gT('volume').toLowerCase()} ${fmt(r.volumeWithWaste)} m³ ${S.withWaste.toLowerCase()}`;
    }
    if(GEO.matMode==='tiles'){
     cards+=geoResultCard(S.tilesCount,fmt(r.tiles),
      `${fmt(r.tilesNet)} ${S.tilesNet} · ${S.tileArea} ${fmt(r.tileArea)} m²`);
     plain+=`, ${S.tilesCount.toLowerCase()} ${fmt(r.tiles)}`;
    }
   }
  }
 } else {
  artKind='slope'; formulaTxt=gT('slopeFormula'); noteTxt=gT('slopeIntro');
  if(GEO.slopeMode==='convert'){
   const pct=parse(GEO.slope.pctIn), deg=parse(GEO.slope.degIn);
   const d1=CalcolatorePure.percentToDegrees(pct), p2=CalcolatorePure.degreesToPercent(deg);
   if(!isFinite(d1)||!isFinite(p2)) bad(gT('errDegrees'));
   else{
    cards+=geoResultCard(`${fmt(pct)}% ${gT('pctToDeg')}`,`${fmt(d1)}°`,'');
    cards+=geoResultCard(`${fmt(deg)}° ${gT('degToPct')}`,`${fmt(p2)}%`,'');
    plain=`${fmt(pct)}% = ${fmt(d1)}°, ${fmt(deg)}° = ${fmt(p2)}%`;
   }
  } else {
   const run=parse(GEO.slope.run);
   const r=GEO.slopeMode==='rise'
     ?CalcolatorePure.slopeFromRiseRun(parse(GEO.slope.rise),run)
     :CalcolatorePure.slopeFromPercent(parse(GEO.slope.percent),run);
   if(!r.ok) bad(r.error==='tooLarge'?gT('errTooLargeGeo'):gT('errSlope'));
   else{
    cards+=geoResultCard(gT('slopeResult'),`${fmt(r.percent)}%`,
      r.oneIn?`${gT('oneIn')} ${fmt(r.oneIn)}`:'');
    cards+=geoResultCard(gT('slopeDegrees'),`${fmt(r.degrees)}°`,'');
    if(GEO.slopeMode==='percent') cards+=geoResultCard(gT('slopeRise'),`${fmt(r.rise)} ${u}`,'');
    const sentence=r.percent===0?gT('slopeFlat')
      :(r.percent>0?gT('slopeSentence'):gT('slopeDown'))(fmt(Math.abs(r.percent)),`${fmt(Math.abs(r.rise))} ${u}`,`${fmt(r.run)} ${u}`);
    noteTxt=gT('slopeIntro')+' '+sentence;
    plain=`${gT('slopeResult')} ${fmt(r.percent)}% = ${fmt(r.degrees)}°`;
   }
  }
 }
 art.innerHTML=geoSvg(artKind);
 formula.textContent=formulaTxt;
 note.textContent=noteTxt; if(note.parentElement)note.parentElement.hidden=!noteTxt;
 err.hidden=!error; err.textContent=error;
 out.classList.toggle('site-results',GEO.tool==='site');
 out.innerHTML=error?'':cards;
 const copyBtn=$('#geo-copy');
 copyBtn.textContent=gT('copy'); copyBtn.disabled=!!error||!plain;
 copyBtn.dataset.plain=plain;
 geoSave();
}
function initGeo(){
 $('#geo-seg').addEventListener('click',e=>{
  const b=e.target.closest('button[data-tool]'); if(!b)return;
  GEO.tool=b.dataset.tool; renderGeo();});
 $('#geo-chips').addEventListener('click',e=>{
  const b=e.target.closest('button[data-geo-kind]'); if(!b)return;
  if(GEO.tool==='shapes') GEO.shape=b.dataset.geoKind; else if(GEO.tool==='site') GEO.siteMode=b.dataset.geoKind; else GEO.solid=b.dataset.geoKind;
  renderGeo();});
 $('#geo-unit').addEventListener('change',e=>{GEO.unit=e.target.value;computeGeo();});
 $('#geo-fields').addEventListener('input',e=>{
  const id=e.target.dataset.geoField; if(!id)return;
  if(id.startsWith('pyth_')) GEO.pyth[id.slice(5)]=e.target.value;
  else if(id.startsWith('slope_')) GEO.slope[id.slice(6)]=e.target.value;
  else if(id.startsWith('site_')) GEO.site[id.slice(5)]=e.target.value;
  else GEO.vals[id]=e.target.value;
  computeGeo();});
 $('#geo-fields').addEventListener('change',e=>{
  if(e.target.id==='geo-slope-mode'){GEO.slopeMode=e.target.value;renderGeo();}
  if(e.target.id==='geo-site-matmode'){GEO.matMode=e.target.value;renderGeo();}});
 $('#geo-copy').addEventListener('click',e=>copyText(e.currentTarget.dataset.plain||'',$('#geo-copy-status')));
}

let curOpened=false;
let UNITS_TOOL='convert';
/* Stato del convertitore ricordato per lato: passando da Converti a
   Geometria (e ritorno) ritrovi la categoria che avevi lasciato. */
const sideSnap={convert:null,geo:null};
function snapSide(side){
  if((side==='geo')===isGeoCat(S.ci)) sideSnap[side]={ci:S.ci,fi:S.fi,ti:S.ti,v:S.v};
}
function restoreSide(side){
  if((side==='geo')===isGeoCat(S.ci)) return;
  const snap=sideSnap[side];
  if(snap&&CATS[snap.ci]&&(side==='geo')===isGeoCat(snap.ci)){S={ci:snap.ci,fi:snap.fi,ti:snap.ti,v:snap.v};return;}
  const ci=CATS.findIndex(c=>c.name===(side==='geo'?'Area':'Massa'));
  S={ci:ci,fi:CATS[ci].def[0],ti:CATS[ci].def[1],v:side==='geo'?'1':'70'};
}
/* Il blocco convertitore è uno solo: nel lato Geometria, strumento
   "Converti misure", si sposta dentro il lato geometria; altrimenti
   torna a casa nel lato Converti. Stato, cronologia e preferiti
   restano gli stessi, senza doppioni di codice o di interfaccia. */
function placeConverter(){
  const conv=document.querySelector('#units-convert'),geo=document.querySelector('#units-geo'),
        host=document.querySelector('#geo-conv-host'),cols=document.querySelector('#geo-columns');
  if(!conv||!geo||!host) return;
  const inGeo=UNITS_TOOL==='geo'&&GEO.tool==='conv';
  if(inGeo){host.appendChild(conv);host.hidden=false;if(cols)cols.hidden=true;conv.hidden=false;}
  else{
    if(conv.parentNode!==geo.parentNode) geo.parentNode.insertBefore(conv,geo);
    host.hidden=true;if(cols)cols.hidden=false;
    conv.hidden=UNITS_TOOL!=='convert';
  }
  geo.hidden=UNITS_TOOL!=='geo';
}
function setUnitsTool(t){
  const target=(t==='geo')?'geo':'convert';
  if(target!==UNITS_TOOL) snapSide(UNITS_TOOL);
  UNITS_TOOL=target;
  try{localStorage.setItem('convertitore-units-tool',UNITS_TOOL);}catch(e){}
  if(UNITS_TOOL==='convert'||GEO.tool==='conv') restoreSide(UNITS_TOOL);
  placeConverter();
  document.querySelectorAll('#units-seg button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.utool===UNITS_TOOL)));
  if(UNITS_TOOL==='geo') renderGeo();
  else if(unitsInitialized){renderCats();renderSelects();update();scheduleUnitExtras();}
  if(typeof _unitsToolRendered!=='undefined') _unitsToolRendered=UNITS_TOOL+'/'+GEO.tool;
}
let _curRendered=false,_scaleRendered=false,_unitsToolRendered=null;
function setMode(m){
  if(m==='geo'){UNITS_TOOL='geo';m='units';}
  MODE=m;
  haptic(15);
  try{localStorage.setItem('convertitore-mode',m);}catch(e){}
  ['units','cur','scale','graph','static'].forEach(k=>{document.querySelector('#mode-'+k).hidden=(k!==m);});
  document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===m)));
  const activeTab=document.querySelector('#tabs button[data-mode="'+m+'"]');
  if(activeTab){const tabsEl=document.querySelector('#tabs');
    if(tabsEl.scrollTo&&(activeTab.offsetLeft<tabsEl.scrollLeft||activeTab.offsetLeft+activeTab.clientWidth>tabsEl.scrollLeft+tabsEl.clientWidth))
      tabsEl.scrollTo({left:Math.max(0,activeTab.offsetLeft-(tabsEl.clientWidth-activeTab.clientWidth)/2)});}
  /* Il disegno pesante della sezione parte al frame dopo: la sezione
     appare subito e l'animazione di ingresso non perde frame. */
  requestAnimationFrame(()=>{ if(MODE!==m) return;
    if(m==='units'){
      /* v2.3.3: se il lato (Converti/Geometria) è già disegnato così,
         non ridisegnarlo a ogni ritorno sulla sezione. */
      if(!unitsInitialized||_unitsToolRendered!==UNITS_TOOL+'/'+GEO.tool){initUnits();setUnitsTool(UNITS_TOOL);_unitsToolRendered=UNITS_TOOL+'/'+GEO.tool;}
      else scheduleUnitExtras();
    }
    if(m==='cur'){curOpened=true;
      if(!_curRendered){renderCurSelects();renderCur();_curRendered=true;}
      /* Refresh tassi a browser libero: non deve ridisegnare la sezione
         mentre l'animazione di ingresso è in corso. */
      if(window.requestIdleCallback)requestIdleCallback(()=>{if(MODE==='cur')refreshRates(false);},{timeout:1500});
      else refreshRates(false);}
    if(m==='scale'&&!_scaleRendered){scFill();renderScale();_scaleRendered=true;}
  });
  if(m==='graph') loadGraph().then(()=>{if(typeof drawGraph==='function')requestAnimationFrame(()=>drawGraph(true));}).catch(()=>{});
  if(m==='static') loadStatic().then(()=>{if(typeof calculateStatic==='function')requestAnimationFrame(()=>calculateStatic());}).catch(()=>{});
}
/* --- Lazy-load: studio di funzione e calcoli statici si caricano solo
   quando si apre la loro scheda (o da Spotlight). I file sono pre-cached
   dal service worker, quindi funziona anche offline. --- */
function loadScript(src){return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.async=true;s.onload=()=>resolve();s.onerror=()=>reject(new Error('Impossibile caricare '+src));document.head.appendChild(s);});}
let graphLoading=null,staticLoading=null;
function loadGraph(){if(typeof drawGraph==='function')return Promise.resolve();if(!graphLoading)graphLoading=loadScript('./graph.js').catch(e=>{graphLoading=null;throw e;});return graphLoading;}
function loadStatic(){if(typeof calculateStatic==='function')return Promise.resolve();if(!staticLoading)staticLoading=loadScript('./lib/static-core.js').then(()=>loadScript('./static-analysis.js')).catch(e=>{staticLoading=null;throw e;});return staticLoading;}
/* Esempi iniziali diversi per dispositivo: un seme casuale salvato solo
   su questo dispositivo sceglie gli esempi di partenza (valore unità,
   coppia valute, misura in scala, figura geometria). Vale solo se non
   ci sono misure salvate: quelle dell'utente non vengono mai toccate.
   I calcoli non cambiano: stesso input, stesso risultato, per tutti. */
function deviceSeed(){
  try{
    let s=localStorage.getItem('convertitore-seed');
    if(!s){s=String(Math.floor(Math.random()*1e9));localStorage.setItem('convertitore-seed',s);}
    return parseInt(s,10)||0;
  }catch(e){return 0;}
}
function seedPick(seed,salt,n){
  let h=seed^salt; h=Math.imul(h^(h>>>15),2246822519); h^=h>>>13;
  return Math.abs(h)%n;
}
function applySeedExamples(){
  const seed=deviceSeed(); if(!seed) return;
  const has=k=>{try{return localStorage.getItem(k)!==null;}catch(e){return true;}};
  if(!has('convertitore-unita')){
    const ex=[['Massa','70'],['Temperatura','25'],['Velocità','90'],['Tempo','2'],['Energia','2'],['Pressione','101'],['Dati','500'],['Forza','500']];
    const [cat,v]=ex[seedPick(seed,11,ex.length)];
    const ci=CATS.findIndex(c=>c.name===cat);
    if(ci>=0){S.ci=ci;S.fi=CATS[ci].def[0];S.ti=CATS[ci].def[1];S.v=v;}
  }
  if(!has('convertitore-cur')){
    const pairs=[['EUR','USD','100'],['EUR','GBP','50'],['EUR','CHF','200'],['USD','EUR','75'],['EUR','JPY','150'],['GBP','EUR','80']];
    const [f,t,amt]=pairs[seedPick(seed,23,pairs.length)];
    C={a:amt,f:f,t:t};
  }
  if(!has('convertitore-scale')){
    const ex=[['r:50','3.2'],['r:100','4.5'],['r:20','6'],['r:200','2.8'],['r:50','7.4'],['r:100','1.9']];
    const [s1,v]=ex[seedPick(seed,37,ex.length)];
    SCS.s1=s1;SCS.v=v;
  }
  if(!has('convertitore-geo')){
    const shapes=['rectangle','circle','triangle','square','trapezoid','parallelogram'];
    GEO.shape=shapes[seedPick(seed,53,shapes.length)];
    const dims=[['5','3'],['8','4'],['6','2.5'],['12','7'],['4','4'],['9','3.5']];
    const [w,h]=dims[seedPick(seed,71,dims.length)];
    GEO.vals={rectangle_width:w,rectangle_height:h,square_side:w,triangle_base:w,triangle_height:h,circle_radius:h,trapezoid_baseMajor:w,trapezoid_baseMinor:h,trapezoid_height:h,parallelogram_base:w,parallelogram_height:h};
    const slopes=[['1','10'],['2','10'],['1.5','12'],['3','20'],['0.8','8']];
    const [rise,run]=slopes[seedPick(seed,97,slopes.length)];
    GEO.slope.rise=rise;GEO.slope.run=run;
    /* Esempio Cantiere e rilievo diverso per persona, come il resto:
       stesso calcolo per tutti a parità di numeri inseriti. */
    const siteEx=[
      {bx:'30',by:'40',bz:'13',poly:'0 0\n20 0\n20 15\n5 15',excL:'10',excW:'2',excH:'2'},
      {bx:'12',by:'16',bz:'11,5',poly:'0 0\n12 0\n12 9\n0 9',excL:'8',excW:'1,5',excH:'1,8'},
      {bx:'-18',by:'24',bz:'8',poly:'0 0\n15 0\n18 10\n4 12',excL:'6',excW:'3',excH:'1,5'},
      {bx:'45',by:'-20',bz:'12',poly:'0 0\n25 0\n25 18\n8 18',excL:'12',excW:'2,5',excH:'2,5'}];
    Object.assign(GEO.site,siteEx[seedPick(seed,113,siteEx.length)]);
  }
}
function loadExtras(){
  try{const r=JSON.parse(localStorage.getItem('convertitore-rates')||'null');if(r&&r.rates&&typeof r.rates==='object'&&Number.isFinite(r.ts)&&r.ts>RATES_SNAP.ts&&Object.values(r.rates).every(v=>Number.isFinite(v)&&v>0)&&r.rates.EUR&&r.rates.USD){if(!Number.isFinite(r.next)||r.next>Date.now()+7*864e5)r.next=0;RATES=r;RSRC='saved';}}catch(e){}
  try{const c=JSON.parse(localStorage.getItem('convertitore-cur')||'null');if(c&&typeof c.a==='string'&&RATES.rates[c.f]&&RATES.rates[c.t])C=c;}catch(e){}
  try{const pairs=JSON.parse(localStorage.getItem('convertitore-cur-pairs')||'null');if(pairs){CUR_PAIRS.favorites=Array.isArray(pairs.favorites)?pairs.favorites.filter(k=>/^[A-Z]{3,4}:[A-Z]{3,4}$/.test(k)).slice(0,12):[];CUR_PAIRS.recent=Array.isArray(pairs.recent)?pairs.recent.filter(k=>/^[A-Z]{3,4}:[A-Z]{3,4}$/.test(k)).slice(0,5):[];}}catch(e){}
  try{const sc=JSON.parse(localStorage.getItem('convertitore-scale')||'null');if(sc&&typeof sc==='object'){const strKeys=['v','su','ru','s1','s2','fw','fh','fm','batch'];const clean={};if(['cal','r2d','d2r','s2s','fit'].includes(sc.m))clean.m=sc.m;strKeys.forEach(k=>{if(typeof sc[k]==='string')clean[k]=sc[k];});if(['auto','portrait','landscape'].includes(sc.fo))clean.fo=sc.fo;if(typeof sc.ff==='string')clean.ff=sc.ff;SCS=Object.assign(SCS,clean);}}catch(e){}
  try{const g=JSON.parse(localStorage.getItem('convertitore-geo')||'null');if(g&&typeof g==='object'){if(['conv','shapes','pyth','slope','solids','site'].includes(g.tool))GEO.tool=g.tool;if(GEO_SHAPE_FIELDS[g.shape])GEO.shape=g.shape;if(GEO_SOLID_FIELDS[g.solid])GEO.solid=g.solid;if(['mm','cm','m'].includes(g.unit))GEO.unit=g.unit;if(g.vals&&typeof g.vals==='object'){Object.keys(g.vals).forEach(k=>{if(g.vals[k]&&typeof g.vals[k]==='object'){const o={};Object.keys(g.vals[k]).forEach(f=>{if(typeof g.vals[k][f]==='string')o[f]=g.vals[k][f];});GEO.vals[k]=o;}});}if(g.pyth&&typeof g.pyth==='object'){['a','b','c'].forEach(k=>{if(typeof g.pyth[k]==='string')GEO.pyth[k]=g.pyth[k];});}if(['rise','percent','convert'].includes(g.slopeMode))GEO.slopeMode=g.slopeMode;if(g.slope&&typeof g.slope==='object'){['rise','run','percent','deg','ratio'].forEach(k=>{if(typeof g.slope[k]==='string')GEO.slope[k]=g.slope[k];});}if(['points','polygon','excavation','materials'].includes(g.siteMode))GEO.siteMode=g.siteMode;if(['concrete','masonry','plaster','tiles'].includes(g.matMode))GEO.matMode=g.matMode;if(g.site&&typeof g.site==='object'){Object.keys(GEO.site).forEach(k=>{if(typeof g.site[k]==='string')GEO.site[k]=g.site[k];});}}}catch(e){}
  try{const ut=localStorage.getItem('convertitore-units-tool');if(ut==='geo'||ut==='convert')UNITS_TOOL=ut;}catch(e){}
  try{const mo=localStorage.getItem('convertitore-mode');if(mo==='geo'){MODE='units';UNITS_TOOL='geo';}else if(mo==='units'||mo==='cur'||mo==='scale'||mo==='graph'||mo==='static')MODE=mo;}catch(e){}
  /* Categoria geometrica salvata ma lato Converti: si atterra nel lato
     Geometria, strumento "Converti misure", senza perdere la misura. */
  try{if(localStorage.getItem('convertitore-unita')!==null&&isGeoCat(S.ci)&&UNITS_TOOL==='convert'){UNITS_TOOL='geo';GEO.tool='conv';}}catch(e){}
}
const SUN_I=`<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><circle cx='12' cy='12' r='4'/><path d='M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4'/></svg>`;
const MOON_I=`<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z'/></svg>`;
function effTheme(){const t=document.documentElement.getAttribute('data-theme');if(t==='light'||t==='dark')return t;return(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light';}
function applyTheme(){const t=effTheme(),b=document.querySelector('#theme');const meta=document.querySelector('#meta-theme-color');if(meta)meta.setAttribute('content',t==='dark'?'#000000':'#F5F5F7');if(!b)return;b.innerHTML=t==='dark'?SUN_I:MOON_I;const l=t==='dark'?T2('thL'):T2('thD');b.setAttribute('aria-label',l);b.title=l;}
/* Tema: all'avvio segue il sistema (script in head, prima del paint).
   Il pulsante cambia manualmente solo per questa sessione: la scelta non
   viene salvata, così al prossimo avvio vale di nuovo il sistema. Se il
   sistema cambia tema mentre l'app è aperta e l'utente non ha forzato
   manualmente in questa sessione, l'app lo segue in tempo reale. */
let themeManual=false;
document.querySelector('#theme').addEventListener('click',()=>{themeManual=true;const n=effTheme()==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',n);document.documentElement.style.colorScheme=n;applyTheme();if(typeof drawGraph==='function')drawGraph(true);});
try{window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',e=>{if(themeManual)return;const n=e.matches?'dark':'light';document.documentElement.setAttribute('data-theme',n);document.documentElement.style.colorScheme=n;applyTheme();if(typeof drawGraph==='function')drawGraph(true);});}catch(e){}
(function(){const ex=document.querySelector('#expl');try{if(localStorage.getItem('convertitore-expl')==='0')ex.open=false;}catch(e){}ex.addEventListener('toggle',()=>{try{localStorage.setItem('convertitore-expl',ex.open?'1':'0');}catch(e){}});})();
document.querySelector('#tabs').addEventListener('click',e=>{const b=e.target.closest('button[data-mode]');if(b)setMode(b.dataset.mode);});
document.querySelector('#units-seg').addEventListener('click',e=>{const b=e.target.closest('button[data-utool]');if(b){haptic(15);setUnitsTool(b.dataset.utool);}});
$('#ca').addEventListener('input',e=>{C.a=e.target.value;renderCur();});
$('#cf').addEventListener('change',e=>{C.f=e.target.value;savePairHistory();renderCur();});
$('#ct').addEventListener('change',e=>{C.t=e.target.value;savePairHistory();renderCur();});
$('#cswap').addEventListener('click',e=>{[C.f,C.t]=[C.t,C.f];savePairHistory();renderCur();animateSwap(e.currentTarget);});
$('#cflt').addEventListener('input',renderCur);
$('#clist').addEventListener('click',e=>{const b=e.target.closest('button[data-c]');if(!b)return;const swapped=b.dataset.c===C.f; if(swapped){[C.f,C.t]=[C.t,C.f];}else{C.t=b.dataset.c;}savePairHistory();renderCur();if(swapped)animateSwap($('#cswap'));});
$('#cref').addEventListener('click',()=>refreshRates(true));
$('#ccopy').addEventListener('click',()=>copyText($('#cres').dataset.plain,$('#ccs')));
$('#sseg').addEventListener('click',e=>{
  const b=e.target.closest('button[data-m]'); if(!b||b.dataset.m===SCS.m) return;
  const prev=SCS.m; SCS.m=b.dataset.m;
  if(SCS.m==='cal'||SCS.m==='fit'){renderScale();return;}
  const d={d2r:['3.2','cm','m'],r2d:['1.6','m','cm'],s2s:['5','cm','cm']}[SCS.m];
  if(LANG==='it') d[0]=d[0].replace('.',',');
  SCS.v=d[0]; SCS.su=d[1]; SCS.ru=d[2];
  if(SCS.m==='s2s'){SCS.s1='r:100';SCS.s2='r:50';} else if(prev==='s2s'||prev==='cal'||prev==='fit'){SCS.s1='r:50';}
  scFill(); renderScale();
});
$('#s-cal-draw').addEventListener('input',e=>{SCS.calDraw=e.target.value;renderScaleCalibration();});
$('#s-cal-real').addEventListener('input',e=>{SCS.calReal=e.target.value;renderScaleCalibration();});
$('#s-cal-draw-u').addEventListener('change',e=>{SCS.calDrawU=e.target.value;renderScaleCalibration();});
$('#s-cal-real-u').addEventListener('change',e=>{SCS.calRealU=e.target.value;renderScaleCalibration();});
$('#s-cal-apply').addEventListener('click',()=>{const du=scU().find(u=>u.id===SCS.calDrawU),ru=scU().find(u=>u.id===SCS.calRealU),n=parse(SCS.calReal)*ru.f/(parse(SCS.calDraw)*du.f);if(!(isFinite(n)&&n>0))return;SCS.m='d2r';SCS.s1='c';SCS.n1=String(n);SCS.v=SCS.calDraw;SCS.su=SCS.calDrawU;SCS.ru=SCS.calRealU;scFill();renderScale();});
[['#s-fit-w','fitW'],['#s-fit-h','fitH'],['#s-fit-margin','fitMargin'],['#s-fit-titleblock','fitTitleBlock']].forEach(([sel,k])=>$(sel).addEventListener('input',e=>{SCS[k]=e.target.value;renderScaleFit();}));
[['#s-fit-u','fitU'],['#s-fit-paper','fitPaper'],['#s-fit-orient','fitOrient']].forEach(([sel,k])=>$(sel).addEventListener('change',e=>{SCS[k]=e.target.value;renderScaleFit();}));
$('#s-fit-apply').addEventListener('click',()=>{
  const r=fitResult(); if(!r.ok) return;
  if(r.fits&&r.scale.kind==='enl') SCS.s1='e:'+r.scale.n;
  else if(r.fits&&SC_RED.includes(r.scale.n)) SCS.s1='r:'+r.scale.n;
  else {SCS.s1='c'; SCS.n1=String(r.fits?r.scale.n:Math.ceil(r.customDenominator));}
  SCS.m='r2d'; SCS.v=SCS.fitW; SCS.su=SCS.fitU; SCS.ru='cm';
  scFill(); renderScale();
});
$('#s-batch-run').addEventListener('click',runScaleBatch);
$('#s-batch-copy-btn').addEventListener('click',()=>copyText($('#s-batch-result').textContent,$('#s-batch-copy-status')));
$('#sc1').addEventListener('change',e=>{SCS.s1=e.target.value;renderScale();});
$('#sc2').addEventListener('change',e=>{SCS.s2=e.target.value;renderScale();});
$('#su').addEventListener('change',e=>{SCS.su=e.target.value;renderScale();});
$('#sru').addEventListener('change',e=>{SCS.ru=e.target.value;renderScale();});
$('#sv').addEventListener('input',e=>{SCS.v=e.target.value;renderScale();});
$('#sc1n').addEventListener('input',e=>{SCS.n1=e.target.value;renderScale();});
$('#sc2n').addEventListener('input',e=>{SCS.n2=e.target.value;renderScale();});

function pulseSelection(el){
  if(!el||!el.isConnected||typeof el.animate!=='function')return;
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  el.getAnimations().filter(a=>a.id==='sel-pop').forEach(a=>a.cancel());
  const a=el.animate([{transform:'scale(.985)'},{transform:'scale(1.015)',offset:.45},{transform:'scale(1)'}],
    {duration:220,easing:'cubic-bezier(.3,.9,.3,1)'});
  a.id='sel-pop';
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button[aria-pressed],button[aria-current]');
  if(!b)return;
  const group=b.closest('#tabs,#cats,.lang,#sseg,#geo-seg,.geo-chips,.cchips,.rows');
  requestAnimationFrame(()=>pulseSelection(group?.querySelector('[aria-pressed="true"],[aria-current="true"]')||b));
});
document.addEventListener('change',e=>{if(e.target.matches('select'))pulseSelection(e.target);});

function applyLang(){
  document.documentElement.lang=LANG;
  document.title=T('h1');
  const set=(sel,t)=>{const e=document.querySelector(sel); if(e) e.textContent=t;};
  const attr=(sel,a,v)=>{const e=document.querySelector(sel); if(e) e.setAttribute(a,v);};
  set('#app-title',T('h1')); set('#creator-label',T('credit')); set('label[for=q]',T('search')); attr('#q','placeholder',T('ph'));
  attr('#cats','aria-label',T('cats')); attr('#scene','aria-label',T('scene')); attr('.conv','aria-label',T('conv'));
  set('label[for=v]',T('from')); set('#olbl',T('to')); attr('#sf','aria-label',T('fromU')); attr('#st','aria-label',T('toU'));
  attr('#swap','aria-label',T('swap')); set('#copy',T('copy')); attr('#info','aria-label',T('infoLbl'));
  set('.hint',T('hint')); 
  document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.l===LANG)));
}
function setLang(l){
  LANG=l;
  try{localStorage.setItem('convertitore-lang',l);}catch(e){}
  applyLang(); applyLang2(); if(typeof graphTranslate==='function')graphTranslate(); if(typeof renderUnitHistory==='function'){unitHistRendered='';renderUnitHistory();}
  if(unitsInitialized){renderCats();renderSelects();update();if(MODE==='units')scheduleUnitExtras();}
  _curRendered=false;_scaleRendered=false;_unitsToolRendered=null;_infoKey='';_sceneKey='';_experKey='';_calcKey='';
  if(MODE==='cur'){renderCurSelects();renderCur();_curRendered=true;}
  if(MODE==='scale'){scFill();renderScale();_scaleRendered=true;}
  if(MODE==='units'&&UNITS_TOOL==='geo'){geoFieldsKey='';renderGeo();}
}
document.querySelector('.lang').addEventListener('click',e=>{
  const b=e.target.closest('button[data-l]');
  if(b&&b.dataset.l!==LANG) setLang(b.dataset.l);
});
let L0=null;
try{L0=localStorage.getItem('convertitore-lang');}catch(e){}
if(L0!=='it'&&L0!=='en') L0=((navigator.language||'it').toLowerCase().indexOf('it')===0)?'it':'en';
if('IntersectionObserver' in window){
  document.body.classList.add('motion-observer');
  const motionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
    const box=entry.target,svg=box.querySelector('svg');
    box.classList.toggle('motion-visible',entry.isIntersecting);
    if(svg&&svg.pauseAnimations){
      const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
      if(entry.isIntersecting&&!reduce)svg.unpauseAnimations();else svg.pauseAnimations();
    }
  }),{rootMargin:'80px'});
  ['#scene','#exper'].forEach(sel=>motionObserver.observe(document.querySelector(sel)));
}
// Toast & Haptics
let toastTimer=null;
function showToast(msg){
 const t=document.getElementById('toast');if(!t)return;
 t.textContent=msg;t.classList.add('show');
 if(toastTimer)clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>{t.classList.remove('show');},2600);
}
function haptic(ms=12){try{if(navigator.vibrate&&(!navigator.userActivation||navigator.userActivation.hasBeenActive))navigator.vibrate(ms);}catch(e){}}

// Deep Linking / URL State
function getShareURL(){
 const u=new URL(window.location.href);u.search='';u.searchParams.set('m',MODE);
 if(MODE==='units'&&UNITS_TOOL==='geo'){
  u.searchParams.set('ut','geo');u.searchParams.set('gt',GEO.tool);u.searchParams.set('gs',GEO.tool==='solids'?GEO.solid:GEO.shape);
  if(GEO.tool==='conv'&&CATS[S.ci]){u.searchParams.set('cat',CATS[S.ci].name);const v=document.querySelector('#v')?.value;if(v)u.searchParams.set('v',v);const sf=document.querySelector('#sf')?.value;if(sf)u.searchParams.set('sf',sf);const st=document.querySelector('#st')?.value;if(st)u.searchParams.set('st',st);}
 }else if(MODE==='units'){
  const cat=CATS[S.ci];if(cat)u.searchParams.set('cat',cat.name);
  const v=document.querySelector('#v')?.value;if(v)u.searchParams.set('v',v);
  const sf=document.querySelector('#sf')?.value;if(sf)u.searchParams.set('sf',sf);
  const st=document.querySelector('#st')?.value;if(st)u.searchParams.set('st',st);
 }else if(MODE==='cur'){
  if(C.a)u.searchParams.set('a',C.a);if(C.f)u.searchParams.set('f',C.f);if(C.t)u.searchParams.set('t',C.t);
 }else if(MODE==='scale'){
  u.searchParams.set('sm',SCS.m||'d2r');if(SCS.v)u.searchParams.set('v',SCS.v);
  if(SCS.s1)u.searchParams.set('s1',SCS.s1);if(SCS.s2)u.searchParams.set('s2',SCS.s2);
 }else if(MODE==='graph'){
  const fn=document.querySelector('#g-fn')?.value;if(fn)u.searchParams.set('fn',fn);
  const xmin=document.querySelector('#g-xmin')?.value;if(xmin)u.searchParams.set('xmin',xmin);
  const xmax=document.querySelector('#g-xmax')?.value;if(xmax)u.searchParams.set('xmax',xmax);
 }else if(MODE==='static'){
  const sch=document.querySelector('#st-scheme')?.value;if(sch)u.searchParams.set('sch',sch);
  const L=document.querySelector('#st-length')?.value;if(L)u.searchParams.set('L',L);
 }
 return u.toString();
}
function applyURLParams(){
 try{
  const p=new URLSearchParams(window.location.search),m=p.get('m');
  if(!m)return;
  if(m==='geo'){MODE='units';UNITS_TOOL='geo';}else if(['units','cur','scale','graph','static'].includes(m))MODE=m;
  if(m==='units'&&p.get('ut')==='geo'){UNITS_TOOL='geo';
   if(['conv','shapes','pyth','slope','solids','site'].includes(p.get('gt')))GEO.tool=p.get('gt');
   if(GEO_SHAPE_FIELDS[p.get('gs')])GEO.shape=p.get('gs');
   if(GEO_SOLID_FIELDS[p.get('gs')])GEO.solid=p.get('gs');
   if(p.has('cat')){const ci=CATS.findIndex(c=>c.name===p.get('cat'));if(ci>=0&&isGeoCat(ci)){const cat=CATS[ci],fi=p.has('sf')?Number(p.get('sf')):cat.def[0],ti=p.has('st')?Number(p.get('st')):cat.def[1];setCat(ci,Number.isInteger(fi)&&cat.units[fi]?fi:cat.def[0],Number.isInteger(ti)&&cat.units[ti]?ti:cat.def[1]);if(p.has('v')){S.v=p.get('v');const input=document.querySelector('#v');if(input)input.value=S.v;update();}}}
  }else if(m==='units'){
   const ci=p.has('cat')?CATS.findIndex(c=>c.name===p.get('cat')):S.ci;
   if(ci>=0&&ci<CATS.length){const cat=CATS[ci],fi=p.has('sf')?Number(p.get('sf')):cat.def[0],ti=p.has('st')?Number(p.get('st')):cat.def[1];setCat(ci,Number.isInteger(fi)&&cat.units[fi]?fi:cat.def[0],Number.isInteger(ti)&&cat.units[ti]?ti:cat.def[1]);}
   if(p.has('v')){S.v=p.get('v');const input=document.querySelector('#v');if(input)input.value=S.v;update();}
  }else if(m==='geo'){
   if(['conv','shapes','pyth','slope','solids','site'].includes(p.get('gt')))GEO.tool=p.get('gt');
   if(GEO_SHAPE_FIELDS[p.get('gs')])GEO.shape=p.get('gs');
   if(GEO_SOLID_FIELDS[p.get('gs')])GEO.solid=p.get('gs');
  }else if(m==='graph'){
   if(p.has('fn'))document.querySelector('#g-fn').value=p.get('fn');
   if(p.has('xmin'))document.querySelector('#g-xmin').value=p.get('xmin');
   if(p.has('xmax'))document.querySelector('#g-xmax').value=p.get('xmax');
  }else if(m==='cur'){
   if(p.has('a'))C.a=p.get('a');
   if(p.has('f')&&RATES.rates[p.get('f')])C.f=p.get('f');
   if(p.has('t')&&RATES.rates[p.get('t')])C.t=p.get('t');
  }else if(m==='scale'){
   if(p.has('sm'))SCS.m=p.get('sm');if(p.has('v'))SCS.v=p.get('v');
   if(p.has('s1'))SCS.s1=p.get('s1');if(p.has('s2'))SCS.s2=p.get('s2');
  }else if(m==='static'){
   if(p.has('sch'))document.querySelector('#st-scheme').value=p.get('sch');
   if(p.has('L'))document.querySelector('#st-length').value=p.get('L');
  }
 }catch(e){}
}
document.querySelector('#btn-share')?.addEventListener('click',async()=>{
 const url=getShareURL();
 let copied=false;
 try{await navigator.clipboard.writeText(url);copied=true;}catch(e){try{const ta=document.createElement('textarea');ta.value=url;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();copied=document.execCommand('copy');ta.remove();}catch(e){}}
 if(copied){history.replaceState(null,'',url);showToast(LANG==='en'?'Shareable link copied to clipboard!':'Link condivisibile copiato negli appunti!');}else showToast(T('copyFail'));
 haptic(20);
});

// PWA Install Prompt
let deferredInstallPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{
 e.preventDefault();deferredInstallPrompt=e;
 const btn=document.querySelector('#btn-install');if(btn)btn.hidden=false;
});
document.querySelector('#btn-install')?.addEventListener('click',async()=>{
 if(!deferredInstallPrompt)return;
 deferredInstallPrompt.prompt();
 const res=await deferredInstallPrompt.userChoice;
 if(res&&res.outcome==='accepted'){
  document.querySelector('#btn-install').hidden=true;
  showToast(LANG==='en'?'App installed!':'Applicazione installata!');
 }
 deferredInstallPrompt=null;
});

// Spotlight / Command Palette (Cmd+K)
function initSpotlight(){
 const backdrop=document.querySelector('#spotlight-backdrop'),input=document.querySelector('#sp-input'),results=document.querySelector('#sp-results'),close=document.querySelector('#sp-close');
 if(!backdrop||!input||!results)return;
 let items=[];
 function buildIndex(){
  items=[
   {title:LANG==='en'?'Unit converter':'Convertitore unità',tag:LANG==='en'?'Tool':'Strumento',action:()=>setMode('units')},
   {title:LANG==='en'?'Currency converter':'Convertitore valute',tag:LANG==='en'?'Tool':'Strumento',action:()=>setMode('cur')},
   {title:LANG==='en'?'Drawing scales':'Scale di disegno',tag:LANG==='en'?'Tool':'Strumento',action:()=>setMode('scale')},
   {title:LANG==='en'?'Geometry and slopes':'Geometria e pendenze',tag:LANG==='en'?'Tool':'Strumento',action:()=>{UNITS_TOOL='geo';setMode('units');}},
   {title:LANG==='en'?'Convert geometric measures':'Converti misure geometriche',tag:LANG==='en'?'Geometry':'Geometria',action:()=>{GEO.tool='conv';UNITS_TOOL='geo';setMode('units');}},
   {title:LANG==='en'?'Site & survey: coordinates, excavation, materials':'Cantiere e rilievo: coordinate, scavi, materiali',tag:LANG==='en'?'Geometry':'Geometria',action:()=>{GEO.tool='site';UNITS_TOOL='geo';setMode('units');}},
   {title:LANG==='en'?'Arc length (s = r × θ)':'Lunghezza di un arco (s = r × θ)',tag:LANG==='en'?'Formula':'Formula',action:()=>{setMode('units');setCat('Angolo');}},
   {title:LANG==='en'?'Function study & graphs':'Studio di funzione e grafici',tag:LANG==='en'?'Tool':'Strumento',action:()=>setMode('graph')},
   {title:LANG==='en'?'Beam structural analysis':'Calcoli statici travi',tag:LANG==='en'?'Tool':'Strumento',action:()=>setMode('static')}
  ];
  CATS.forEach((c,ci)=>{
   items.push({title:c.name,tag:LANG==='en'?'Category':'Categoria',action:()=>{setMode('units');setCat(ci);}});
   c.units.forEach((u,ui)=>{
    items.push({title:`${uname(u)} (${usym(u)})`,tag:c.name,action:()=>{setMode('units');setCat(ci,ui,c.def[1]!==ui?c.def[1]:c.def[0]);}});
   });
  });
  ['USD','EUR','GBP','CHF','JPY','CAD','AUD','CNY','BRL','INR'].forEach(code=>{
   items.push({title:`${curName(code)} (${code})`,tag:LANG==='en'?'Currency':'Valuta',action:()=>{setMode('cur');C.t=code;renderCur();}});
  });
  [['Parabola','x^2 - 4'],['Seno','sin(x)'],['Iperbole','1/x'],['Gaussiana','e^(-x^2)'],['Radice','sqrt(x + 4)'],['Logaritmo','ln(x)']].forEach(([name,fn])=>{
   items.push({title:name,tag:LANG==='en'?'Function':'Funzione',action:()=>{setMode('graph');loadGraph().then(()=>{document.querySelector('#g-fn').value=fn;drawGraph(true);}).catch(()=>{});}});
  });
  [['simple','Trave appoggiata-appoggiata'],['cantilever','Mensola'],['fixed','Trave incastrata'],['propped','Mensola puntellata'],['overhang','Trave con sbalzo']].forEach(([val,label])=>{
   items.push({title:label,tag:LANG==='en'?'Beam':'Statica',action:()=>{setMode('static');document.querySelector('#st-scheme').value=val;if(typeof scheduleStaticCalc==='function')scheduleStaticCalc(true);}});
  });
 }
 let selectedIdx=0,currentFiltered=[];
 function renderResults(q){
  buildIndex();
  const query=norm(q.trim());
  currentFiltered=!query?items.slice(0,10):items.filter(it=>norm(it.title).includes(query)||norm(it.tag).includes(query)).slice(0,16);
  if(!currentFiltered.length){
   results.innerHTML=`<li class="sp-empty">${LANG==='en'?'No matching results':'Nessun risultato trovato'}</li>`;
   return;
  }
  selectedIdx=Math.max(0,Math.min(selectedIdx,currentFiltered.length-1));
  results.innerHTML=currentFiltered.map((it,i)=>`<li class="sp-item" role="option" aria-selected="${i===selectedIdx}" data-i="${i}"><span class="sp-title">${esc(it.title)}</span><span class="sp-tag">${esc(it.tag)}</span></li>`).join('');
 }
 close?.setAttribute('aria-label',LANG==='en'?'Close search':'Chiudi ricerca');
 function openSp(){backdrop.hidden=false;input.value='';selectedIdx=0;renderResults('');input.focus();haptic(15);}
 function closeSp(){backdrop.hidden=true;document.querySelector('#btn-spotlight')?.focus();}
 function selectItem(idx){const it=currentFiltered[idx];if(it){closeSp();it.action();haptic(20);}}
 document.querySelector('#btn-spotlight')?.addEventListener('click',openSp);
 close?.addEventListener('click',closeSp);
 backdrop.addEventListener('click',e=>{if(e.target===backdrop)closeSp();});
 input.addEventListener('input',()=>{selectedIdx=0;renderResults(input.value);});
 window.addEventListener('keydown',e=>{
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){
   e.preventDefault();if(backdrop.hidden)openSp();else closeSp();return;
  }
  if(!backdrop.hidden){
   if(e.key==='Escape'){e.preventDefault();closeSp();}
   else if(e.key==='ArrowDown'&&currentFiltered.length){e.preventDefault();selectedIdx=(selectedIdx+1)%currentFiltered.length;renderResults(input.value);}
   else if(e.key==='ArrowUp'&&currentFiltered.length){e.preventDefault();selectedIdx=(selectedIdx-1+currentFiltered.length)%currentFiltered.length;renderResults(input.value);}
   else if(e.key==='Enter'){e.preventDefault();selectItem(selectedIdx);}
  }
 });
 results.addEventListener('click',e=>{
  const li=e.target.closest('.sp-item');if(li)selectItem(Number(li.dataset.i));
 });
}

if(typeof graphTranslate==='function')graphTranslate();

loadExtras();
applySeedExamples();
applyURLParams();
calcLoad();
if(SCS.v==='3.2'&&L0==='it') SCS.v='3,2';
setLang(L0);
initGeo();
setMode(MODE);
initSpotlight();
document.addEventListener('visibilitychange',()=>{if(curOpened&&document.visibilityState==='visible')refreshRates(false);});
setInterval(()=>{if(curOpened&&document.visibilityState==='visible')refreshRates(false);},1800000);
/* Pre-disegno Valute a browser libero (v2.3.1): la prima apertura della
   sezione non deve costruire ~160 righe e 320 opzioni durante
   l'animazione. Avviene solo in idle, dopo il primo paint, senza
   fetch dei tassi e senza toccare le misure dell'utente. */
if(window.requestIdleCallback&&MODE!=='cur'){
  requestIdleCallback(()=>{ if(MODE==='cur'||curOpened) return;
    try{renderCurSelects();renderCur();_curRendered=true;}catch(e){}
  },{timeout:1500});
}
/* v2.3.3: a browser libero pre-carica in idle Studio di funzione e
   Calcoli statici (file già in cache del service worker): la prima
   apertura delle schede non paga più download+parse. Saltato con
   risparmio dati o rete lentissima. */
if(window.requestIdleCallback){
  requestIdleCallback(()=>{
    try{
      const c=navigator.connection;
      if(c&&(c.saveData||/2g/.test(c.effectiveType||''))) return;
      if(!SCENES) loadScript('./data.js').then(()=>{_sceneKey='';_experKey='';_calcKey='';if(MODE==='units')scheduleUnitExtras();}).catch(()=>{});
      if(MODE!=='graph') loadGraph().catch(()=>{});
      if(MODE!=='static') loadStatic().catch(()=>{});
    }catch(e){}
  },{timeout:4000});
}
