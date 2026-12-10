const rc=s=>[...s].reverse().map(c=>({A:"T",T:"A",C:"G",G:"C"})[c]).join("");
const canon=s=>s<rc(s)?s:rc(s);
const words=n=>n===0?[""]:words(n-1).flatMap(s=>[..."ACGT"].map(c=>s+c));
for(let n=1;n<=5;n++){
 const V=[...new Set(words(n).map(canon))], E=words(n+1), adj=new Map(V.map(v=>[v,new Set()]));let loops=0,fixed=0;
 for(const w of E){let a=canon(w.slice(0,n)),b=canon(w.slice(1));adj.get(a).add(b);adj.get(b).add(a);loops+=a===b;fixed+=w===rc(w);}
 const seen=new Set([V[0]]),q=[V[0]];for(const a of q)for(const b of adj.get(a))if(!seen.has(b)){seen.add(b);q.push(b);}
 if(seen.size!==V.length||!loops)throw Error("criterion failed");
 const v=V.length,e=E.length,s=(e+fixed)/2,t=(e-fixed)/2;
 console.log(JSON.stringify({n,v,e,loops,fixed,connected:seen.size,unsignedNull:e-v,signedNull:e-v+1,bothNull:e-2*v+1,symmetricUnsignedNull:s-v,antisymmetricSignedNull:t-v+1}));
}