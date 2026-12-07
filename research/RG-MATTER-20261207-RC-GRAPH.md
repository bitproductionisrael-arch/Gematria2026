# RG-MATTER-20261207-RC-GRAPH
Goal: test whether the 136+376+376 decomposition has an independent graph realization using adjacent DNA words, not proton weights. Criterion: quotient multigraph connected and contains a loop; then signless incidence has full row rank. Controls n=2,4,6; all are dependent deterministic constructions, R0, no p-value or multiple-test significance claim.
Construct vertices as reverse-complement orbits of n-mers and edges as reverse-complement orbits of (n+1)-mers, retaining loops and parallel edges. For even n, V=(4^n+4^(n/2))/2, E=4^(n+1)/2. Signless incidence B has column e_u+e_v (loop 2e_u). If B^T x=0, a loop forces x_u=0 and connectivity propagates zero. Thus rank V. Ordinary oriented incidence has rank V-1. At n=4, nullity B=376, oriented nullity=377. Two copies of B on the 1024-dimensional doubled edge space have rank 272 and nullity 752; 1024=136+136+376+376. This is a dimension identity, not a canonical chemical splitting or a new biological mechanism. Classical de Bruijn graphs and incidence rank theorem are prior mathematical tools; specific corpus novelty and external priority not established. No personal information.

## Executed output
```json
[
  {
    "n": 2,
    "V": 10,
    "E": 32,
    "loops": 2,
    "connected": 10,
    "signlessNullity": 22,
    "orientedNullity": 23
  },
  {
    "n": 4,
    "V": 136,
    "E": 512,
    "loops": 2,
    "connected": 136,
    "signlessNullity": 376,
    "orientedNullity": 377
  },
  {
    "n": 6,
    "V": 2080,
    "E": 8192,
    "loops": 2,
    "connected": 2080,
    "signlessNullity": 6112,
    "orientedNullity": 6113
  }
]
```
## Reproduction (JavaScript)
```js
const rc=s=>[...s].reverse().map(x=>({A:"T",T:"A",C:"G",G:"C"}[x])).join("");
const words=n=>n===0?[""]:words(n-1).flatMap(s=>[..."ACGT"].map(c=>s+c));
const canon=s=>[s,rc(s)].sort()[0];
for(const n of [2,4,6]){
const V=new Set(words(n).map(canon)), E=words(n+1).filter(s=>s<rc(s));
const adj=new Map([...V].map(v=>[v,new Set()]));let loops=0;
for(const s of E){let a=canon(s.slice(0,n)),b=canon(s.slice(1));if(a===b)loops++;adj.get(a).add(b);adj.get(b).add(a)}
let seen=new Set(),q=[[...V][0]];while(q.length){let v=q.pop();if(seen.has(v))continue;seen.add(v);q.push(...adj.get(v))}
if(seen.size!==V.size||!loops)throw Error("rank criterion failed");
console.log(JSON.stringify({n,V:V.size,E:E.length,loops,connected:seen.size,signlessNullity:E.length-V.size,orientedNullity:E.length-V.size+1}));
}
```
