# Homometric diffraction versus mechanical spectrum
2026-12-01. Exact ideal model, no laboratory evidence.
Known Bloom homometric pair A=(0,1,4,10,12,17), B=(0,1,8,11,13,17). Reference: G. S. Bloom, A counterexample to a theorem of S. Piccard, Journal of Combinatorial Theory A 22 (1977), 378–379 (bibliographic reference, not independently retrieved this run).
Both positive distance multisets are [1,2,3,4,5,6,7,8,9,10,11,12,13,16,17]. Thus identical coherent point-scatterer intensity I(q)=6+2 sum cos(qd) for every q. Not related by translation/reflection.
Connect equal masses by identical longitudinal harmonic springs whenever distance <= R. L is graph Laplacian; squared angular frequencies are (k/m) eigenvalues of L. trace L=2E equal for both; trace L²=sum degrees²+2E. At R=4 A degrees [2,2,2,1,1,0], B degrees [1,1,1,2,2,1] (verify via code below; degree lists computed by code are authoritative). Mechanical fourth frequency moment differs: 22 vs 20 in units (k/m)^2. This is a model-specific discrimination despite exactly equal diffraction. At R=4 A has three connected components (triangle, pair, isolated), B has two (pair, four-vertex path), so zero-mode multiplicities differ. No claim of global novelty; repository search homometric returned no hits.
Actual JS computation output R, trace2 A, trace2 B:
[[1,4,4],[2,8,8],[3,14,14],[4,22,20],[5,28,30],[6,38,40],[7,48,50],[8,62,62],[9,76,78],[10,92,92],[11,108,108],[12,126,124],[13,142,142],[14,142,142],[15,142,142],[16,160,160],[17,180,180]]
Reproduction:
```js
const A=[0,1,4,10,12,17],B=[0,1,8,11,13,17];
const dif=x=>x.flatMap((a,i)=>x.slice(i+1).map(b=>b-a)).sort((a,b)=>a-b);
console.log(dif(A),dif(B));
for(let r=1;r<=17;r++) console.log(r,...[A,B].map(x=>{let d=x.map(a=>x.filter(b=>b!==a&&Math.abs(a-b)<=r).length);return d.reduce((s,v)=>s+v*v+v,0)}));
```
Experimental prediction: compare identical point scatterers and separately constructed longitudinal spring networks with cutoff four spacing units. Equal scattering under kinematic approximation, different vibration spectra. Real interactions need not be cutoff springs.
