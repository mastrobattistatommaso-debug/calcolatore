/* Calcoli statici delle travi. Le funzioni pure (stSolve, stPeak) e le
   verifiche SLE vivono in lib/static-core.js, caricato prima di questo
   file da loadStatic() in app.js. */
/* Educational 2D Euler-Bernoulli beam solver. Positive vertical loads are downward. */
const STEEL_PROFILES={
 ipe100:{name:'IPE 100',h:100,b:55,tw:4.1,tf:5.7,r:7,Wel:34.2,Wpl:39.4,I:171,A:10.3,Av:5.084,Iz:15.91,It:1.157,Iw:351,classBend:1,classComp:1,alphaY:.21,alphaZ:.34},
 ipe140:{name:'IPE 140',h:140,b:73,tw:4.7,tf:6.9,r:7,Wel:77.3,Wpl:88.34,I:541,A:16.4,Av:7.642,Iz:44.91,It:2.399,Iw:1981,classBend:1,classComp:1,alphaY:.21,alphaZ:.34},
 ipe180:{name:'IPE 180',h:180,b:91,tw:5.3,tf:8,r:9,Wel:146.3,Wpl:166.4,I:1317,A:23.9,Av:11.25,Iz:100.8,It:4.726,Iw:7431,classBend:1,classComp:2,alphaY:.21,alphaZ:.34},
 ipe200:{name:'IPE 200',h:200,b:100,tw:5.6,tf:8.5,r:12,Wel:194.3,Wpl:220.6,I:1943,A:28.5,Av:14,Iz:142.2,It:6.915,Iw:12980,classBend:1,classComp:2,alphaY:.21,alphaZ:.34},
 ipe240:{name:'IPE 240',h:240,b:120,tw:6.2,tf:9.8,r:15,Wel:324.3,Wpl:366.6,I:3892,A:39.1,Av:19.14,Iz:283.6,It:12.95,Iw:37390,classBend:1,classComp:2,alphaY:.21,alphaZ:.34},
 ipe270:{name:'IPE 270',h:270,b:135,tw:6.6,tf:10.2,r:15,Wel:428.9,Wpl:483.9,I:5790,A:45.9,Av:22.13,Iz:419.8,It:15.9,Iw:70570,classBend:1,classComp:3,alphaY:.21,alphaZ:.34},
 ipe300:{name:'IPE 300',h:300,b:150,tw:7.1,tf:10.7,r:15,Wel:557,Wpl:628.3,I:8356,A:53.8,Av:25.68,Iz:603.7,It:19.91,Iw:125900,classBend:1,classComp:4,alphaY:.21,alphaZ:.34},
 hea100:{name:'HEA 100',h:96,b:100,tw:5,tf:8,r:12,Wel:72.8,Wpl:83.01,I:349.2,A:21.2,Av:7.556,Iz:133.8,It:5.287,Iw:2581,classBend:1,classComp:1,alphaY:.34,alphaZ:.49},
 hea140:{name:'HEA 140',h:133,b:140,tw:5.5,tf:8.5,r:12,Wel:155.4,Wpl:173.4,I:1033.1,A:31.4,Av:10.12,Iz:389.3,It:8.101,Iw:15060,classBend:1,classComp:1,alphaY:.34,alphaZ:.49},
 hea180:{name:'HEA 180',h:171,b:180,tw:6,tf:9.5,r:15,Wel:293.6,Wpl:324.8,I:2510.3,A:45.3,Av:14.47,Iz:924.6,It:14.88,Iw:60210,classBend:2,classComp:2,alphaY:.34,alphaZ:.49},
 hea200:{name:'HEA 200',h:190,b:200,tw:6.5,tf:10,r:18,Wel:388.6,Wpl:429.4,I:3692.2,A:53.8,Av:18.08,Iz:1335.6,It:21.04,Iw:108000,classBend:2,classComp:2,alphaY:.34,alphaZ:.49}
};
/* Classe automatica EN 1993-1-1 Tab. 5.2, dai rapporti c/t del profilo
   di catalogo e da epsilon = sqrt(235/f_yk): ala sporgente in compressione
   9/10/14 eps, anima in flessione 72/83/124 eps, anima in compressione
   uniforme 33/38/42 eps. Con N di compressione si usa per l'anima il caso
   di compressione uniforme: cautelativo rispetto alla classificazione
   combinata N+M. Le classi fisse di catalogo restano come riferimento S355. */
function ec3AutoClass(profile,fyk,withCompression){
 if(!profile||!(fyk>0))return NaN;
 const eps=Math.sqrt(235/fyk),cf=(profile.b-profile.tw-2*profile.r)/2,cw=profile.h-2*profile.tf-2*profile.r;
 if(!(cf>0&&cw>0&&profile.tf>0&&profile.tw>0))return NaN;
 const fromLimits=(ratio,limits)=>{for(let i=0;i<3;i++)if(ratio<=limits[i]*eps)return i+1;return 4;};
 const flange=fromLimits(cf/profile.tf,[9,10,14]);
 const bend=Math.max(flange,fromLimits(cw/profile.tw,[72,83,124]));
 if(!withCompression)return bend;
 return Math.max(bend,flange,fromLimits(cw/profile.tw,[33,38,42]));
}
const STATIC_TEXT={
 it:{
  tab:'Calcoli statici',title:'Calcoli statici delle travi',intro:'Scegli uno schema, inserisci geometria e carichi: ottieni reazioni, diagrammi N‑V‑M e deformata.',scheme:'Schema statico',simple:'Trave appoggiata-appoggiata (cerniera + carrello)',overhang:'Trave appoggiata-appoggiata con sbalzo a destra',overhangLength:'Lunghezza dello sbalzo',cantilever:'Mensola (incastro + estremità libera)',fixed:'Trave incastrata alle due estremità',propped:'Mensola puntellata (incastro + carrello)',length:'Lunghezza L',material:'Materiale e sezione',e:'Modulo elastico E',i:'Momento d’inerzia I',a:'Area della sezione A',loads:'Carichi applicati',qcheck:'Carico distribuito sulla trave',qtype:'Andamento del carico',uniform:'Uniforme',linear:'Lineare / trapezio',q:'Intensità iniziale qA (verso il basso)',qb:'Intensità finale qB (verso il basso)',qx0:'Inizio carico x₀ da A',qx1:'Fine carico x₁ da A',gcheck:'Peso proprio (densità × area × g)',rho:'Densità del materiale',tcheck:'Variazione uniforme di temperatura',alpha:'Coefficiente di dilatazione α',delta:'Variazione di temperatura ΔT',pcheck:'Carico concentrato verticale',p:'Intensità P (verso il basso)',px:'Posizione x da A',ncheck:'Carico assiale concentrato',n:'Intensità H (positivo verso destra)',nx:'Posizione x da A',
  mcheck:'Coppia / Momento concentrato',mval:'Intensità M₀ (positivo antiorario ↺)',mx:'Posizione x da A',
  sign:'x parte dal vincolo A. I carichi distribuiti e verticali sono positivi verso il basso; H è positivo verso destra; M₀ è antiorario. Il peso proprio usa densità, area e gravità standard.',
  assumption:'Modello: trave piana di Eulero‑Bernoulli, materiale elastico lineare, piccole deformazioni e sezione costante. Il carico distribuito può essere uniforme o variare linearmente nell’intervallo x₀–x₁. La deformata è amplificata nel grafico; verifica unità e ipotesi prima dell’uso progettuale.',calc:'Calcola i diagrammi',reactions:'Reazioni vincolari',max:'Valori massimi',nTitle:'Sforzo normale N (kN)',vTitle:'Taglio V (kN)',mTitle:'Momento flettente M (kN·m)',mSign:'Convenzione strutturale: M positivo (sagging) sotto l’asse; M negativo (hogging) sopra l’asse.',dTitle:'Deformata v (mm)',err:'Valori non validi o schema instabile. L, E, I e A devono essere positivi; intervalli e carichi devono essere validi, la densità deve essere positiva e i dati termici numerici.',aSupport:'Vincolo A',bSupport:'Vincolo B',none:'Estremità libera (senza vincolo)',horizontal:'Reazione orizzontale',vertical:'Reazione verticale',moment:'Momento di reazione',maxN:'|N| massimo',maxV:'|V| massimo',maxM:'|M| massimo',maxD:'Spostamento massimo',peak:'Picco assoluto',at:'in x',tension:'trazione (+) / compressione (−)',down:'verso il basso',up:'verso l’alto',endA:'A (x=0)',endB:'B (x=L)',
  secTitle:'Verifica elastica della sezione (EN 1993-1-1 §6.2.1)',secType:'Profilo / Sezione',secMat:'Acciaio / resistenza caratteristica f_yk',secWel:'Modulo elastico W_el',secSigma:'Tensione normale combinata max |N/A ± M/W_el|',secLimit:'Resistenza di progetto f_yd',secEta:'Tasso di sfruttamento η',secVerified:'VERIFICATO',secFailed:'NON VERIFICATO',secNote:(s,f,eta)=>`σ_Ed = ${stFmt(s)} MPa · limite f_yd = ${stFmt(f)} MPa (sfruttamento ${stFmt(eta)}%)`,
  btnPng:'Scarica diagrammi (PNG)',btnPrint:'Stampa relazione (A4)',copied:'Link copiato negli appunti!'
 },
 en:{
  tab:'Structural analysis',title:'Beam structural analysis',intro:'Select a support scheme and enter geometry and loads to calculate reactions, N‑V‑M diagrams and deflection.',scheme:'Support scheme',simple:'Simply supported (pin + roller)',overhang:'Simply supported beam with right overhang',overhangLength:'Overhang length',cantilever:'Cantilever (fixed + free end)',fixed:'Fixed at both ends',propped:'Propped cantilever (fixed + roller)',length:'Beam length L',material:'Material and section',e:'Elastic modulus E',i:'Second moment of area I',a:'Cross-sectional area A',loads:'Applied loads',qcheck:'Distributed load on the beam',qtype:'Load profile',uniform:'Uniform',linear:'Linear / trapezoidal',q:'Start intensity qA (downward)',qb:'End intensity qB (downward)',qx0:'Load start x₀ from A',qx1:'Load end x₁ from A',gcheck:'Self-weight (density × area × g)',rho:'Material density',tcheck:'Uniform temperature change',alpha:'Thermal expansion coefficient α',delta:'Temperature change ΔT',pcheck:'Concentrated vertical load',p:'Magnitude P (downward)',px:'Position x from A',ncheck:'Concentrated axial load',n:'Magnitude H (positive to the right)',nx:'Position x from A',
  mcheck:'Concentrated moment / torque',mval:'Magnitude M₀ (counter-clockwise ↺)',mx:'Position x from A',
  sign:'x starts at support A. Distributed and vertical loads are positive downward; H is positive to the right; M₀ is counter-clockwise. Self-weight uses density, area and standard gravity.',
  assumption:'Model: planar Euler–Bernoulli beam, linear elastic material, small deflections and constant section. The distributed load may be uniform or vary linearly over x₀–x₁. The deflected shape is magnified; verify units and assumptions before design use.',calc:'Calculate diagrams',reactions:'Support reactions',max:'Maximum values',nTitle:'Axial force N (kN)',vTitle:'Shear V (kN)',mTitle:'Bending moment M (kN·m)',mSign:'Structural convention: positive M (sagging) below the axis; negative M (hogging) above the axis.',dTitle:'Deflection v (mm)',err:'Invalid values or unstable scheme. L, E, I and A must be positive; load intervals and loads must be valid, density must be positive, and thermal inputs must be numeric.',aSupport:'Support A',bSupport:'Support B',none:'Free end (no support)',horizontal:'Horizontal reaction',vertical:'Vertical reaction',moment:'Reaction moment',maxN:'Maximum |N|',maxV:'Maximum |V|',maxM:'Maximum |M|',maxD:'Maximum deflection',peak:'Absolute peak',at:'at x',tension:'tension (+) / compression (−)',down:'downward',up:'upward',endA:'A (x=0)',endB:'B (x=L)',
  secTitle:'Elastic cross-section check (EN 1993-1-1 §6.2.1)',secType:'Section / Profile',secMat:'Steel / design yield strength f_yd',secWel:'Elastic section modulus W_el',secSigma:'Maximum combined normal stress |N/A ± M/W_el|',secLimit:'Design resistance f_yd',secEta:'Utilization ratio η',secVerified:'PASS',secFailed:'FAIL',secNote:(s,f,eta)=>`σ_Ed = ${stFmt(s)} MPa · limit f_yd = ${stFmt(f)} MPa (utilization ${stFmt(eta)}%)`,
  btnPng:'Download diagrams (PNG)',btnPrint:'Print calculation report (A4)',copied:'Link copied to clipboard!'
 }
};
const ST=()=>STATIC_TEXT[LANG]||STATIC_TEXT.it;
const STATIC_FORMULAS_TEXT={
 it:{title:'Formule dirette per i casi più comuni',note:'Travi prismatiche, comportamento elastico lineare e singolo schema di carico sull’intera luce. L è la luce, q il carico uniforme, qA e qB le intensità agli estremi di un carico lineare, P il carico concentrato e a la sua distanza da A.',scroll:'Le formule sono visibili qui sotto; su smartphone sono disposte in schede.',headers:['Schema e carico','Reazioni vincolari','Momento massimo'],rows:[
 ['Appoggiata-appoggiata · q uniforme su tutta L','R_A = R_B = qL/2','M_max = qL²/8, in mezzeria (x = L/2)'],['Appoggiata-appoggiata · carico lineare da qA a qB su L','R_A = L(2qA+qB)/6; R_B = L(qA+2qB)/6','V(x)=R_A−qA·x−(qB−qA)x²/(2L); il momento massimo è dove V(x)=0'],['Appoggiata-appoggiata · P in mezzeria','R_A = R_B = P/2','M_max = PL/4, in mezzeria'],['Appoggiata-appoggiata · P a distanza a da A','R_A = P(L−a)/L; R_B = Pa/L','M_max = Pa(L−a)/L, in x = a'],['Mensola · q uniforme su tutta L','R_A = qL; M_A = −qL²/2','|M|_max = qL²/2, all’incastro'],['Mensola · P a distanza a dall’incastro','R_A = P; M_A = −Pa','|M|_max = Pa, all’incastro'],['Incastrata-incastrata · q uniforme su tutta L','R_A = R_B = qL/2','|M|_max = qL²/12 agli incastri; M_mezzeria = +qL²/24'],['Incastrata-incastrata · P in mezzeria','R_A = R_B = P/2','M_estremi = −PL/8; M_mezzeria = +PL/8'],['Mensola puntellata · q uniforme su tutta L','R_A = 5qL/8; R_B = 3qL/8; M_A = −qL²/8','|M|_max = qL²/8 all’incastro; massimo positivo = 9qL²/128 in x = 5L/8'],['Appoggiata con sbalzo destro · q su L; b sbalzo, s = L−b','R_B = qL²/(2s); R_A = qL−R_B','M(x)=R_Ax−qx²/2 (x≤s); oltre B aggiungi R_B(x−s). Controlla x=s e x=R_A/q se cade tra A e B, oltre agli estremi della trave; sullo sbalzo M varia fino a zero all’estremità libera.'],['Appoggiata con sbalzo · P in x=a; luce tra appoggi s','R_A=P(1−a/s); R_B=Pa/s','Se a≤s: M(a)=Pa(s−a)/s. Se a>s: M(s)=−P(a−s).']],extra:'N è lo sforzo normale; V il taglio. Per carichi combinati somma le reazioni e i diagrammi con il segno, poi cerca il massimo del risultato: i massimi dei singoli carichi non si sommano. M positivo (sagging) è rappresentato sotto l’asse.'},
 en:{title:'Direct formulas for common cases',note:'Prismatic beams, linear elastic behavior and one load case over the full span. L is the span, q the uniform load, qA and qB the end intensities of a linearly varying load, P the point load, and a its distance from A.',scroll:'The formulas are shown below; on phones they appear as stacked cards.',headers:['Support scheme and load','Support reactions','Maximum bending moment'],rows:[
 ['Simply supported · uniform q over full L','R_A = R_B = qL/2','M_max = qL²/8 at midspan (x = L/2)'],['Simply supported · linear load from qA to qB over L','R_A = L(2qA+qB)/6; R_B = L(qA+2qB)/6','V(x)=R_A−qA·x−(qB−qA)x²/(2L); maximum moment occurs where V(x)=0'],['Simply supported · P at midspan','R_A = R_B = P/2','M_max = PL/4 at midspan'],['Simply supported · P at distance a from A','R_A = P(L−a)/L; R_B = Pa/L','M_max = Pa(L−a)/L at x = a'],['Cantilever · uniform q over full L','R_A = qL; M_A = −qL²/2','|M|_max = qL²/2 at fixed end'],['Cantilever · P at distance a from fixed end','R_A = P; M_A = −Pa','|M|_max = Pa at fixed end'],['Fixed-fixed · uniform q over full L','R_A = R_B = qL/2','|M|_max = qL²/12 at ends; M_mid = +qL²/24'],['Fixed-fixed · P at midspan','R_A = R_B = P/2','M_ends = −PL/8; M_mid = +PL/8'],['Propped cantilever · uniform q over full L','R_A = 5qL/8; R_B = 3qL/8; M_A = −qL²/8','|M|_max = qL²/8 at fixed end; positive maximum = 9qL²/128 at x = 5L/8'],['Overhang right · q over L; b overhang, s = L−b','R_B = qL²/(2s); R_A = qL−R_B','M(x)=R_Ax−qx²/2 (x≤s); beyond B add R_B(x−s). Check x=s and x=R_A/q if it lies between A and B, plus beam endpoints; on the overhang M varies to zero at the free end.'],['Overhang · P at x=a; support span s','R_A=P(1−a/s); R_B=Pa/s','If a≤s: M(a)=Pa(s−a)/s. If a>s: M(s)=−P(a−s).']],extra:'N is axial force; V is shear. For combined loads, add signed reactions and diagrams first, then find the result maximum; individual maxima must not be added. Positive sagging moment is plotted below the axis.'}
};
function renderStaticFormulas(){const t=STATIC_FORMULAS_TEXT[LANG]||STATIC_FORMULAS_TEXT.it,put=(id,s)=>{const e=document.getElementById(id);if(e)e.textContent=s;};put('st-formula-title',t.title);put('st-formula-note',t.note);put('st-formula-scroll',t.scroll);const table=document.getElementById('st-formula-table');if(!table)return;table.innerHTML='<thead><tr>'+t.headers.map(x=>'<th scope="col">'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+t.rows.map(row=>'<tr>'+row.map((cell,i)=>'<td data-label="'+esc(t.headers[i])+'">'+(i===0?esc(cell):'<code>'+esc(cell)+'</code>')+'</td>').join('')+'</tr>').join('')+'</tbody><tfoot><tr><td colspan="3">'+esc(t.extra)+'</td></tr></tfoot>';}
function stFmt(n){
  if(!Number.isFinite(n)) return '—';
  if(Math.abs(n)<1e-7) return '0';
  return fmt(Number(n.toPrecision(9)));
}
function staticTranslate(){
 const t=ST(),put=(id,s)=>{const e=document.getElementById(id);if(e)e.textContent=s;};
 put('tabs-static',t.tab);put('st-title',t.title);put('st-intro',t.intro);put('st-scheme-label',t.scheme);put('st-length-label',t.length);put('st-overhang-label',t.overhangLength);put('st-material-title',t.material);put('st-e-label',t.e);put('st-i-label',t.i);put('st-a-label',t.a);put('st-load-title',t.loads);put('st-q-check',t.qcheck);put('st-q-type-label',t.qtype);put('st-q-label',t.q);put('st-qb-label',t.qb);put('st-qx0-label',t.qx0);put('st-qx1-label',t.qx1);put('st-g-check',t.gcheck);put('st-g-rho-label',t.rho);put('st-t-check',t.tcheck);put('st-t-alpha-label',t.alpha);put('st-t-delta-label',t.delta);put('st-p-check',t.pcheck);put('st-p-label',t.p);put('st-px-label',t.px);put('st-n-check',t.ncheck);put('st-n-label',t.n);put('st-nx-label',t.nx);put('st-m-check',t.mcheck);put('st-m-val-label',t.mval);put('st-mx-label',t.mx);put('st-load-note',t.sign);put('st-assumption',t.assumption);put('st-calculate',t.calc);put('st-reactions-title',t.reactions);put('st-max-title',t.max);put('st-n-title',t.nTitle);put('st-v-title',t.vTitle);put('st-m-title',t.mTitle);put('st-m-sign',t.mSign);put('st-d-title',t.dTitle);
 put('st-sec-title',t.secTitle);put('st-sec-type-label',t.secType);put('st-sec-mat-label',t.secMat);put('st-btn-png-label',t.btnPng);put('st-btn-print-label',t.btnPrint);
 put('st-profile-note',LANG==='en'?'Changing h, b, tw, tf or r recalculates A, Iy, Iz, Wel, Wpl, Av and Iw from the I-section geometry. It must be entered from a verified source, and the section class must be set manually. Select a standard profile again to restore catalog data.':'Modificando h, b, tw, tf o r si ricalcolano A, Iy, Iz, Wel, Wpl, Av e Iw dalla geometria a I. It va inserito da una fonte verificata e la classe va impostata manualmente. Riseleziona un profilo standard per ripristinare i dati di catalogo.');
 const manualClass=document.querySelector('#st-ec3-class option[value=""]');if(manualClass)manualClass.textContent=LANG==='en'?'Set after geometry edit':'Da impostare dopo modifica quote';
 const qt=document.querySelector('#st-q-type');if(qt){qt.options[0].textContent=t.uniform;qt.options[1].textContent=t.linear;}
 const labels={simple:t.simple,overhang:t.overhang,cantilever:t.cantilever,fixed:t.fixed,propped:t.propped};for(const [v,s]of Object.entries(labels)){const o=document.querySelector(`#st-scheme option[value="${v}"]`);if(o)o.textContent=s;}
 renderStaticFormulas();renderStaticScheme();if(typeof calculateStatic==='function')calculateStatic();
}
function stNum(id){const el=document.getElementById(id);return el?parse(el.value):NaN;}
function renderStaticScheme(){
 const box=document.querySelector('#st-scheme-drawing');if(!box)return;
 const scheme=document.querySelector('#st-scheme').value,L=stNum('st-length')||5,overhang=stNum('st-overhang')||1,x1=78,x2=522,y=116,t=ST(),isOverhang=scheme==='overhang',supportX=isOverhang?x1+Math.max(0,Math.min(1,(L-overhang)/L))*(x2-x1):x2;
 const qbWrap=document.querySelector('#st-qb-wrap');if(qbWrap)qbWrap.hidden=document.querySelector('#st-q-type').value!=='linear';
 const fields=document.querySelector('#st-overhang-fields');if(fields)fields.hidden=!isOverhang;
 let supports='';
 if(['cantilever','fixed','propped'].includes(scheme))supports+='<path d="M'+(x1-10)+' 67V149M'+(x1-22)+' 70l12 8m-12 7 12 8m-12 7 12 8m-12 7 12 8m-12 7 12 8" stroke="var(--ink)" stroke-width="3"/>';
 else supports+='<path d="M'+x1+' 120l-20 26h40z" fill="var(--surface)" stroke="var(--ink)" stroke-width="2.5"/>';
 if(scheme==='fixed')supports+='<path d="M'+(x2+10)+' 67V149M'+(x2+10)+' 70l12 8m-12 7 12 8m-12 7 12 8m-12 7 12 8m-12 7 12 8" stroke="var(--ink)" stroke-width="3"/>';
 else if(['simple','overhang','propped'].includes(scheme))supports+='<path d="M'+supportX+' 120l-20 26h40z" fill="var(--surface)" stroke="var(--ink)" stroke-width="2.5"/><circle cx="'+(supportX-9)+'" cy="151" r="4" fill="var(--accent)"/><circle cx="'+(supportX+9)+'" cy="151" r="4" fill="var(--accent)"/>';
 let loads='';
 if(document.querySelector('#st-q-on').checked){const xq0=stNum('st-qx0')||0,xq1=stNum('st-qx1')||L,q0=stNum('st-q')||0,q1=document.querySelector('#st-q-type').value==='linear'?(stNum('st-qb')||0):q0,xp0=x1+Math.max(0,Math.min(1,xq0/L))*(x2-x1),xp1=x1+Math.max(0,Math.min(1,xq1/L))*(x2-x1),qmax=Math.max(q0,q1,1);loads+='<path d="M'+xp0+' 43H'+xp1+'" stroke="var(--accent)" stroke-width="2"/>';for(let i=0;i<=10;i++){const f=i/10,x=xp0+(xp1-xp0)*f,qv=q0+(q1-q0)*f;if(qv<=0)continue;const h=10+32*qv/qmax;loads+='<path d="M'+x+' 48V'+(48+h)+'" stroke="var(--accent)" stroke-width="2" marker-end="url(#st-arrow)"/>';}loads+='<text x="'+xp0+'" y="31" text-anchor="start">qA</text>';if(document.querySelector('#st-q-type').value==='linear')loads+='<text x="'+xp1+'" y="31" text-anchor="end">qB</text>';}
 if(document.querySelector('#st-g-on').checked){const qg=stNum('st-g-rho')*(stNum('st-a')||0)*1e-4*9.80665/1000;loads+='<path d="M'+(x1+8)+' 59H'+(x2-8)+'" stroke="var(--art-secondary)" stroke-width="2" stroke-dasharray="5 4"/>';for(let x=x1+12;x<x2-4;x+=44)loads+='<path d="M'+x+' 64V93" stroke="var(--art-secondary)" stroke-width="2" marker-end="url(#st-arrow-secondary)"/>';loads+='<text x="300" y="56" text-anchor="middle">g = '+stFmt(qg)+' kN/m</text>';}
 if(document.querySelector('#st-t-on').checked)loads+='<text x="300" y="107" text-anchor="middle">ΔT = '+stFmt(stNum('st-t-delta'))+' °C</text>';
 if(document.querySelector('#st-p-on').checked){const px=x1+Math.max(0,Math.min(1,(stNum('st-px')||0)/L))*(x2-x1);loads+='<path d="M'+px+' 40V93" stroke="var(--accent)" stroke-width="3" marker-end="url(#st-arrow)"/><text x="'+(px+10)+'" y="43">P</text>';}
 if(document.querySelector('#st-n-on').checked)loads+='<path d="M'+(x1+90)+' 83H'+(x1+165)+'" stroke="var(--accent)" stroke-width="3" marker-end="url(#st-arrow)"/><text x="'+(x1+126)+'" y="73" text-anchor="middle">H</text>';
 if(document.querySelector('#st-m-on')?.checked){const mx=x1+Math.max(0,Math.min(1,(stNum('st-mx')||0)/L))*(x2-x1);loads+='<path d="M'+(mx-14)+' 98A16 16 0 1 1 '+(mx+14)+' 98" fill="none" stroke="var(--accent)" stroke-width="2.6" marker-end="url(#st-arrow)"/><text x="'+(mx+18)+'" y="96">M₀</text>';}
 const endLabel=isOverhang?'<text x="'+supportX+'" y="174" text-anchor="middle">B</text><text x="'+x2+'" y="174" text-anchor="middle">C</text><text x="'+((supportX+x2)/2)+'" y="160" text-anchor="middle">b = '+stFmt(overhang)+' m</text>':'<text x="'+x2+'" y="174" text-anchor="middle">B</text>';
 box.innerHTML='<svg viewBox="0 0 600 180" role="img" aria-label="'+esc(t.scheme)+'"><defs><marker id="st-arrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="var(--accent)"/></marker><marker id="st-arrow-secondary" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="var(--art-secondary)"/></marker></defs><path d="M'+x1+' '+y+'H'+x2+'" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/>'+supports+loads+'<text x="'+x1+'" y="174" text-anchor="middle">A</text>'+endLabel+'<text x="'+(x1+10)+'" y="160">L = '+stFmt(L)+' m</text></svg>';
}
function stPlot(box,points,unit,L,structuralMoment=false,axisLabel=unit){
 if(!box||!points||!points.length)return;
 const plotWidth=box.clientWidth||(typeof window!=='undefined'?window.innerWidth:720),compact=plotWidth<=480,tablet=plotWidth>480&&plotWidth<660,W=compact?500:tablet?620:760,H=compact?380:tablet?320:310,l=compact?82:88,r=24,top=48,bottom=58;
 let lo=0,hi=0;
 for(let i=0;i<points.length;i++){const y=points[i].y;if(y<lo)lo=y;if(y>hi)hi=y;}
 let range=hi-lo,pad;
 if(range<1e-8){lo=-1;hi=1;range=2;pad=0.18;}else{lo=Math.min(lo,0);hi=Math.max(hi,0);range=hi-lo;pad=range*.12||1;}
 const X=x=>l+x/L*(W-l-r),Y=y=>structuralMoment?top+(y-lo+pad)/(range+2*pad)*(H-top-bottom):top+(hi+pad-y)/(range+2*pad)*(H-top-bottom);
 const peak=stPeak(points),px=X(peak.x),py=Y(peak.y),signed=(peak.y>0?'+':'')+stFmt(peak.y),axisY=Y(0),plotRight=W-r;
 const plotFmt=n=>{const v=Number(n);if(!Number.isFinite(v)||Math.abs(v)<1e-7)return '0';if(Math.abs(v)>=1e6||Math.abs(v)<1e-4)return v.toExponential(2).replace('.',LANG==='en'?'.':',');return v.toLocaleString(LANG==='en'?'en-GB':'it-IT',{maximumSignificantDigits:4});};
 let svg='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Diagramma '+esc(axisLabel)+' lungo la trave. Picco assoluto '+signed+' '+esc(unit)+' in x='+stFmt(peak.x)+' m."><title>'+esc(axisLabel)+' lungo la trave: valore massimo assoluto '+signed+' '+esc(unit)+' in x='+stFmt(peak.x)+' m</title><rect class="stat-chart-bg" x="'+l+'" y="'+top+'" width="'+(W-l-r)+'" height="'+(H-top-bottom)+'" rx="10"/>';
 for(let i=0;i<=4;i++){const v=lo+(hi-lo)*i/4,yy=Y(v);svg+='<line class="stat-gridline" x1="'+l+'" y1="'+yy+'" x2="'+plotRight+'" y2="'+yy+'"/><text class="stat-tick" x="'+(l-10)+'" y="'+(yy+5)+'" text-anchor="end">'+plotFmt(v)+'</text>';}
 for(let i=0;i<=4;i++){const xx=X(L*i/4);svg+='<line class="stat-gridline stat-xgrid" x1="'+xx+'" y1="'+top+'" x2="'+xx+'" y2="'+(H-bottom)+'"/><text class="stat-tick" x="'+xx+'" y="'+(H-25)+'" text-anchor="middle">'+plotFmt(L*i/4)+'</text>';}
 const d=points.map((p,i)=>(i?'L':'M')+X(p.x).toFixed(2)+','+Y(p.y).toFixed(2)).join(' ');
 const area='M'+X(points[0].x).toFixed(2)+','+axisY.toFixed(2)+' '+points.map(p=>'L'+X(p.x).toFixed(2)+','+Y(p.y).toFixed(2)).join(' ')+' L'+X(points[points.length-1].x).toFixed(2)+','+axisY.toFixed(2)+' Z';
 const labelWidth=Math.max(66,signed.length*8+20),labelX=Math.max(l+3,Math.min(plotRight-labelWidth-3,px-labelWidth/2)),labelY=Math.max(top+3,Math.min(H-bottom-25,py-30));
 svg+='<path class="stat-area" d="'+area+'"/><line class="stat-zero" x1="'+l+'" y1="'+axisY+'" x2="'+plotRight+'" y2="'+axisY+'"/><line class="stat-axis" x1="'+l+'" y1="'+top+'" x2="'+l+'" y2="'+(H-bottom)+'"/><path class="curve" d="'+d+'"/><line class="stat-peak-guide" x1="'+px+'" y1="'+py+'" x2="'+px+'" y2="'+(H-bottom)+'"/><circle class="stat-peak" cx="'+px+'" cy="'+py+'" r="7"><title>'+esc(signed)+' '+esc(unit)+' · x = '+stFmt(peak.x)+' m</title></circle><rect class="stat-peak-label-bg" x="'+labelX+'" y="'+labelY+'" width="'+labelWidth+'" height="23" rx="7"/><text class="stat-peak-label" x="'+(labelX+labelWidth/2)+'" y="'+(labelY+16)+'" text-anchor="middle">'+esc(signed)+'</text><text class="stat-axis-title" x="'+(l+5)+'" y="'+(top-17)+'">'+esc(axisLabel)+'</text><text class="stat-axis-title" x="'+plotRight+'" y="'+(H-5)+'" text-anchor="end">'+(LANG==='en'?'Position x (m)':'Posizione x (m)')+'</text></svg>';
 box.innerHTML=svg+'<p class="stat-plot-summary"><strong>'+esc(ST().peak)+': '+signed+' '+esc(unit)+'</strong><span>'+esc(ST().at)+' '+stFmt(peak.x)+' m</span></p>';
}

let LAST_MAX_M=0,LAST_MAX_N=0,LAST_MAX_NCOMP=0,LAST_MAX_V=0,ACTIVE_STATIC_CASE='ULS';
let STATIC_CASE_DATA={ULS:null,SLE:null};
const STATIC_ACTION_INPUTS=['st-q-on','st-q-type','st-q','st-qb','st-qx0','st-qx1','st-g-on','st-g-rho','st-t-on','st-t-alpha','st-t-delta','st-p-on','st-p','st-px','st-n-on','st-n','st-nx','st-m-on','st-m-val','st-mx'];
function captureStaticActionCase(){const d={};for(const id of STATIC_ACTION_INPUTS){const e=document.getElementById(id);if(e)d[id]=e.type==='checkbox'?e.checked:e.value;}return d;}
function restoreStaticActionCase(d){for(const id of STATIC_ACTION_INPUTS){const e=document.getElementById(id);if(!e||!(id in d))continue;if(e.type==='checkbox')e.checked=!!d[id];else e.value=d[id];const fields=document.getElementById(id.replace('-on','-fields'));if(fields&&e.type==='checkbox')fields.hidden=!e.checked;}renderStaticScheme();}
function switchStaticCase(which,fromRestore){if(which===ACTIVE_STATIC_CASE)return;if(!fromRestore)STATIC_CASE_DATA[ACTIVE_STATIC_CASE]=captureStaticActionCase();if(!STATIC_CASE_DATA[which])STATIC_CASE_DATA[which]={...STATIC_CASE_DATA[ACTIVE_STATIC_CASE]};ACTIVE_STATIC_CASE=which;restoreStaticActionCase(STATIC_CASE_DATA[which]);document.querySelector('#st-case-uls').setAttribute('aria-pressed',String(which==='ULS'));document.querySelector('#st-case-sls').setAttribute('aria-pressed',String(which==='SLE'));document.querySelector('#st-case-note').textContent=which==='ULS'?'Azioni di progetto già combinate per SLU.':'Azioni già combinate per SLE; inserisci qui il caso di esercizio.';scheduleStaticCalc(true);}
function calculateSLECheck(deflection,L){const box=document.querySelector('#st-sec-result');if(!box)return;const n=stNum('st-sle-limit');if(!(Number.isFinite(n)&&n>0&&Number.isFinite(L)&&L>0&&Number.isFinite(deflection))){box.innerHTML='<div class="stat-verify-head"><strong>Verifica SLE · freccia</strong><span class="stat-badge fail">DATI INCOMPLETI</span></div><p>Inserisci un limite L/n positivo e controlla i dati del calcolo.</p>';return;}const limit=L*1000/n,eta=Math.abs(deflection)/limit*100,ok=Number.isFinite(eta)&&eta<=100;box.innerHTML=`<div class="stat-verify-head"><strong>Verifica SLE · freccia</strong><span class="stat-badge ${ok?'ok':'fail'}">${ok?'VERIFICATO':'NON VERIFICATO'}</span></div><div class="stat-kv"><span>δ<sub>max</sub></span><strong>${stFmt(Math.abs(deflection))} mm</strong></div><div class="stat-kv"><span>Limite L/${stFmt(n)}</span><strong>${stFmt(limit)} mm</strong></div><div class="stat-kv"><span>Sfruttamento</span><strong>${stFmt(eta)}%</strong></div>`;}
function calculateSectionCheck(maxM){
 if(Number.isFinite(maxM))LAST_MAX_M=maxM;
 const t=ST(),resBox=document.querySelector('#st-sec-result');if(!resBox)return;
 const secType=document.querySelector('#st-sec-type').value;
 document.querySelector('#st-sec-rect-fields').hidden=secType!=='rect';
 document.querySelector('#st-sec-custom-fields').hidden=secType!=='custom';
 let Wel=0;
 if(secType==='rect'){
  const b=stNum('st-sec-b')||120,h=stNum('st-sec-h')||240;
  Wel=(b*h*h)/6000;
 }else if(secType==='custom'){
  Wel=stNum('st-sec-wel')||1;
 }else if(STEEL_PROFILES[secType]){
  Wel=stNum('st-prof-wel');
 }
 const matVal=document.querySelector('#st-sec-mat').value;
 const matCustomWrap=document.querySelector('#st-sec-mat-custom-wrap');
 matCustomWrap.hidden=matVal!=='custom';
 const fyk=matVal==='custom'?stNum('st-sec-mat-custom'):Number(matVal),gammaM0=stNum('st-gamma-m0'),fyd=fyk/gammaM0;
 const profile=STEEL_PROFILES[secType],scheme=document.querySelector('#st-scheme').value,A=stNum('st-a'),Aeff=stNum('st-aeff'),Weff=stNum('st-weff'),Av=stNum('st-av'),Iz=stNum('st-iz'),It=stNum('st-it'),Iw=stNum('st-iw'),Lcry=stNum('st-lcry'),Lcrz=stNum('st-lcrz'),Lb=stNum('st-lb'),C1=stNum('st-c1'),McrManual=stNum('st-mcr-manual'),alphaY=stNum('st-alpha-y'),alphaZ=stNum('st-alpha-z'),alphaLT=stNum('st-alpha-lt'),gammaM1=stNum('st-gamma-m1'),Wpl=stNum('st-wpl'),E=stNum('st-e'),nu=.3,Ncomp=LAST_MAX_NCOMP;
 const classMode=document.querySelector('#st-ec3-class').value;let cl=Number(classMode);if(classMode==='auto')cl=ec3AutoClass(profile,fyk,Ncomp>1e-9);
 const profileH=stNum('st-prof-h'),profileTw=stNum('st-prof-tw'),profileTf=stNum('st-prof-tf');
 const missing=[];if(![1,2,3,4].includes(cl))missing.push(profile?'quote modificate: imposta manualmente la classe della sezione':'sezione personalizzata: imposta la classe della sezione');if(cl===4)missing.push(Aeff>0&&Weff>0?'classe 4: modello completo di sezione efficace e instabilità locale secondo EN 1993-1-5 non implementato':'classe 4: inserisci Aeff e Weff secondo EN 1993-1-5; resta necessaria la verifica di sezione efficace');if(cl<=2&&!(Wpl>0))missing.push('Wpl,y per classe 1–2');if(secType==='rect')missing.push('sezione rettangolare: verifiche EC3 di instabilità flesso-torsionale non disponibili');if(profile&&!(profileH>0&&profileTw>0&&profileTf>0))missing.push('completa le quote h, tw e tf del profilo');if(scheme!=='simple'&&!(McrManual>0))missing.push('Mcr per lo schema e i vincoli effettivi');if(!(It>0))missing.push('It (costante torsionale) da fonte verificata dopo la modifica delle quote');if(!(A>0&&Wel>0&&fyk>0&&gammaM0>=1&&gammaM1>=1&&Av>0&&Iz>0&&Iw>0&&Lcry>0&&Lcrz>0&&Lb>0&&C1>0&&alphaY>=0&&alphaZ>=0&&alphaLT>=0&&E>0))missing.push('completa le lunghezze di instabilità, le proprietà della sezione e i coefficienti');
 if(missing.length){resBox.innerHTML=`<div class="stat-verify-head"><strong>Verifica EN 1993-1-1 · dati richiesti</strong><span class="stat-badge fail">INCOMPLETA</span></div><p>${missing.map(esc).join('<br>')}</p>`;return;}
 const Acalc=cl===4?Aeff:A,Wy=cl===4?Weff:(cl<=2?Wpl:Wel),Ned=Math.abs(LAST_MAX_N),Med=LAST_MAX_M,Ved=LAST_MAX_V;
 // Units: A, Av cm²; W cm³; I, It cm⁴; Iw cm⁶; L m; E GPa.
 const NRk=Acalc*fyk/10,MRk=Wy*fyk/1000,VRd=Av*fyd/(10*Math.sqrt(3));
 const Ncr=(I,L)=>Math.PI**2*.01*E*I/L**2;
 const reduction=(lambda,alpha)=>{const phi=.5*(1+alpha*(lambda-.2)+lambda**2);return Math.min(1,1/(phi+Math.sqrt(Math.max(0,phi**2-lambda**2))));};
 const ncrY=Ncr(stNum('st-i'),Lcry),ncrZ=Ncr(Iz,Lcrz),lambdaY=Math.sqrt(Acalc*100*fyk/(ncrY*1000)),lambdaZ=Math.sqrt(Acalc*100*fyk/(ncrZ*1000)),chiY=reduction(lambdaY,alphaY),chiZ=reduction(lambdaZ,alphaZ),NbY=chiY*NRk/gammaM1,NbZ=chiZ*NRk/gammaM1;
 const E_N=E*1000,G_N=E_N/(2*(1+nu)),Iz_mm=Iz*1e4,It_mm=It*1e4,Iw_mm=Iw*1e6,Lb_mm=Lb*1000;
 const IY_mm=stNum('st-i')*1e4,Amm=Acalc*100,I0p=(IY_mm+Iz_mm)/Amm,NcrT=(G_N*It_mm+Math.PI**2*E_N*Iw_mm/(Lcrz*1000)**2)/I0p/1000,lambdaT=Math.sqrt(Amm*fyk/(NcrT*1000)),chiT=reduction(lambdaT,alphaZ),NbT=chiT*NRk/gammaM1;
 const Mcr=scheme==='simple'?C1*Math.PI**2*E_N*Iz_mm/(Lb_mm**2)*Math.sqrt(Iw_mm/Iz_mm+(Lb_mm**2*G_N*It_mm)/(Math.PI**2*E_N*Iz_mm))/1e6:McrManual;
 const lambdaLT=Math.sqrt(Wy*fyk/(Mcr*1000)),chiLT=reduction(lambdaLT,alphaLT),MbRd=chiLT*MRk/gammaM1,Mrd=MRk/gammaM0,Nrd=NRk/gammaM0;
 let Mrv=Mrd;if(cl<=2&&Ved>.5*VRd&&profile){const rhoV=(2*Ved/VRd-1)**2,Aw=(profileH-2*profileTf)*profileTw;Mrv=Math.max(0,(Wy*1000-rhoV*Aw**2/(4*profileTw))*fyk/(1e6*gammaM0));}
 const nRatio=Ncomp/NbY,ny=Ncomp/NbY,kyy=cl<=2?Math.min(1+(lambdaY-.2)*ny,1+.8*ny):Math.min(1+.6*lambdaY*ny,1+.6*ny),kzy=(cl<=2?.6:.8)*kyy,etaIntY=nRatio+kyy*Med/MbRd,etaIntZ=Ncomp/NbZ+kzy*Med/MbRd;
 const Wstress=cl<=2?Wel:Wy,sigma=10*Ned/Acalc+1000*Med/Wstress,tau=10*Ved/Av,sigmaEq=Math.sqrt(sigma**2+3*tau**2),etaEq=sigmaEq/fyd,etaSectionM=Med/Math.min(Mrd,Mrv),etaIntYr=Ncomp/NbY+kyy*Med/Math.min(MbRd,Mrv),etaIntZr=Ncomp/NbZ+kzy*Med/Math.min(MbRd,Mrv),etas=[Ned/Nrd,etaSectionM,Ved/VRd,etaEq,Ncomp/NbY,Ncomp/NbZ,Ncomp/NbT,Med/MbRd,etaIntYr,etaIntZr],eta=Math.max(...etas),ok=etas.every(Number.isFinite)&&eta<=1;
 const rows=[['Classe della sezione'+(classMode==='auto'?' (automatica EC3, ε = √(235/f_yk))':' (manuale)'),`Classe ${cl}`],['Sezione · normale (EN 1993-1-1 §6.2.1)',`${stFmt(Ned/Nrd*100)}%`],['Sezione · flessione ridotta dal taglio (EN 1993-1-1 §§6.2.5–6.2.8)',`${stFmt(etaSectionM*100)}%`],['Sezione · taglio (EN 1993-1-1 §6.2.6)',`${stFmt(Ved/VRd*100)}%`],['Interazione elastica N–M–V · von Mises',`${stFmt(etaEq*100)}%`],['Instabilità flessionale y (EN 1993-1-1 §6.3.1)',`${stFmt(Ncomp/NbY*100)}%`],['Instabilità flessionale z (EN 1993-1-1 §6.3.1)',`${stFmt(Ncomp/NbZ*100)}%`],['Instabilità torsionale (EN 1993-1-1 §6.3.1)',`${stFmt(Ncomp/NbT*100)}%`],['Instabilità flesso-torsionale (EN 1993-1-1 §6.3.2)',`${stFmt(Med/MbRd*100)}%`],['Interazione membro y (EN 1993-1-1 §6.3.3, Annex B)',`${stFmt(etaIntYr*100)}%`],['Interazione membro z (EN 1993-1-1 §6.3.3, Annex B)',`${stFmt(etaIntZr*100)}%`]];
 const badge=ok?'VERIFICATO':'NON VERIFICATO';
 resBox.innerHTML=`<div class="stat-verify-head"><strong>Verifiche di membratura EN 1993-1-1</strong><span class="stat-badge ${ok?'ok':'fail'}">${badge}</span></div>${rows.map(([a,b])=>`<div class="stat-kv"><span>${esc(a)}</span><strong>${b}</strong></div>`).join('')}<details><summary>Formule e valori di progetto</summary><p>f<sub>yd</sub>=f<sub>yk</sub>/γ<sub>M0</sub>; N<sub>pl,Rd</sub>=Af<sub>yk</sub>/γ<sub>M0</sub>; M<sub>c,Rd</sub>=W<sub>y</sub>f<sub>yk</sub>/γ<sub>M0</sub>; V<sub>pl,Rd</sub>=A<sub>v</sub>f<sub>yk</sub>/(√3γ<sub>M0</sub>); σ<sub>eq</sub>=√[(N<sub>Ed</sub>/A+M<sub>Ed</sub>/W<sub>el</sub>)²+3(V<sub>Ed</sub>/A<sub>v</sub>)²]; χ=1/[φ+√(φ²−λ̄²)], φ=0.5[1+α(λ̄−0.2)+λ̄²]; N<sub>b,Rd</sub>=χAf<sub>yk</sub>/γ<sub>M1</sub>; N<sub>cr,T</sub>=(GI<sub>t</sub>+π²EI<sub>w</sub>/L<sub>cr,z</sub>²)/i<sub>0</sub>²; M<sub>cr</sub>=C<sub>1</sub>π²EI<sub>z</sub>/L<sub>b</sub>²·√[I<sub>w</sub>/I<sub>z</sub>+L<sub>b</sub>²GI<sub>t</sub>/(π²EI<sub>z</sub>)]; λ̄<sub>LT</sub>=√(W<sub>y</sub>f<sub>yk</sub>/M<sub>cr</sub>); M<sub>b,Rd</sub>=χ<sub>LT</sub>W<sub>y</sub>f<sub>yk</sub>/γ<sub>M1</sub>. Le interazioni di membratura verificano N<sub>Ed</sub>/N<sub>b,Rd</sub>+k<sub>yy</sub>M<sub>y,Ed</sub>/M<sub>b,Rd</sub> e N<sub>Ed</sub>/N<sub>b,Rd</sub>+k<sub>zy</sub>M<sub>y,Ed</sub>/M<sub>b,Rd</sub>; si assume C<sub>my</sub>=1,0 per cautela. N<sub>Ed</sub>, M<sub>Ed</sub> e V<sub>Ed</sub> sono i massimi lungo la trave combinati tra loro: se cadono in sezioni diverse la verifica è cautelativa e può risultare non verificata anche quando ogni sezione, da sola, è a posto. Le formule sono espresse per sezioni I/H doppiamente simmetriche.</p><p>Domande: N<sub>Ed</sub>=${stFmt(Ned)} kN; M<sub>Ed</sub>=${stFmt(Med)} kN·m; V<sub>Ed</sub>=${stFmt(Ved)} kN; f<sub>yk</sub>=${stFmt(fyk)} MPa; γ<sub>M0</sub>=${stFmt(gammaM0)}; γ<sub>M1</sub>=${stFmt(gammaM1)}; M<sub>cr</sub>=${stFmt(Mcr)} kN·m; χ<sub>LT</sub>=${stFmt(chiLT)}.</p></details><p class="stat-note">Applicabile ai profili IPE/HEA doppiamente simmetrici, con flessione monoassiale e azioni SLU già combinate; i coefficienti γ sono quelli dell’Appendice Nazionale italiana impostati in questa versione. M<sub>cr</sub> automatico assume appoggi a forcella e carico al centro di taglio. Verifica di classe 4, sezione rettangolare/personalizzata, instabilità locale, torsione da momento torcente e verifiche di esercizio diverse dalla freccia non sono coperte: servono verifiche specifiche. Controllare classe, curve, lunghezze libere e vincoli in base al caso reale.</p>`;
}

function calculateStatic(){
 const t=ST(),err=document.querySelector('#st-error'),out=document.querySelector('#st-results');if(!err||!out)return;err.hidden=true;out.hidden=true;
 const L=stNum('st-length'),overhang=stNum('st-overhang'),E=stNum('st-e'),Ic=stNum('st-i'),Ac=stNum('st-a'),scheme=document.querySelector('#st-scheme').value,isOverhang=scheme==='overhang',bX=isOverhang?L-overhang:L,qOn=document.querySelector('#st-q-on').checked,qType=document.querySelector('#st-q-type').value,gOn=document.querySelector('#st-g-on').checked,rho=gOn?stNum('st-g-rho'):0,qGravity=gOn?rho*Ac*1e-4*9.80665/1000:0,tOn=document.querySelector('#st-t-on').checked,alpha=tOn?stNum('st-t-alpha')*1e-6:0,deltaT=tOn?stNum('st-t-delta'):0,pOn=document.querySelector('#st-p-on').checked,nOn=document.querySelector('#st-n-on').checked,mOn=document.querySelector('#st-m-on')?.checked,q=qOn?stNum('st-q'):0,qb=qOn&&qType==='linear'?stNum('st-qb'):q,xQ0=qOn?stNum('st-qx0'):0,xQ1=qOn?stNum('st-qx1'):L,P=pOn?stNum('st-p'):0,xP=pOn?stNum('st-px'):0,Hax=nOn?stNum('st-n'):0,xH=nOn?stNum('st-nx'):0,M0=mOn?stNum('st-m-val'):0,xM=mOn?stNum('st-mx'):0;
 if(!(L>0&&L<=1000&&Number.isFinite(E)&&E>0&&Number.isFinite(Ic)&&Ic>0&&Number.isFinite(Ac)&&Ac>0&&Number.isFinite(q)&&q>=0&&Number.isFinite(qb)&&qb>=0&&(!gOn||Number.isFinite(rho)&&rho>0)&&(!tOn||Number.isFinite(alpha)&&Number.isFinite(deltaT))&&Number.isFinite(P)&&P>=0&&Number.isFinite(Hax)&&(!mOn||Number.isFinite(M0))&&(!qOn||Number.isFinite(xQ0)&&Number.isFinite(xQ1)&&xQ0>=0&&xQ1<=L&&xQ1>xQ0)&&(!pOn||xP>=0&&xP<=L)&&(!nOn||xH>=0&&xH<=L)&&(!mOn||xM>=0&&xM<=L)&&(!isOverhang||Number.isFinite(overhang)&&overhang>0&&overhang<L))){err.textContent=t.err;err.hidden=false;return;}
 try{
  const xs0=Array.from({length:41},(_,i)=>L*i/40);if(isOverhang)xs0.push(bX);if(qOn)xs0.push(xQ0,xQ1);if(pOn)xs0.push(xP);if(nOn)xs0.push(xH);if(mOn)xs0.push(xM);xs0.sort((a,b)=>a-b);const xs=xs0.filter((x,i)=>!i||Math.abs(x-xs0[i-1])>1e-9),nn=xs.length,nd=3*nn,K=Array.from({length:nd},()=>Array(nd).fill(0)),F=Array(nd).fill(0),EA=E*1e9*Ac*1e-4,EI=E*1e9*Ic*1e-8;
  for(let e=0;e<nn-1;e++){const le=xs[e+1]-xs[e],a=EA/le,b=12*EI/le**3,c=6*EI/le**2,d=4*EI/le,f=2*EI/le,ke=[[a,0,0,-a,0,0],[0,b,c,0,-b,c],[0,c,d,0,-c,f],[-a,0,0,a,0,0],[0,-b,-c,0,b,-c],[0,c,f,0,-c,d]],ix=[3*e,3*e+1,3*e+2,3*(e+1),3*(e+1)+1,3*(e+1)+2];for(let i=0;i<6;i++)for(let j=0;j<6;j++)K[ix[i]][ix[j]]+=ke[i][j];const inside=qOn&&(xs[e]+xs[e+1])/2>=xQ0-1e-9&&(xs[e]+xs[e+1])/2<=xQ1+1e-9;if(inside||gOn){const slope=qOn?(qb-q)/(xQ1-xQ0):0,q0e=-((inside?q+slope*(xs[e]-xQ0):0)+qGravity)*1000,q1e=-((inside?q+slope*(xs[e+1]-xQ0):0)+qGravity)*1000,fe=[0,le*(7*q0e+3*q1e)/20,(le**2)*(3*q0e+2*q1e)/60,0,le*(3*q0e+7*q1e)/20,-(le**2)*(2*q0e+3*q1e)/60];for(let i=0;i<6;i++)F[ix[i]]+=fe[i];}if(tOn){const thermal=EA*alpha*deltaT;F[ix[0]]-=thermal;F[ix[3]]+=thermal;}}
  const at=x=>xs.findIndex(v=>Math.abs(v-x)<1e-8);if(pOn)F[3*at(xP)+1]-=P*1000;if(nOn)F[3*at(xH)]+=Hax*1000;if(mOn)F[3*at(xM)+2]+=M0*1000;const ib=isOverhang?at(bX):nn-1,fix=new Set();if(scheme==='simple'){[0,1,3*(nn-1)+1].forEach(i=>fix.add(i));}else if(scheme==='overhang'){[0,1,3*ib+1].forEach(i=>fix.add(i));}else if(scheme==='cantilever'){[0,1,2].forEach(i=>fix.add(i));}else if(scheme==='fixed'){[0,1,2,3*(nn-1),3*(nn-1)+1,3*(nn-1)+2].forEach(i=>fix.add(i));}else{[0,1,2,3*(nn-1)+1].forEach(i=>fix.add(i));}
  const free=Array.from({length:nd},(_,i)=>i).filter(i=>!fix.has(i)),sol=stSolve(free.map(i=>free.map(j=>K[i][j])),free.map(i=>F[i])),u=Array(nd).fill(0);free.forEach((i,k)=>u[i]=sol[k]);const R=K.map((row,i)=>row.reduce((s,v,j)=>s+v*u[j],0)-F[i]),Ra={h:R[0]/1000,v:R[1]/1000,m:R[2]/1000},Rb={h:R[3*ib]/1000,v:R[3*ib+1]/1000,m:R[3*ib+2]/1000},hasB=scheme!=='cantilever';
  const qTerms=x=>{const z=qOn?Math.max(0,Math.min(x,xQ1)-xQ0):0,slope=qOn?(qb-q)/(xQ1-xQ0):0,manualTotal=qOn?q*z+slope*z*z/2:0,manualFirst=qOn?q*z*z/2+slope*z*z*z/3:0,total=manualTotal+qGravity*x,firstMoment=manualFirst+qGravity*x*x/2;return[total,qOn?(x-xQ0)*manualTotal-manualFirst+qGravity*x*x/2:firstMoment];},V=(x,side='right')=>Ra.v+(isOverhang&&(x>bX+1e-9||(side==='right'&&Math.abs(x-bX)<1e-9))?Rb.v:0)-qTerms(x)[0]-(pOn&&(xP<x-1e-9||(side==='right'&&Math.abs(xP-x)<1e-9))?P:0),N=(x,side='right')=>-Ra.h-(nOn&&(xH<x-1e-9||(side==='right'&&Math.abs(xH-x)<1e-9))?Hax:0),M=(x,side='right')=>-Ra.m+Ra.v*x+(isOverhang?Rb.v*Math.max(0,x-bX):0)-qTerms(x)[1]-(pOn?P*Math.max(0,x-xP):0)-(mOn&&(x>xM+1e-9||(side==='right'&&Math.abs(x-xM)<1e-9))?M0:0);
  const sumV=Ra.v+(hasB?Rb.v:0),sumH=Ra.h+(hasB?Rb.h:0),verticalResidual=sumV-qTerms(L)[0]-P,horizontalResidual=sumH+Hax,tolerance=1e-5*Math.max(1,Math.abs(sumV),Math.abs(sumH),qTerms(L)[0],P,Math.abs(Hax),Math.abs(M0));if(![Ra.h,Ra.v,Ra.m,Rb.h,Rb.v,Rb.m].every(Number.isFinite)||Math.abs(verticalResidual)>tolerance||Math.abs(horizontalResidual)>tolerance)throw Error('equilibrium');
  const Np=Array.from({length:401},(_,i)=>{const x=L*i/400;return{x,y:N(x,i===0?'right':'left')}}),Vp=Array.from({length:401},(_,i)=>{const x=L*i/400;return{x,y:V(x,i===0?'right':'left')}});if(pOn){if(xP>1e-7&&xP<L-1e-7){Np.push({x:xP,y:N(xP,'left')},{x:xP,y:N(xP,'right')});Vp.push({x:xP,y:V(xP,'left')},{x:xP,y:V(xP,'right')});}else if(xP<=1e-7){Vp.push({x:0,y:V(0,'right')});}else{Vp.push({x:L,y:V(L,'left')});}}if(isOverhang)Vp.push({x:bX,y:V(bX,'left')},{x:bX,y:V(bX,'right')});if(nOn){if(xH>1e-7&&xH<L-1e-7){Np.push({x:xH,y:N(xH,'left')},{x:xH,y:N(xH,'right')});}else if(xH<=1e-7){Np.push({x:0,y:N(0,'right')});}else{Np.push({x:L,y:N(L,'left')});}}if(qOn)Vp.push({x:xQ0,y:V(xQ0,'left')},{x:xQ1,y:V(xQ1,'left')});Np.sort((a,b)=>a.x-b.x);Vp.sort((a,b)=>a.x-b.x);const Mp=Array.from({length:401},(_,i)=>{const x=L*i/400;return{x,y:M(x,i===0?'right':'left')}});if(isOverhang)Mp.push({x:bX,y:M(bX,'left')});if(pOn)Mp.push({x:xP,y:M(xP,'left')});if(qOn)Mp.push({x:xQ0,y:M(xQ0,'left')},{x:xQ1,y:M(xQ1,'left')});if(mOn){if(xM>1e-7&&xM<L-1e-7){Mp.push({x:xM,y:M(xM,'left')},{x:xM,y:M(xM,'right')});}else if(xM<=1e-7){Mp.push({x:0,y:M(0,'right')});}else{Mp.push({x:L,y:M(L,'left')});}}Mp.sort((a,b)=>a.x-b.x);const Dp=[];let e=0;for(let i=0;i<=400;i++){const x=L*i/400;while(e<nn-2&&x>xs[e+1])e++;const le=xs[e+1]-xs[e],s=Math.max(0,Math.min(1,(x-xs[e])/le)),v1=u[3*e+1],r1=u[3*e+2],v2=u[3*(e+1)+1],r2=u[3*(e+1)+2],v=(1-3*s*s+2*s**3)*v1+le*(s-2*s*s+s**3)*r1+(3*s*s-2*s**3)*v2+le*(-s*s+s**3)*r2;Dp.push({x,y:-v*1000});}
  const kv=(label,value,unit)=>`<div class="stat-kv"><span>${esc(label)}</span><strong>${stFmt(value)} ${unit}</strong></div>`;document.querySelector('#st-reactions').innerHTML=`<h4>${esc(t.aSupport)}</h4>${kv(t.horizontal,Ra.h,'kN')}${kv(t.vertical,Ra.v,'kN')}${kv(t.moment,Ra.m,'kN·m')}<h4>${esc(t.bSupport)}</h4>${hasB?kv(t.horizontal,Rb.h,'kN')+kv(t.vertical,Rb.v,'kN')+kv(t.moment,Rb.m,'kN·m'):`<p>${esc(t.none)}</p>`}`;
  // Include exact stationary points of M(x): dM/dx = V(x) = 0 on each
  // interval without a point action. This avoids relying on the plotting grid.
  const breaks=[...new Set([0,L,...xs,...(qOn?[xQ0,xQ1]:[]),...(pOn?[xP]:[]),...(mOn?[xM]:[]),...(isOverhang?[bX]:[])])].sort((a,b)=>a-b);
  for(let j=0;j<breaks.length-1;j++){
   let lo=breaks[j],hi=breaks[j+1];if(hi-lo<1e-10)continue;
   let vlo=V(lo,'right'),vhi=V(hi,'left');if(!Number.isFinite(vlo)||!Number.isFinite(vhi)||vlo===0||vhi===0||vlo*vhi>0)continue;
   for(let k=0;k<60;k++){const mid=(lo+hi)/2,vm=V(mid,'right');if((vm>0)===(vlo>0)){lo=mid;vlo=vm;}else hi=mid;}
   const xr=(lo+hi)/2;Mp.push({x:xr,y:M(xr,'right')});
  }
  Mp.sort((a,b)=>a.x-b.x);const nmax=stPeak(Np),vmax=stPeak(Vp),mmax=stPeak(Mp),dmax=stPeak(Dp);document.querySelector('#st-maxima').innerHTML=kv(t.maxN,Math.abs(nmax.y),'kN')+`<p>${esc(t.at)} ${stFmt(nmax.x)} m · ${esc(t.tension)}</p>`+kv(t.maxV,Math.abs(vmax.y),'kN')+`<p>${esc(t.at)} ${stFmt(vmax.x)} m</p>`+kv(t.maxM,Math.abs(mmax.y),'kN·m')+`<p>${esc(t.at)} ${stFmt(mmax.x)} m · M = ${mmax.y>0?'+':''}${stFmt(mmax.y)} kN·m</p>`+kv(t.maxD,Math.abs(dmax.y),'mm')+`<p>${esc(t.at)} ${stFmt(dmax.x)} m · ${esc(dmax.y>=0?t.down:t.up)}</p>`;
  stPlot(document.querySelector('#st-n-plot'),Np,'kN',L,false,'N (kN)');stPlot(document.querySelector('#st-v-plot'),Vp,'kN',L,false,'V (kN)');stPlot(document.querySelector('#st-m-plot'),Mp,'kN·m',L,true,'M (kN·m)');stPlot(document.querySelector('#st-d-plot'),Dp,'mm',L,true,'v (mm)');
  if(ACTIVE_STATIC_CASE==='ULS'){LAST_MAX_N=nmax.y;LAST_MAX_NCOMP=Math.max(0,-Math.min(...Np.map(p=>p.y)));LAST_MAX_V=Math.abs(vmax.y);calculateSectionCheck(Math.abs(mmax.y));}else calculateSLECheck(dmax.y,L);
  out.hidden=false;
 }catch(e){err.textContent=t.err;err.hidden=false;}
}
let staticDebounceTimer=null;
function scheduleStaticCalc(immediate=false){
 if(staticDebounceTimer){clearTimeout(staticDebounceTimer);staticDebounceTimer=null;}
 if(immediate){renderStaticScheme();calculateStatic();return;}
 staticDebounceTimer=setTimeout(()=>{staticDebounceTimer=null;renderStaticScheme();calculateStatic();},100);
}

function exportStaticPNG(){
 const plots=['#st-n-plot svg','#st-v-plot svg','#st-m-plot svg','#st-d-plot svg'];
 const svgs=plots.map(s=>document.querySelector(s)).filter(Boolean);
 if(!svgs.length)return;
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d'),dpr=2,W=720,H=260*svgs.length+40;
 canvas.width=W*dpr;canvas.height=H*dpr;ctx.scale(dpr,dpr);
 ctx.fillStyle='#ffffff';ctx.fillRect(0,0,W,H);
 let yOffset=20;
 let loaded=0;
 svgs.forEach((svg,i)=>{
  const xml=new XMLSerializer().serializeToString(svg);
  const blob=new Blob([xml],{type:'image/svg+xml;charset=utf-8'});
  const url=URL.createObjectURL(blob);
  const img=new Image();
  img.onload=()=>{
   ctx.drawImage(img,10,yOffset,700,240);
   yOffset+=260;URL.revokeObjectURL(url);loaded++;
   if(loaded===svgs.length){
    const a=document.createElement('a');a.download='diagrammi-struttura.png';a.href=canvas.toDataURL('image/png');a.click();
    if(typeof showToast==='function')showToast(LANG==='en'?'Diagrams downloaded!':'Diagrammi scaricati in PNG!');
   }
  };
  img.src=url;
 });
}

function printStaticReport(){
 const meta=document.querySelector('#st-print-meta');
 if(meta)meta.textContent=`${LANG==='en'?'Date:':'Data:'} ${new Date().toLocaleDateString(LANG==='en'?'en-US':'it-IT')} · Calcolatore · Tommaso Mastrobattista`;
 window.print();
}

document.querySelector('#st-scheme').addEventListener('change',()=>{scheduleStaticCalc(true);});
document.querySelector('#st-q-type').addEventListener('change',()=>{scheduleStaticCalc(true);});
[['st-q-on','st-q-fields'],['st-g-on','st-g-fields'],['st-t-on','st-t-fields'],['st-p-on','st-p-fields'],['st-n-on','st-n-fields'],['st-m-on','st-m-fields']].forEach(([a,b])=>{
 const el=document.querySelector('#'+a);
 if(el)el.addEventListener('change',()=>{const f=document.querySelector('#'+b);if(f)f.hidden=!el.checked;scheduleStaticCalc(true);});
});
let staticPreviousLength=stNum('st-length');
document.querySelector('#st-length').addEventListener('input',()=>{
 const next=stNum('st-length'),end=stNum('st-qx1');
 if(Number.isFinite(next)&&next>0&&Number.isFinite(staticPreviousLength)&&Math.abs(end-staticPreviousLength)<1e-9)document.querySelector('#st-qx1').value=String(next);
 staticPreviousLength=next;
});
document.querySelectorAll('#mode-static input').forEach(e=>e.addEventListener('input',()=>scheduleStaticCalc(false)));
function syncSectionProperties(){
 const type=document.querySelector('#st-sec-type').value;
 if(STEEL_PROFILES[type]){const p=STEEL_PROFILES[type];
  // These are the actual geometric inputs used by the beam solver and EC3 checks.
  document.querySelector('#st-a').value=String(p.A);
  document.querySelector('#st-i').value=String(p.I);
  for(const [id,key] of [['st-prof-h','h'],['st-prof-b','b'],['st-prof-tw','tw'],['st-prof-tf','tf'],['st-prof-r','r'],['st-prof-wel','Wel'],['st-wpl','Wpl'],['st-av','Av'],['st-iz','Iz'],['st-it','It'],['st-iw','Iw'],['st-alpha-y','alphaY'],['st-alpha-z','alphaZ']])document.querySelector('#'+id).value=String(p[key]);
  document.querySelector('#st-alpha-lt').value=p.h/p.b<=2?'0.21':'0.34';
  document.querySelector('#st-aeff').value='';document.querySelector('#st-weff').value='';
  document.querySelector('#st-ec3-class').value='auto';
 }else{
  for(const id of ['st-prof-h','st-prof-b','st-prof-tw','st-prof-tf','st-prof-r'])document.querySelector('#'+id).value='';
  for(const id of ['st-wpl','st-aeff','st-weff','st-av','st-iz','st-it','st-iw'])document.querySelector('#'+id).value='';
  document.querySelector('#st-alpha-y').value='0.21';document.querySelector('#st-alpha-z').value='0.34';document.querySelector('#st-alpha-lt').value='0.34';
  document.querySelector('#st-ec3-class').value='auto';
  if(type==='rect'){
   document.querySelector('#st-sec-b').value='120';document.querySelector('#st-sec-h').value='240';document.querySelector('#st-prof-wel').value='';
   const b=120,h=240;document.querySelector('#st-a').value=String(b*h/100);document.querySelector('#st-i').value=String(b*h**3/120000);
  }else if(type==='custom'){
   document.querySelector('#st-sec-wel').value='200';document.querySelector('#st-prof-wel').value='';
   document.querySelector('#st-a').value='10';document.querySelector('#st-i').value='800';
  }
 }
}
function recalculateISectionFromDimensions(){
 const h=stNum('st-prof-h'),b=stNum('st-prof-b'),tw=stNum('st-prof-tw'),tf=stNum('st-prof-tf'),r=stNum('st-prof-r');
 const bad=!(h>0&&b>tw&&tw>0&&tf>0&&h>2*tf&&r>=0&&r<=Math.min((h-2*tf)/2,(b-tw)/2));
 if(bad){for(const id of ['st-a','st-i','st-prof-wel','st-wpl','st-av','st-iz','st-it','st-iw'])document.querySelector('#'+id).value='';return false;}
 const half=h/2,yFlange=half-tf,rad=r,n=1200,step=half/n;
 const width=y=>{if(y>=yFlange)return b/2;if(rad>0&&y>yFlange-rad){const d=y-(yFlange-rad);return tw/2+rad-Math.sqrt(Math.max(0,rad*rad-d*d));}return tw/2;};
 const integ=fn=>{let sum=fn(0)+fn(half);for(let i=1;i<n;i++)sum+=(i%2?4:2)*fn(i*step);return sum*step/3;};
 const A=4*integ(y=>width(y)),Iy=4*integ(y=>width(y)*y*y),Iz=4/3*integ(y=>width(y)**3),Wpl=4*integ(y=>width(y)*y),Wel=Iy/half;
 const Av=A-2*b*tf+(tw+2*r)*tf,Iw=tf*b**3*(h-tf)**2/24;
 const set=(id,v)=>document.querySelector('#'+id).value=String(Number((v).toPrecision(8)));
 set('st-a',A/100);set('st-i',Iy/1e4);set('st-prof-wel',Wel/1000);set('st-wpl',Wpl/1000);set('st-av',Av/100);set('st-iz',Iz/1e4);document.querySelector('#st-it').value='';set('st-iw',Iw/1e6);
 return true;
}
document.querySelector('#st-sec-type')?.addEventListener('change',()=>{syncSectionProperties();scheduleStaticCalc(true);});
document.querySelector('#st-sec-mat')?.addEventListener('change',()=>{if(ACTIVE_STATIC_CASE==='ULS')calculateSectionCheck();});
document.querySelectorAll('#st-sec-b,#st-sec-h').forEach(e=>e?.addEventListener('input',()=>{if(document.querySelector('#st-sec-type').value==='rect'){const b=stNum('st-sec-b'),h=stNum('st-sec-h');if(b>0&&h>0){document.querySelector('#st-a').value=String(b*h/100);document.querySelector('#st-i').value=String(b*h**3/120000);}}scheduleStaticCalc(false);}));
document.querySelectorAll('#st-prof-h,#st-prof-b,#st-prof-tw,#st-prof-tf,#st-prof-r,#st-prof-wel,#st-wpl,#st-aeff,#st-weff,#st-av,#st-iz,#st-it,#st-iw,#st-alpha-y,#st-alpha-z,#st-alpha-lt').forEach(e=>e?.addEventListener('input',()=>scheduleStaticCalc(false)));
document.querySelectorAll('#st-prof-h,#st-prof-b,#st-prof-tw,#st-prof-tf,#st-prof-r').forEach(e=>e?.addEventListener('input',()=>{if(STEEL_PROFILES[document.querySelector('#st-sec-type').value]){if(recalculateISectionFromDimensions())document.querySelector('#st-ec3-class').value='';}scheduleStaticCalc(false);}));
document.querySelectorAll('#st-sec-wel,#st-sec-mat-custom,#st-gamma-m0').forEach(e=>e?.addEventListener('input',()=>{if(ACTIVE_STATIC_CASE==='ULS')calculateSectionCheck();}));
document.querySelector('#st-calculate').addEventListener('click',()=>scheduleStaticCalc(true));
document.querySelector('#st-case-uls')?.addEventListener('click',()=>switchStaticCase('ULS'));
document.querySelector('#st-case-sls')?.addEventListener('click',()=>switchStaticCase('SLE'));
document.querySelector('#st-sle-limit')?.addEventListener('input',()=>{if(ACTIVE_STATIC_CASE==='SLE')scheduleStaticCalc(false);});
document.querySelector('#st-export-png')?.addEventListener('click',exportStaticPNG);
document.querySelector('#st-print-report')?.addEventListener('click',printStaticReport);
window.addEventListener('resize',()=>{if(typeof MODE!=='undefined'&&MODE==='static')scheduleStaticCalc(false);});
syncSectionProperties();staticTranslate();if(typeof MODE!=='undefined'&&MODE==='static')scheduleStaticCalc(true);
