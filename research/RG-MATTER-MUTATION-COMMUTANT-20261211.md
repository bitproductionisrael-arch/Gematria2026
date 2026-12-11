# RG-001 — mutation symmetry criterion
2026-12-11. R0. Goal: determine when the 136/888 orthogonal split survives nonuniform mutation. Criterion fixed before enumeration: exact commutation with reverse complement. Let P be the product of the central uniform projector and (I+R)/2 on the outer four sites. Rank P=(256+16)/2=136. For symmetric single-site generator Q identical at every site, the central projector commutes automatically. Outer generator L=sum Q_i commutes with R iff Q commutes with complement C: necessity follows by comparing entries differing at exactly one site; sufficiency by conjugation. Since L symmetric, invariance of the even subspace is equivalent to commutation with R. Thus the full split is invariant iff Q_AC=Q_GT and Q_AG=Q_CT (A,C,G,T order). AT and CG rates unrestricted. This includes unequal rates, but not arbitrary mutation models. Exhaustive binary symmetric edge controls: {"pass":16,"fail":48,"mismatch":0,"checks":4194304}. 16/64 structural fraction, not a p-value; one family, dependent entries, no multiplicity inference. Standard symmetry/commutant mathematics; priority of this application unverified. No empirical biological claim.

## Reproduction
```js
// Symmetric single-base mutation generators, all 64 binary edge masks.
// Criterion: [Q,C]=0; then outer RC projection commutes with sum generator.
// Test full outer 4-site action by exact matrix entries on all 256 states.
const edges=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]], c=[3,2,1,0];
const rc=x=>{let y=0;for(let i=0;i<4;i++){y=4*y+c[x%4];x=Math.floor(x/4)}return y};
let pass=0,fail=0,mismatch=0,checks=0;
for(let mask=0;mask<64;mask++){
 let q=Array.from({length:4},()=>Array(4).fill(0));
 edges.forEach(([a,b],i)=>{if(mask>>i&1){q[a][b]=q[b][a]=1;q[a][a]--;q[b][b]--}});
 let local=q.every((r,a)=>r.every((v,b)=>v===q[c[a]][c[b]]));
 let ok=true;
 for(let x=0;x<256;x++)for(let y=0;y<256;y++){
  const L=(a,b)=>{let d=0,v=0,diag=0;for(let i=0;i<4;i++){let u=a%4,w=b%4;a=a>>2;b=b>>2;diag+=q[u][u];if(u!==w){d++;v=q[u][w]}}return d===0?diag:d===1?v:0};
  if(L(x,y)!==L(rc(x),rc(y)))ok=false;checks++;
 }
 if(ok)pass++;else fail++;if(ok!==local)mismatch++;
}
console.log(JSON.stringify({pass,fail,mismatch,checks}));
```
Output: {"pass":16,"fail":48,"mismatch":0,"checks":4194304}
