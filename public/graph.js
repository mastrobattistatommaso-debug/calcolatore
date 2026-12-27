/* Studio di funzione e grafici: caricato in lazy-load solo quando si apre
   la scheda «Studio di funzione» (vedi loadGraph() in app.js).
   Usa le funzioni e le variabili globali definite in app.js
   (LANG, T/T2, $, fmt, esc, MODE, ...). */
/* Grafici: parser matematico sicuro (nessuna esecuzione di codice arbitrario) e analisi numerica didattica. */
const GRAPH_TEXT={
 it:{title:'Grafici e studio di funzione',intro:'Inserisci una funzione di x per esplorarne il grafico e le proprietà, passo dopo passo.',fn:'Funzione o disequazione',placeholder:'Es. (x+1)/(x-2)',help:'Usa x^2 per le potenze, sqrt(x) per le radici, abs(x) per il valore assoluto e (x+1)/(x-2) per le frazioni. Premi Invio per disegnare.',xmin:'x minimo',xmax:'x massimo',draw:'Disegna',try:'Esempi:',plot:'Grafico di f(x)',tip:'Tocca il grafico per leggere le coordinate. Trascina per spostarti, usa +/− per lo zoom e Ripristina per tornare alla vista iniziale.',study:'Studio della funzione',approx:'Dominio, zeri e soluzioni sono stime numeriche limitate all’intervallo scelto; verifica analiticamente estremi, punti esclusi e casi vicini.',learn:'Come leggere lo studio di funzione',learnHtml:'<ul><li><b>Dominio osservato:</b> l’insieme dei punti dell’intervallo in cui la funzione può essere calcolata. È una stima campionata, non una dimostrazione dei punti esclusi.</li><li><b>Intersezioni:</b> gli zeri sono i punti in cui il grafico incontra l’asse x; l’intercetta y è f(0), se definita.</li><li><b>Crescenza ed estremi:</b> la pendenza è stimata numericamente. I punti di massimo e minimo trovati sono locali e approssimati.</li><li><b>Limiti visualizzati:</b> descrivono solo i valori agli estremi dell’intervallo scelto, non i limiti matematici esatti.</li><li><b>Concavità e flessi:</b> la seconda derivata è stimata con differenze numeriche; usa il risultato come indizio, poi verifica analiticamente.</li><li><b>Consiglio:</b> prova esempi diversi e restringi l’intervallo per osservare meglio dettagli e discontinuità.</li></ul>',coords:(x,y)=>`x = ${gf(x)} · y = ${gf(y)}`,items:[['Dominio nel range (stima)',''],['Zeri (f(x)=0)',''],['Intersezione con asse y',''],['Andamento nell’intervallo',''],['Estremi locali stimati',''],['Valori agli estremi visibili',''],['Possibili discontinuità / punti esclusi',''],['Concavità e flessi stimati',''],['Simmetria',''],['Segno negli intervalli',''],['Soluzioni della disequazione','']],err:'Controlla la funzione e l’intervallo. Esempio valido: x^2 - 4.',invalid:'Funzione non valida. Controlla sintassi e argomenti.',rangeErr:'Intervallo non valido: il minimo deve essere minore del massimo.',noRoots:'Nessuno zero rilevato',noExt:'Nessun estremo rilevato',none:'non definita',inc:'crescente',dec:'decrescente',mixed:'non monotona',domain:(a,b,n,intervals)=>`${n}% dei campioni definiti; D nel range [${gf(a)}, ${gf(b)}] ≈ ${intervals}`,roots:v=>v.length?v.map(x=>`x ≈ ${gf(x)}`).join('; '):'Nessuno zero rilevato',ext:v=>v.length?v.map(e=>`${e.type} (${gf(e.x)}, ${gf(e.y)})`).join('; '):'Nessun estremo rilevato',intercept:v=>v===null?'non definita':`(0, ${gf(v)})`,trend:v=>v==='inc'?'crescente':v==='dec'?'decrescente':'non monotona',ends:(a,b)=>`f(a) ≈ ${gf(a)}; f(b) ≈ ${gf(b)}`,examples:['Parabola','Seno','Iperbole','Gaussiana','Radice','Logaritmo','Valore assoluto','Disequazione']},
 en:{title:'Graphs and function study',intro:'Enter a function of x to explore its graph and properties step by step.',fn:'Function or inequality',placeholder:'E.g. (x+1)/(x-2)',help:'Use x^2 for powers, sqrt(x) for roots, abs(x) for absolute value and (x+1)/(x-2) for fractions. Press Enter to plot.',xmin:'x minimum',xmax:'x maximum',draw:'Plot',try:'Try:',plot:'Graph of f(x)',tip:'Tap the graph to read coordinates. Drag to pan, use +/− to zoom, and Reset to restore the original view.',study:'Function study',approx:'Domain, roots and solutions are numerical estimates limited to the selected interval; verify endpoints, excluded points and close cases analytically.',learn:'How to read the function study',learnHtml:'<ul><li><b>Sampled domain:</b> points in the interval where the function can be evaluated. This is sampled evidence, not a proof of excluded points.</li><li><b>Intercepts:</b> roots are where the graph crosses the x-axis; the y-intercept is f(0), when defined.</li><li><b>Monotonicity and extrema:</b> slope is estimated numerically. Detected maxima and minima are local and approximate.</li><li><b>Visible endpoint values:</b> these describe only the selected interval endpoints, not exact mathematical limits.</li><li><b>Concavity and inflections:</b> the second derivative is estimated numerically; treat it as a clue and verify analytically.</li><li><b>Tip:</b> try different examples and narrow the interval to inspect details and discontinuities.</li></ul>',coords:(x,y)=>`x = ${gf(x)} · y = ${gf(y)}`,items:[['Domain in range (estimate)',''],['Roots (f(x)=0)',''],['Y-intercept',''],['Trend in interval',''],['Estimated local extrema',''],['Values at visible endpoints',''],['Possible discontinuities / excluded points',''],['Estimated concavity and inflections',''],['Symmetry',''],['Sign on intervals',''],['Inequality solution','']],err:'Check the function and interval. Valid example: x^2 - 4.',invalid:'Invalid function. Check the syntax and arguments.',rangeErr:'Invalid interval: minimum must be less than maximum.',noRoots:'No roots detected',noExt:'No extrema detected',none:'undefined',inc:'increasing',dec:'decreasing',mixed:'not monotonic',domain:(a,b,n,intervals)=>`${n}% of samples defined; D in range [${gf(a)}, ${gf(b)}] ≈ ${intervals}`,roots:v=>v.length?v.map(x=>`x ≈ ${gf(x)}`).join('; '):'No roots detected',ext:v=>v.length?v.map(e=>`${e.type} (${gf(e.x)}, ${gf(e.y)})`).join('; '):'No extrema detected',intercept:v=>v===null?'undefined':`(0, ${gf(v)})`,trend:v=>v==='inc'?'increasing':v==='dec'?'decreasing':'not monotonic',ends:(a,b)=>`f(a) ≈ ${gf(a)}; f(b) ≈ ${gf(b)}`,examples:['Parabola','Sine','Hyperbola','Gaussian','Square root','Logarithm','Absolute value','Inequality']}
};
const GTR=()=>GRAPH_TEXT[LANG]||GRAPH_TEXT.it;
function gf(v){if(!Number.isFinite(v))return'—';if(Math.abs(v)<1e-12)return'0';return Number(v.toPrecision(5)).toLocaleString(LANG==='en'?'en-US':'it-IT',{maximumSignificantDigits:5});}
function graphExpandFractions(source){
 const glyphs={'½':'(1/2)','⅓':'(1/3)','⅔':'(2/3)','¼':'(1/4)','¾':'(3/4)','⅕':'(1/5)','⅖':'(2/5)','⅗':'(3/5)','⅘':'(4/5)','⅙':'(1/6)','⅚':'(5/6)','⅛':'(1/8)','⅜':'(3/8)','⅝':'(5/8)','⅞':'(7/8)'};
 function expand(s){let out='';for(let i=0;i<s.length;){let macro=['\\dfrac','\\tfrac','\\frac'].find(m=>s.startsWith(m,i));if(!macro){const ch=s[i++];out+=glyphs[ch]|| (ch==='⁄'?'/':ch);continue;}i+=macro.length;while(/\s/.test(s[i]||'')&&i<s.length)i++;const read=()=>{if(s[i]!=='{')throw Error('fraction');let depth=0,start=++i;for(;i<s.length;i++){if(s[i]==='{')depth++;else if(s[i]==='}'&&depth===0){const body=s.slice(start,i);i++;return body;}else if(s[i]==='}')depth--;}throw Error('fraction');};const num=read();while(/\s/.test(s[i]||'')&&i<s.length)i++;const den=read();if(!num.trim()||!den.trim())throw Error('fraction');out+='(('+expand(num)+')/('+expand(den)+'))';}return out;}
 return expand(String(source).replace(/\\left\|/g,'|').replace(/\\right\|/g,'|'));
}
function graphParseInequality(source){
 let s=graphExpandFractions(source).replace(/\\leq?/g,'<=').replace(/\\geq?/g,'>=').replace(/\\lt\b/g,'<').replace(/\\gt\b/g,'>').replace(/≤/g,'<=').replace(/≥/g,'>=');
 let depth=0,found=null;for(let i=0;i<s.length;i++){const ch=s[i];if(ch==='('||ch==='['||ch==='{')depth++;else if(ch===')'||ch===']'||ch==='}')depth--;else if(depth===0&&(ch==='<'||ch==='>')){if(found)throw Error('chain');const op=s[i+1]==='='?s.slice(i,i+2):ch;found={op,index:i,length:op.length};i+=op.length-1;}}
 if(!found)return null;const left=s.slice(0,found.index).trim(),right=s.slice(found.index+found.length).trim();if(!left||!right)throw Error('relation');return{op:found.op,left,right,leftFn:graphCompile(left),rightFn:graphCompile(right)};
}
function graphCompile(source){
 source=source.replace(/(\d+),(\d+)/g,(m,a,b,off,str)=>{
  /* In min(1,2) la virgola separa gli argomenti, non è decimale:
     se il numero segue subito '(' o ',' non convertirla. */
  let k=off-1;while(k>=0&&/\s/.test(str[k]))k--;
  return (str[k]==='('||str[k]===',')?m:a+'.'+b;});
 let tokens=graphExpandFractions(source).toLowerCase().replace(/π/g,'pi').replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').match(/(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?|[a-z]+|[()+\-*/^%,|]/g)||[];
 const expanded=graphExpandFractions(source),compact=expanded.toLowerCase().replace(/\s+/g,'').replace(/π/g,'pi').replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-');
 if(tokens.join('')!==compact)throw Error('token');
 let i=0;const peek=()=>tokens[i],take=()=>tokens[i++];
 const funcs={sin:Math.sin,cos:Math.cos,tan:Math.tan,asin:Math.asin,acos:Math.acos,atan:Math.atan,sinh:Math.sinh,cosh:Math.cosh,tanh:Math.tanh,sqrt:Math.sqrt,cbrt:Math.cbrt,abs:Math.abs,exp:Math.exp,ln:Math.log,log:Math.log10,log10:Math.log10,floor:Math.floor,ceil:Math.ceil,round:Math.round,sign:Math.sign},funcs2={min:Math.min,max:Math.max,pow:Math.pow,hypot:Math.hypot,atan2:Math.atan2};
 function expr(){let n=term();while(peek()==='+'||peek()==='-'){let op=take(),r=term(),l=n;n=x=>op==='+'?l(x)+r(x):l(x)-r(x);}return n;}
 function begins(){return peek()!==undefined&&(peek()==='('||peek()==='x'||peek()==='pi'||peek()==='e'||/^\d/.test(peek())||(Object.hasOwn(funcs,peek())||Object.hasOwn(funcs2,peek())));}
 function term(){let n=unary();while(peek()==='*'||peek()==='/'||peek()==='%'||begins()){let op=(peek()==='*'||peek()==='/'||peek()==='%')?take():'*',r=unary(),l=n;n=x=>op==='*'?l(x)*r(x):op==='/'?l(x)/r(x):op==='%'?l(x)%r(x):l(x)*r(x);}return n;}
 function unary(){if(peek()==='+'){take();return unary();}if(peek()==='-'){take();const a=unary();return x=>-a(x);}return power();}
 function power(){let n=atom();if(peek()==='^'){take();const r=unary(),l=n;n=x=>Math.pow(l(x),r(x));}return n;}
 function atom(){const t=take();if(t===undefined)throw Error('end');if(t==='('){const n=expr();if(take()!==')')throw Error('paren');return n;}if(t==='|'){const n=expr();if(take()!=='|')throw Error('abs');return x=>Math.abs(n(x));}if(t==='x')return x=>x;if(t==='pi')return()=>Math.PI;if(t==='e')return()=>Math.E;if(/^\d/.test(t)){const v=Number(t);return()=>v;}if(Object.hasOwn(funcs,t)||Object.hasOwn(funcs2,t)){let arg;if(peek()==='('){take();arg=expr();if(Object.hasOwn(funcs2,t)){if(take()!==',')throw Error('args');const arg2=expr();if(take()!==')')throw Error('paren');const f=funcs2[t];return x=>f(arg(x),arg2(x));}if(take()!==')')throw Error('paren');}else{if(Object.hasOwn(funcs2,t))throw Error('args');arg=unary();}const f=funcs[t];return x=>f(arg(x));}throw Error('atom');}
 const fn=expr();if(i!==tokens.length)throw Error('extra');return x=>{const y=fn(x);return Number.isFinite(y)?y:NaN;};
}
let GSTATE={fn:'x^2 - 4',min:-5,max:5,pan:0,scale:1,drag:null};
function graphStudy(fn,a,b,samples){
 const N=1600,dx=(b-a)/N,vals=[],absVals=[];let good=0,roots=[],ext=[],jumps=[];
 for(let j=0;j<=N;j++){const x=a+j*dx,y=fn(x);vals.push({x,y});if(Number.isFinite(y)){good++;absVals.push(Math.abs(y));}}
 absVals.sort((x,y)=>x-y);const typical=absVals[Math.floor(absVals.length*.5)]||1,scale=absVals[Math.floor(absVals.length*.9)]||1;
 const bisect=(lo,hi,fnv)=>{let fl=fnv(lo);for(let k=0;k<60;k++){const mid=(lo+hi)/2,fm=fnv(mid);if(!Number.isFinite(fm))break;if(fm===0)return mid;if(fl*fm<=0)hi=mid;else{lo=mid;fl=fm;}}return(lo+hi)/2;};
 const rootTol=Math.max(1e-14,scale*1e-7),dedupe=(arr,x)=>!arr.some(v=>Math.abs(v-x)<dx*2);
 for(let j=1;j<=N;j++){const p=vals[j-1],q=vals[j];if(!Number.isFinite(p.y)||!Number.isFinite(q.y))continue;
  /* Funzioni a gradini (floor): y=0 per un intero intervallo di
     campioni non è una lista di zeri distinti: conta solo l'inizio
     del tratto a zero. */
  if(p.y===0&&(j===1||vals[j-2].y!==0)&&dedupe(roots,p.x))roots.push(p.x);
  if(q.y===0&&p.y!==0&&dedupe(roots,q.x))roots.push(q.x);if(p.y*q.y<0){const r=bisect(p.x,q.x,fn),y=fn(r);if(Number.isFinite(y)&&Math.abs(y)<=rootTol&&dedupe(roots,r))roots.push(r);}
  const opposite=p.y*q.y<0,large=Math.min(Math.abs(p.y),Math.abs(q.y))>Math.max(1e-8,scale*12),prev=vals[j-2]?.y,next=vals[j+1]?.y,spike=!opposite&&Number.isFinite(prev)&&Number.isFinite(next)&&large&&Math.min(Math.abs(p.y),Math.abs(q.y))>Math.max(Math.abs(prev),Math.abs(next))*2;
  if(((opposite&&large)||spike)&&dedupe(jumps,(p.x+q.x)/2))jumps.push((p.x+q.x)/2);
 }
 for(let j=1;j<N;){if(Number.isFinite(vals[j].y)){j++;continue;}const first=j;while(j<=N&&!Number.isFinite(vals[j].y))j++;const left=vals[first-1],right=vals[j];if(left&&right&&Number.isFinite(left.y)&&Number.isFinite(right.y)&&left.y*right.y<0&&Math.min(Math.abs(left.y),Math.abs(right.y))>Math.max(1e-8,typical*12)){const x=(left.x+right.x)/2;if(dedupe(jumps,x))jumps.push(x);}}
 if(Number.isFinite(vals[0].y)&&Math.abs(vals[0].y)<=rootTol&&dedupe(roots,a))roots.push(a);
 if(Number.isFinite(vals[N].y)&&Math.abs(vals[N].y)<=rootTol&&dedupe(roots,b))roots.push(b);
 const der=(x,h)=>{h=h||Math.max(1e-7,Math.abs(x)*1e-7,dx*.04);const u=fn(x+h),l=fn(x-h);return Number.isFinite(u)&&Number.isFinite(l)?(u-l)/(2*h):NaN;};
 let pd=NaN,px=a;for(let j=1;j<N;j++){const x=vals[j].x,d=der(x);if(!Number.isFinite(d)||Math.abs(d)<1e-10)continue;
  if(Number.isFinite(pd)&&d*pd<0){const r=bisect(px,x,z=>der(z)),y=fn(r),left=der(r-Math.max(dx*3,1e-5),dx*.001),right=der(r+Math.max(dx*3,1e-5),dx*.001);
   if(Number.isFinite(y)&&Number.isFinite(left)&&Number.isFinite(right)&&left*right<0&&Math.sign(left)!==Math.sign(right)){
    const type=left>0?(LANG==='en'?'Maximum':'Massimo'):(LANG==='en'?'Minimum':'Minimo');if(dedupe(ext,r))ext.push({x:r,y,type});
    const tangentTol=Math.max(Number.EPSILON*scale*256,1e-14);if(Math.abs(y)<=tangentTol&&dedupe(roots,r))roots.push(r);
   }
  }
  pd=d;px=x;
 }
 roots.sort((x,y)=>x-y);ext.sort((x,y)=>x.x-y.x);jumps.sort((x,y)=>x-y);for(let i=0;i<jumps.length;i++)if(Math.abs(jumps[i])<dx*1e-8)jumps[i]=0;
 const derivs=[];for(let j=2;j<N;j+=6){const d=der(vals[j].x);if(Number.isFinite(d)&&Math.abs(d)>1e-9)derivs.push(Math.sign(d));}
 const inc=derivs.length&&derivs.every(x=>x>0),dec=derivs.length&&derivs.every(x=>x<0),trend=jumps.length?'mixed':inc?'inc':dec?'dec':'mixed';
 const d2=(x,h)=>{h=h||Math.max(1e-5,dx*.08,Math.abs(x)*1e-5);const u=fn(x+h),m=fn(x),l=fn(x-h);return Number.isFinite(u)&&Number.isFinite(m)&&Number.isFinite(l)?(u-2*m+l)/(h*h):NaN;};
 const curvature=[];let pd2=NaN,px2=a,inflections=[];for(let j=2;j<N;j+=2){const x=vals[j].x,v=d2(x);if(!Number.isFinite(v)||Math.abs(v)<1e-8)continue;curvature.push(Math.sign(v));if(Number.isFinite(pd2)&&v*pd2<0){const r=bisect(px2,x,z=>d2(z)),y=fn(r),l=d2(r-Math.max(dx*3,1e-5),dx*.005),q=d2(r+Math.max(dx*3,1e-5),dx*.005);if(Number.isFinite(y)&&Number.isFinite(l)&&Number.isFinite(q)&&l*q<0&&!jumps.some(z=>Math.abs(z-r)<dx*2)&&dedupe(inflections,r))inflections.push({x:r,y});}pd2=v;px2=x;}
 const concavity=curvature.length&&curvature.every(v=>v>0)?'up':curvature.length&&curvature.every(v=>v<0)?'down':'mixed';
 let symmetry='unknown';if(a<0&&b>0&&Math.abs(a+b)<=Math.max(1e-12,(b-a)*1e-9)){const radius=Math.min(-a,b);let evenErr=0,oddErr=0,base=1,valid=0;for(let j=1;j<=80;j++){const x=radius*j/81,u=fn(x),l=fn(-x);if(Number.isFinite(u)&&Number.isFinite(l)){valid++;evenErr=Math.max(evenErr,Math.abs(u-l));oddErr=Math.max(oddErr,Math.abs(u+l));base=Math.max(base,Math.abs(u),Math.abs(l));}}if(valid>60)symmetry=evenErr/base<1e-6&&oddErr/base<1e-6?'both':evenErr/base<1e-6?'even':oddErr/base<1e-6?'odd':'none';}
 const domainSegments=graphDomainIntervals(fn,a,b,vals,jumps,dx),cuts=[a,...domainSegments.flatMap(q=>[q.a,q.b]),...roots.filter(x=>x>a&&x<b),...jumps.filter(x=>x>a&&x<b),b].sort((x,y)=>x-y).filter((x,i,v)=>!i||x-v[i-1]>dx*.2),signs=[];for(let j=1;j<cuts.length;j++){const lo=cuts[j-1],hi=cuts[j];if(hi-lo<dx*.1)continue;const v=fn((lo+hi)/2);if(Number.isFinite(v))signs.push(`${gf(lo)} < x < ${gf(hi)}: ${v>0?'+':v<0?'−':'0'}`);}
 const f0=a<=0&&b>=0?fn(0):NaN,fa=fn(a),fb=fn(b),domainIntervals=domainSegments.map(q=>`${q.openA?'(':'['}${gf(q.a)}, ${gf(q.b)}${q.openB?')':']'}`).join(' ∪ ')||'∅';return{domain:Number((good/(N+1)*100).toFixed(1)),domainIntervals,domainSegments,roots:roots.slice(0,10),rootsTotal:roots.length,ext:ext.slice(0,8),extTotal:ext.length,jumps:jumps.slice(0,8),jumpsTotal:jumps.length,inflections:inflections.slice(0,8),inflectionsTotal:inflections.length,concavity,symmetry,signs:signs.slice(0,8),signsTotal:signs.length,trend,f0:Number.isFinite(f0)?f0:null,fa,fb};
}
function graphDomainIntervals(fn,a,b,vals,jumps,dx){
 const finite=v=>Number.isFinite(fn(v)),segments=[],openBoundary=(x,dir)=>{const snap=Number(x.toFixed(8));if(finite(snap))return false;const d=Math.max(dx*.01,Math.max(1,Math.abs(x))*1e-8),v=[1,.1,.01].map(k=>fn(x+dir*d*k));if(v.some(y=>!Number.isFinite(y)))return true;const d1=Math.abs(v[1]-v[0]),d2=Math.abs(v[2]-v[1]);return d2>=d1*.8;};let i=0;
 while(i<vals.length){while(i<vals.length&&!Number.isFinite(vals[i].y))i++;if(i>=vals.length)break;const first=i;while(i+1<vals.length&&Number.isFinite(vals[i+1].y))i++;const last=i;let lo=vals[first].x,hi=vals[last].x;
  if(first===0)lo=a;else{let bad=vals[first-1].x,good=lo;for(let k=0;k<42;k++){const m=(bad+good)/2;if(finite(m))good=m;else bad=m;}lo=good;if(Math.abs(lo)<dx*1e-8)lo=0;}
  if(last===vals.length-1)hi=b;else{let good=hi,bad=vals[last+1].x;for(let k=0;k<42;k++){const m=(good+bad)/2;if(finite(m))good=m;else bad=m;}hi=good;if(Math.abs(hi)<dx*1e-8)hi=0;}
  const cuts=[lo,...jumps.filter(x=>x>lo+dx*.25&&x<hi-dx*.25),hi].sort((x,y)=>x-y);for(let k=1;k<cuts.length;k++){const x0=cuts[k-1],x1=cuts[k];if(x1-x0<=dx*.05||!finite((x0+x1)/2))continue;segments.push({a:x0,b:x1,openA:k>1||(k===1&&first>0&&openBoundary(lo,1)),openB:k<cuts.length-1||(k===cuts.length-1&&last<vals.length-1&&openBoundary(hi,-1))});}
  i++;
 }
 return segments;
}
function graphSolveInequality(fn,study,a,b,op){
 const holds=v=>op==='>'?v>0:op==='>='?v>=0:op==='<'?v<0:v<=0,inclusive=op==='>='||op==='<=';let parts=[],includedRoots=[];
 for(const domain of study.domainSegments){const cuts=[domain.a,...study.roots.filter(x=>x>domain.a&&x<domain.b),domain.b].sort((x,y)=>x-y);for(let i=1;i<cuts.length;i++){const left=cuts[i-1],right=cuts[i],v=fn((left+right)/2);if(!Number.isFinite(v)||!holds(v))continue;const rootL=study.roots.some(x=>Math.abs(x-left)<(b-a)/1600*2),rootR=study.roots.some(x=>Math.abs(x-right)<(b-a)/1600*2),atL=rootL?inclusive:(left===domain.a&&!domain.openA),atR=rootR?inclusive:(right===domain.b&&!domain.openB);parts.push({a:left,b:right,atA:atL,atB:atR});if(rootL&&atL)includedRoots.push(left);if(rootR&&atR)includedRoots.push(right);}}
 if(inclusive){for(const x of study.roots){if(x<a||x>b||study.jumps.some(j=>Math.abs(j-x)<(b-a)/1600*2)||includedRoots.some(r=>Math.abs(r-x)<(b-a)/1600*2))continue;if(Number.isFinite(fn(x))&&Math.abs(fn(x))<1e-5)parts.push({a:x,b:x,atA:true,atB:true});}}
 parts.sort((x,y)=>x.a-y.a);return parts.length?parts.map(q=>`${q.atA?'[':'('}${gf(q.a)}, ${gf(q.b)}${q.atB?']':')'}`).join(' ∪ '):null;
}

let graphRafId=null;
function drawGraph(updateStudy=true){
 const canvas=document.querySelector('#g-canvas');if(!canvas)return;const ctx=canvas.getContext('2d'),box=canvas.parentElement,err=document.querySelector('#g-error'),t=GTR();
 const src=document.querySelector('#g-fn').value.trim(),rawA=Number(document.querySelector('#g-xmin').value),rawB=Number(document.querySelector('#g-xmax').value);
 try{
  if(!src)throw Error('empty');const relation=graphParseInequality(src),fn=relation?(x=>relation.leftFn(x)-relation.rightFn(x)):graphCompile(src);if(!Number.isFinite(rawA)||!Number.isFinite(rawB)||rawA>=rawB)throw Error('range');GSTATE.fn=src;GSTATE.inequality=relation;GSTATE.min=rawA;GSTATE.max=rawB;err.hidden=true;
  document.querySelector('#g-input-prefix').textContent=relation?(LANG==='en'?'Inequality:':'Disequazione:'):'f(x) =';document.querySelector('#g-plot-title').textContent=relation?(LANG==='en'?'Difference: left side − right side':'Differenza: primo membro − secondo membro'):t.plot;
  const W=Math.max(300,box.clientWidth||300),H=Math.max(240,box.clientHeight||240),dpr=Math.min(devicePixelRatio||1,2);canvas.width=W*dpr;canvas.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
  if(updateStudy)GSTATE.hoverX=null;const cx=(rawA+rawB)/2+GSTATE.pan,span=(rawB-rawA)/GSTATE.scale,xmin=cx-span/2,xmax=cx+span/2,px=62,py=32,pw=W-px-18,ph=H-py-46;
  const sampleCount=Math.min(1400,Math.max(600,Math.ceil(W*1.5))),samples=new Float64Array(sampleCount+1);for(let k=0;k<=sampleCount;k++){const x=xmin+(xmax-xmin)*k/sampleCount;samples[k]=fn(x);}const ys=Array.from(samples).filter(y=>Number.isFinite(y)&&Math.abs(y)<1e12).sort((x,y)=>x-y);
  if(ys.length<2)throw Error('empty');let ymin=ys[Math.floor(ys.length*.02)],ymax=ys[Math.floor(ys.length*.98)];if(!Number.isFinite(ymin)||!Number.isFinite(ymax)||Math.abs(ymax-ymin)<1e-12){ymin-=1;ymax+=1;}const pad=(ymax-ymin)*.12;ymin-=pad;ymax+=pad;
  const X=x=>px+(x-xmin)/(xmax-xmin)*pw,Y=y=>py+(ymax-y)/(ymax-ymin)*ph;
  const css=getComputedStyle(document.documentElement),ink=css.getPropertyValue('--ink').trim()||'#222',mut=css.getPropertyValue('--muted').trim()||'#888',line=css.getPropertyValue('--line').trim()||'#ddd',accent=css.getPropertyValue('--accent').trim()||'#0071E3',positive=css.getPropertyValue('--positive').trim()||'#1F7A34',warning=css.getPropertyValue('--warning').trim()||'#B25000',secondary=css.getPropertyValue('--secondary').trim()||'#5E5CE6',surface=css.getPropertyValue('--surface').trim()||'#fff';ctx.clearRect(0,0,W,H);ctx.font='12px system-ui';ctx.lineWidth=1;ctx.strokeStyle=line;ctx.fillStyle=mut;
  const niceStep=range=>{const raw=range/6,p=10**Math.floor(Math.log10(raw)),m=raw/p;return(m<1.5?1:m<3.5?2:m<7.5?5:10)*p;};
  const sx=niceStep(xmax-xmin),sy=niceStep(ymax-ymin);for(let x=Math.ceil(xmin/sx)*sx;x<=xmax+sx*1e-8;x+=sx){ctx.beginPath();ctx.moveTo(X(x),py);ctx.lineTo(X(x),py+ph);ctx.stroke();ctx.textAlign='center';ctx.fillText(gf(x),X(x),py+ph+17);}for(let y=Math.ceil(ymin/sy)*sy;y<=ymax+sy*1e-8;y+=sy){ctx.beginPath();ctx.moveTo(px,Y(y));ctx.lineTo(px+pw,Y(y));ctx.stroke();ctx.textAlign='right';ctx.fillText(gf(y),px-9,Y(y)+4);}ctx.strokeStyle=mut;ctx.lineWidth=1.6;if(xmin<=0&&xmax>=0){ctx.beginPath();ctx.moveTo(X(0),py);ctx.lineTo(X(0),py+ph);ctx.stroke();}if(ymin<=0&&ymax>=0){ctx.beginPath();ctx.moveTo(px,Y(0));ctx.lineTo(px+pw,Y(0));ctx.stroke();}ctx.fillStyle=ink;ctx.font='600 12px system-ui';ctx.textAlign='left';ctx.fillText(relation?(LANG==='en'?'f(x) − g(x)':'f(x) − g(x)'):(LANG==='en'?'y = f(x)':'y = f(x)'),px+4,py-12);ctx.textAlign='right';ctx.fillText('x',px+pw,py+ph+36);
  ctx.beginPath();ctx.strokeStyle=css.getPropertyValue('--surface').trim()||'#fff';ctx.lineWidth=5.8;let started=false,last=null;for(let k=0;k<samples.length;k++){const x=xmin+(xmax-xmin)*k/sampleCount,y=samples[k];if(!Number.isFinite(y)||Math.abs(y)>Math.max(Math.abs(ymin),Math.abs(ymax))*6){started=false;last=null;continue;}const yy=Y(y);if(yy<py-40||yy>py+ph+40){started=false;last=null;continue;}if(last&&Math.abs(y-last.y)>(ymax-ymin)*.45){started=false;}if(!started){ctx.moveTo(X(x),yy);started=true;}else ctx.lineTo(X(x),yy);last={x,y};}ctx.stroke();ctx.strokeStyle=accent;ctx.lineWidth=3.1;ctx.stroke();
  
  if(updateStudy){
   GSTATE.study=graphStudy(fn,rawA,rawB);
   const st=GSTATE.study;
   const solution=relation?graphSolveInequality(fn,st,rawA,rawB,relation.op):null,solutionText=relation?(solution|| (LANG==='en'?'No solution detected in this range':'Nessuna soluzione rilevata nel range')):(LANG==='en'?'Enter an inequality to solve it':'Inserisci una disequazione per calcolarne le soluzioni');
   const trunc=(shown,total)=>total>shown?(LANG==='en'?` (first ${shown} of ${total})`:` (primi ${shown} di ${total})`):'';
   const texts=[t.domain(rawA,rawB,st.domain,st.domainIntervals),t.roots(st.roots)+trunc(st.roots.length,st.rootsTotal||st.roots.length),t.intercept(st.f0),t.trend(st.trend),t.ext(st.ext)+trunc(st.ext.length,st.extTotal||st.ext.length),t.ends(st.fa,st.fb),st.jumps.length?st.jumps.map(x=>`x ≈ ${gf(x)}`).join('; ')+trunc(st.jumps.length,st.jumpsTotal||st.jumps.length):(LANG==='en'?'None detected':'Nessuna rilevata'),`${st.concavity==='up'?(LANG==='en'?'Concave up':'Concava verso l’alto'):st.concavity==='down'?(LANG==='en'?'Concave down':'Concava verso il basso'):(LANG==='en'?'Mixed concavity':'Concavità variabile')}; ${st.inflections.length?st.inflections.map(p=>`(${gf(p.x)}, ${gf(p.y)})`).join('; ')+trunc(st.inflections.length,st.inflectionsTotal||st.inflections.length):(LANG==='en'?'no inflections detected':'nessun flesso rilevato')}`,st.symmetry==='even'?(LANG==='en'?'Even (y-axis symmetry)':'Pari (simmetrica rispetto all’asse y)'):st.symmetry==='odd'?(LANG==='en'?'Odd (origin symmetry)':'Dispari (simmetrica rispetto all’origine)'):st.symmetry==='both'?(LANG==='en'?'Both even and odd':'Pari e dispari'):st.symmetry==='none'?(LANG==='en'?'Neither detected':'Nessuna simmetria rilevata'):(LANG==='en'?'Cannot assess on this interval':'Non valutabile su questo intervallo'),(st.signs.join(' · ')+trunc(st.signs.length,st.signsTotal||st.signs.length))|| (LANG==='en'?'Not determined':'Non determinato'),solutionText];const displayItems=relation?t.items.map((it,i)=>i===1?[LANG==='en'?'Zeros of the difference':'Zeri della differenza','']:i===2?[LANG==='en'?'Difference at x=0':'Differenza in x=0','']:it):t.items;document.querySelector('#g-study-title').textContent=relation?(LANG==='en'?'Inequality difference study':'Studio della differenza nella disequazione'):t.study;document.querySelector('#g-canvas').setAttribute('aria-label',relation?(LANG==='en'?'Graph of left side minus right side':'Grafico del primo membro meno il secondo'):t.plot);document.querySelector('#g-study').innerHTML=displayItems.map((it,i)=>`<div class="graph-result"><b>${it[0]}</b><span>${texts[i]}</span></div>`).join('');
  }
  
  // Notable points visual markers
  const st=GSTATE.study;
  if(st){
   st.roots.forEach(rx=>{if(rx>=xmin&&rx<=xmax){const cxp=X(rx),cyp=Y(0);ctx.beginPath();ctx.arc(cxp,cyp,5,0,2*Math.PI);ctx.fillStyle=positive;ctx.fill();ctx.strokeStyle=surface;ctx.lineWidth=1.5;ctx.stroke();}});
   st.ext.forEach(e=>{if(e.x>=xmin&&e.x<=xmax&&e.y>=ymin&&e.y<=ymax){const cxp=X(e.x),cyp=Y(e.y);ctx.beginPath();ctx.arc(cxp,cyp,5.5,0,2*Math.PI);ctx.fillStyle=(e.type==='Maximum'||e.type==='Massimo')?warning:accent;ctx.fill();ctx.strokeStyle=surface;ctx.lineWidth=1.5;ctx.stroke();}});
   st.inflections.forEach(p=>{if(p.x>=xmin&&p.x<=xmax&&p.y>=ymin&&p.y<=ymax){const cxp=X(p.x),cyp=Y(p.y);ctx.beginPath();ctx.arc(cxp,cyp,4.5,0,2*Math.PI);ctx.fillStyle=secondary;ctx.fill();ctx.strokeStyle=surface;ctx.lineWidth=1.5;ctx.stroke();}});
  }

  // Tangent line drawing
  const tangentOn=document.querySelector('#g-tangent-on')?.checked;
  if(tangentOn&&Number.isFinite(GSTATE.hoverX)&&GSTATE.hoverX>=xmin&&GSTATE.hoverX<=xmax){
   const x0=GSTATE.hoverX,y0=fn(x0);
   if(Number.isFinite(y0)){
    const h=Math.max(1e-5,Math.abs(x0)*1e-5,(xmax-xmin)*1e-4);
    const m=(fn(x0+h)-fn(x0-h))/(2*h);
    if(Number.isFinite(m)){
     ctx.save();ctx.beginPath();ctx.setLineDash([6,4]);ctx.strokeStyle=warning;ctx.lineWidth=2;
     const yLeft=y0+m*(xmin-x0),yRight=y0+m*(xmax-x0);
     ctx.moveTo(X(xmin),Y(yLeft));ctx.lineTo(X(xmax),Y(yRight));ctx.stroke();
     ctx.restore();
     ctx.beginPath();ctx.arc(X(x0),Y(y0),6,0,2*Math.PI);ctx.fillStyle=warning;ctx.fill();ctx.strokeStyle=surface;ctx.lineWidth=2;ctx.stroke();
    }
   }
  }

  if(Number.isFinite(GSTATE.hoverX)&&GSTATE.hoverX>=xmin&&GSTATE.hoverX<=xmax){const hx=GSTATE.hoverX,hy=fn(hx);if(Number.isFinite(hy)&&hy>=ymin&&hy<=ymax){ctx.save();ctx.setLineDash([4,4]);ctx.strokeStyle=mut;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(X(hx),py);ctx.lineTo(X(hx),py+ph);ctx.moveTo(px,Y(hy));ctx.lineTo(px+pw,Y(hy));ctx.stroke();ctx.setLineDash([]);ctx.beginPath();ctx.arc(X(hx),Y(hy),5.5,0,Math.PI*2);ctx.fillStyle=accent;ctx.fill();ctx.strokeStyle=surface;ctx.lineWidth=2;ctx.stroke();ctx.restore();}}
  GSTATE.view={xmin,xmax,ymin,ymax,X,Y,px,py,pw,ph,W,H,fn};
 }catch(e){err.textContent=e.message==='range'?t.rangeErr:t.err;err.hidden=false;document.querySelector('#g-study').innerHTML='';}
}
function queueGraphCanvas(){
 if(graphRafId)return;
 graphRafId=requestAnimationFrame(()=>{graphRafId=null;drawGraph(false);});
}
function exportGraphPNG(){
 const canvas=document.querySelector('#g-canvas');if(!canvas)return;
 const outCanvas=document.createElement('canvas');outCanvas.width=canvas.width;outCanvas.height=canvas.height;
 const ctx=outCanvas.getContext('2d');ctx.fillStyle='#ffffff';ctx.fillRect(0,0,outCanvas.width,outCanvas.height);ctx.drawImage(canvas,0,0);
 const a=document.createElement('a');a.download='grafico-funzione.png';a.href=outCanvas.toDataURL('image/png');a.click();
 showToast(LANG==='en'?'Graph downloaded as PNG!':'Grafico scaricato in PNG!');
}
function graphUpdateInputPrefix(){const s=document.querySelector('#g-fn')?.value||'',has=/<=|>=|[<>≤≥]|\\leq?|\\geq?/.test(s);document.querySelector('#g-input-prefix').textContent=has?(LANG==='en'?'Inequality:':'Disequazione:'):'f(x) =';}
function graphTranslate(){const t=GTR();document.querySelector('#g-title').textContent=t.title;document.querySelector('#g-intro').textContent=t.intro;document.querySelector('#g-fn-label').textContent=t.fn;document.querySelector('#g-help').textContent=t.help;document.querySelector('#g-fn').placeholder=t.placeholder;document.querySelector('#g-xmin-label').textContent=t.xmin;document.querySelector('#g-xmax-label').textContent=t.xmax;document.querySelector('#g-draw').textContent=t.draw;document.querySelector('#g-ex-label').textContent=t.try;document.querySelector('#g-plot-title').textContent=t.plot;document.querySelector('#g-tip').textContent=t.tip;document.querySelector('#g-canvas').setAttribute('aria-label',t.plot);document.querySelector('#g-study-title').textContent=t.study;document.querySelector('#g-study-note').textContent=t.approx;document.querySelector('#g-learn-title').textContent=t.learn;document.querySelector('#g-learn').innerHTML=t.learnHtml;document.querySelectorAll('#g-examples button').forEach((b,i)=>b.textContent=t.examples[i]);document.querySelector('#g-tangent-label').textContent=LANG==='en'?'Interactive tangent line & slope f\'(x)':'Retta tangente e pendenza f\'(x)';document.querySelector('#g-btn-png-label').textContent=LANG==='en'?'Download graph (PNG)':'Scarica grafico (PNG)';document.querySelector('#g-insert-fraction').textContent=LANG==='en'?'Fraction':'Frazione';document.querySelector('#g-tools-structure').textContent=LANG==='en'?'Structure':'Struttura';document.querySelector('#g-tools-functions').textContent=LANG==='en'?'Functions':'Funzioni';document.querySelector('#g-tools-relations').textContent=LANG==='en'?'Compare':'Confronto';document.querySelector('.graph-view-controls').setAttribute('aria-label',LANG==='en'?'Explore the graph':'Esplora il grafico');document.querySelector('#g-view-label').textContent=LANG==='en'?'Explore':'Esplora';document.querySelector('#g-view-reset').textContent=LANG==='en'?'Reset':'Ripristina';document.querySelector('#g-view-reset').setAttribute('aria-label',LANG==='en'?'Reset graph view':'Ripristina vista del grafico');document.querySelector('#g-zoom-out').setAttribute('aria-label',LANG==='en'?'Zoom out':'Riduci zoom');document.querySelector('#g-zoom-in').setAttribute('aria-label',LANG==='en'?'Zoom in':'Aumenta zoom');document.querySelector('#g-legend-root').textContent=LANG==='en'?'Roots':'Zeri';document.querySelector('#g-legend-max').textContent=LANG==='en'?'Maximum':'Massimo';document.querySelector('#g-legend-min').textContent=LANG==='en'?'Minimum':'Minimo';document.querySelector('#g-legend-inflection').textContent=LANG==='en'?'Inflection points':'Flessi';document.querySelector('.graph-math-tools').setAttribute('aria-label',LANG==='en'?'Math symbols':'Simboli matematici');document.querySelectorAll('.graph-math-tools button:not(:first-child)').forEach(b=>b.setAttribute('aria-label',(LANG==='en'?'Insert ':'Inserisci ')+b.textContent));graphUpdateInputPrefix();if(GSTATE.inequality&&MODE==='graph')drawGraph(true);}
document.querySelectorAll('[data-graph-insert]').forEach(button=>button.addEventListener('click',()=>{const input=document.querySelector('#g-fn'),kind=button.dataset.graphInsert,templates={fraction:['\\frac{}{}',6],power:['^()',2],sqrt:['sqrt()',5],abs:['abs()',4],sin:['sin()',4],cos:['cos()',4],tan:['tan()',4],ln:['ln()',3],log:['log()',4],exp:['exp()',4],pi:['pi',2]},entry=templates[kind],token=entry?entry[0]:kind,start=input.selectionStart??input.value.length,end=input.selectionEnd??start;input.setRangeText(token,start,end,'end');if(entry)input.setSelectionRange(start+entry[1],start+entry[1]);input.focus();graphUpdateInputPrefix();}));
document.querySelector('#g-fn').addEventListener('input',graphUpdateInputPrefix);
document.querySelector('#g-draw').addEventListener('click',()=>drawGraph(true));
document.querySelector('#g-fn').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();drawGraph(true);}});
document.querySelectorAll('#g-xmin,#g-xmax').forEach(e=>e.addEventListener('keydown',v=>{if(v.key==='Enter')drawGraph(true);}));
document.querySelectorAll('#g-examples button').forEach(b=>b.addEventListener('click',()=>{document.querySelector('#g-fn').value=b.dataset.fn;GSTATE.pan=0;GSTATE.scale=1;drawGraph(true);}));
document.querySelector('#g-zoom-in')?.addEventListener('click',()=>{GSTATE.scale=Math.min(30,GSTATE.scale*1.35);drawGraph(false);});document.querySelector('#g-zoom-out')?.addEventListener('click',()=>{GSTATE.scale=Math.max(.15,GSTATE.scale/1.35);drawGraph(false);});document.querySelector('#g-view-reset')?.addEventListener('click',()=>{GSTATE.pan=0;GSTATE.scale=1;if(Number.isFinite(GSTATE.min)&&Number.isFinite(GSTATE.max)){document.querySelector('#g-xmin').value=GSTATE.min;document.querySelector('#g-xmax').value=GSTATE.max;}drawGraph(true);});
document.querySelector('#g-export-png')?.addEventListener('click',exportGraphPNG);
document.querySelector('#g-tangent-on')?.addEventListener('change',()=>drawGraph(false));
const gc=document.querySelector('#g-canvas');
function graphCoord(e){
 const v=GSTATE.view;if(!v)return;const r=gc.getBoundingClientRect(),x=e.clientX-r.left;
 if(x<v.px||x>v.px+v.pw){GSTATE.hoverX=null;document.querySelector('#g-coords').textContent='';if(document.querySelector('#g-tangent-on')?.checked)queueGraphCanvas();return;}
 const xv=v.xmin+(x-v.px)/v.pw*(v.xmax-v.xmin),y=v.fn(xv);GSTATE.hoverX=xv;
 const tangentOn=document.querySelector('#g-tangent-on')?.checked;
 if(tangentOn&&Number.isFinite(y)){
  const h=Math.max(1e-5,Math.abs(xv)*1e-5,(v.xmax-v.xmin)*1e-4);
  const m=(v.fn(xv+h)-v.fn(xv-h))/(2*h);
  document.querySelector('#g-coords').textContent=`x = ${gf(xv)} · y = ${gf(y)} · f'(x) ≈ ${gf(m)}`;
  queueGraphCanvas();
 }else{
  document.querySelector('#g-coords').textContent=Number.isFinite(y)?GTR().coords(xv,y):'';queueGraphCanvas();
 }
}
gc.addEventListener('pointermove',e=>{const v=GSTATE.view;if(!v)return;if(GSTATE.drag){const dx=e.clientX-GSTATE.drag.x;if(!GSTATE.drag.moved&&Math.abs(dx)<6){graphCoord(e);return;}GSTATE.drag.moved=true;GSTATE.pan=GSTATE.drag.pan-dx/v.pw*(v.xmax-v.xmin);queueGraphCanvas();return;}graphCoord(e);});
gc.addEventListener('pointerleave',()=>{if(GSTATE.drag)return;GSTATE.hoverX=null;document.querySelector('#g-coords').textContent='';queueGraphCanvas();});
gc.addEventListener('pointerdown',e=>{GSTATE.drag={x:e.clientX,pan:GSTATE.pan,moved:false};gc.setPointerCapture(e.pointerId);graphCoord(e);});
gc.addEventListener('pointerup',e=>{if(GSTATE.drag&&!GSTATE.drag.moved)graphCoord(e);GSTATE.drag=null;});
gc.addEventListener('wheel',e=>{e.preventDefault();GSTATE.scale=Math.max(.15,Math.min(30,GSTATE.scale*(e.deltaY<0?1.15:.87)));queueGraphCanvas();},{passive:false});
let resizeDebounce=null;
window.addEventListener('resize',()=>{if(MODE==='graph'){if(resizeDebounce)clearTimeout(resizeDebounce);resizeDebounce=setTimeout(()=>drawGraph(false),80);}});

/* Traduci le etichette del grafico ora che il modulo è caricato. */
graphTranslate();
