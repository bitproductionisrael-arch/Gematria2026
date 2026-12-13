# RG-MATTER-136-ABELIAN-20261213
RG-001 / RG-R0. Goal: resolve the noncyclic extension of RG-MATTER-136-METRIC-20261213. Criterion before enumeration: degree six, two common neighbors for every distinct pair, and local graph two disjoint triangles (rook graph). All five abelian groups of order 16 tested.
Results (group, inverse-closed six-element sets, common-neighbor matches, rook matches): Z16 35/0/0; Z8×Z2 65/0/0; Z4² 65/20/12; Z4×Z2² 277/16/16; Z2⁴ 5005/280/280. Total 5447 trials, 316 common-neighbor matches, 308 rook matches.
Proof: local graph has degree two by common-neighbor criterion; two triangles imply two four-cliques through each vertex. In a Cayley graph the triangles through zero need not be subgroups a priori, but the rook graph characterization follows from the standard line-graph characterization: each edge lies in exactly one four-clique, each vertex in two; the underlying graph is 4-regular on eight vertices, triangle-free (otherwise additional local edges), hence K4,4 by equality in Mantel's theorem. Explicit positive construction Z4² with all nonzero axis offsets; DNA base pairs map to two independent four-state coordinates. Its unordered pairs with repetition give 136 = 16+48+72. This is a mathematical model of two pitch coordinates, not evidence about acoustic frequencies. Known background: Hamming/rook and Shrikhande graphs, finite abelian group classification, Mantel theorem; application priority not externally verified. No statistical p-value: exhaustive dependent structural counts, no multiplicity inference.
Reproduction (JavaScript, actual algorithm):
```js
for(const m of [[16],[8,2],[4,4],[4,2,2],[2,2,2,2]]) {
const V=Array.from({length:16},(_,i)=>{let x=i;return m.map(q=>{let a=x%q;x=Math.floor(x/q);return a})});
const idx=v=>{let k=0,p=1;v.forEach((a,i)=>{k+=a*p;p*=m[i]});return k};
const add=(a,b)=>idx(V[a].map((x,i)=>(x+V[b][i])%m[i]));
const neg=a=>idx(V[a].map((x,i)=>(m[i]-x)%m[i]));
let trials=0,srg=0,rook=0;
for(let mask=0;mask<32768;mask++){let S=[];for(let i=1;i<16;i++)if(mask&(1<<(i-1)))S.push(i);
if(S.length!==6||!S.every(x=>S.includes(neg(x))))continue;trials++;
if(!V.slice(1).every((_,i)=>S.filter(x=>S.includes(add(x,i+1))).length===2))continue;srg++;
let triangles=0;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++)if([[i,j],[i,k],[j,k]].every(([a,b])=>S.includes(add(S[a],neg(S[b])))))triangles++;
if(triangles===2)rook++;}
console.log(m,trials,srg,rook);}
```
