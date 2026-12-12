/* Logica pura dei calcoli statici: nessuna dipendenza dal DOM.
   Usata da static-analysis.js nel browser e dai test con Node (tests/).
   stSolve e stPeak sono le funzioni originali dell'app, spostate qui
   senza modifiche; le verifiche SLE e la trave appoggiata con carico
   uniforme rispecchiano le formule usate in static-analysis.js. */
function stSolve(A,b){const n=b.length,M=A.map((r,i)=>r.slice().concat(b[i]));for(let k=0;k<n;k++){let p=k;for(let i=k+1;i<n;i++)if(Math.abs(M[i][k])>Math.abs(M[p][k]))p=i;if(Math.abs(M[p][k])<1e-10)throw Error('unstable');[M[k],M[p]]=[M[p],M[k]];const d=M[k][k];for(let j=k;j<=n;j++)M[k][j]/=d;for(let i=0;i<n;i++)if(i!==k){const f=M[i][k];if(f)for(let j=k;j<=n;j++)M[i][j]-=f*M[k][j];}}return M.map(r=>r[n]);}
function stPeak(points){
 let best=points.reduce((a,p)=>!a||Math.abs(p.y)>Math.abs(a.y)?p:a,null);
 for(let i=1;i<points.length-1;i++){
  const a=points[i-1],b=points[i],c=points[i+1],dx=b.x-a.x;
  if(!(dx>0&&Math.abs((c.x-b.x)-dx)<Math.max(1e-10,dx*1e-6)))continue;
  if(Math.abs(b.y)<Math.abs(a.y)||Math.abs(b.y)<Math.abs(c.y))continue;
  const den=a.y-2*b.y+c.y;if(Math.abs(den)<1e-14*Math.max(1,Math.abs(a.y),Math.abs(b.y),Math.abs(c.y)))continue;
  const offset=.5*(a.y-c.y)/den;if(Math.abs(offset)>1)continue;
  const y=b.y-(c.y-a.y)**2/(8*den),candidate={x:b.x+offset*dx,y};
  if(Math.abs(candidate.y)>Math.abs(best.y))best=candidate;
 }
 return best||{x:0,y:0};
}

/* Verifica SLE sulla freccia: limite L/n in mm, sfruttamento in %. */
function sleLimitMm(L_m, n) {
  return (Number.isFinite(L_m) && L_m > 0 && Number.isFinite(n) && n > 0)
    ? (L_m * 1000) / n : NaN;
}
function sleCheck(deflectionMm, L_m, n) {
  const limit = sleLimitMm(L_m, n);
  if (!Number.isFinite(limit) || !Number.isFinite(deflectionMm)) return null;
  const eta = (Math.abs(deflectionMm) / limit) * 100;
  return { limitMm: limit, etaPct: eta, ok: Number.isFinite(eta) && eta <= 100 };
}
/* Trave appoggiata-appoggiata, carico uniforme q (kN/m) su tutta la luce L (m):
   reazione agli appoggi e momento massimo in mezzeria. */
function simpleBeamUniformLoad(q_kNm, L_m) {
  if (!(Number.isFinite(q_kNm) && q_kNm >= 0 && Number.isFinite(L_m) && L_m > 0)) return null;
  return { reactionA_kN: (q_kNm * L_m) / 2, reactionB_kN: (q_kNm * L_m) / 2, maxMoment_kNm: (q_kNm * L_m * L_m) / 8 };
}
if (typeof window !== 'undefined') window.CalcolatoreStaticCore = { stSolve, stPeak, sleLimitMm, sleCheck, simpleBeamUniformLoad };
if (typeof module !== 'undefined' && module.exports) module.exports = { stSolve, stPeak, sleLimitMm, sleCheck, simpleBeamUniformLoad };
