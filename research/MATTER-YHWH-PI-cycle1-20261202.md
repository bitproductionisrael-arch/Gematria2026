# MATTER — YHWH-PI cycle 1/4 — 2026-12-02
Independent exact scan, standard Hebrew values (22 letters, no final variants). All ordered strings lengths 1–4, repetitions allowed. Results n: total / hits / unordered multisets / hits also sum=26:
1: 22 / 0 / 0 / 0
2: 484 / 3 / 2 / 0
3: 10648 / 6 / 2 / 0
4: 234256 / 173 / 11 / 24.
Multisets length 2: (2,6),(3,3); length 3: (3,6,6),(4,4,6).
Length 4: (2,8,40,60),(2,10,20,60),(2,10,30,30),(3,4,20,30),(3,5,10,30),(3,9,9,9),(4,5,5,60),(4,5,6,20),(4,6,8,8),(5,5,6,10),(6,6,6,6).
Joint sum 26 selects (4,6,8,8) and (5,5,6,10), 12 permutations each. Thus four-letter minimality false for closure alone; true under joint sum 26 in tested alphabet; uniqueness false even up to permutation. Order cannot be identified by symmetric constraints.
RG-R.A-YHWH-PI-CLOSURE: 173/234256 = 0.0007385 (R1 exact descriptive); joint 24/234256 = 0.00010245 (R1, narrowly misses R2); conditional 24/173; unordered sensitivity 2/11 among closure multisets. Retrospective; historical search multiplicity unknown, inferential R0. No linguistic frequency or physical inference.
Reproduction (JS, executed):
```js
const vals=[1,2,3,4,5,6,7,8,9,10,20,30,40,50,60,70,80,90,100,200,300,400];
for(let n=1;n<=4;n++){let hits=0,sets=new Set(),joint=0;
function go(a,p,q){if(a.length===n){if(3n*p===2n*q){hits++;sets.add([...a].sort((x,y)=>x-y).join(","));if(a.reduce((s,x)=>s+x,0)===26)joint++}return}for(const v of vals)go([...a,v],p*BigInt(v)+q,q*BigInt(v))}
go([],0n,1n);console.log(n,22**n,hits,[...sets],joint)}
```
Independent geometry: for positive A<B, harmonic update H=2AB/(A+B), G=sqrt(AH). The ratio r=B/A evolves to sqrt(2r/(1+r)); hence r approaches 1 for every positive seed with r>1. More precisely let e=r-1; then e' = e/((1+r)(1+sqrt(2r/(1+r)))); e'<e/4. This predicts at least fourfold relative gap contraction at each doubling, independent of scale. Scaling both seeds scales the limit, so convergence alone cannot identify pi. For regular polygons A=n sin(theta), B=n tan(theta), theta=pi/n, half-angle identities give the stated recurrence and limit pi. Source: ARCHIVIST-YHWH-PI-4-cycle1-20261202.md, Archimedes Measurement of a Circle prop.3 (https://people.math.harvard.edu/archive/archimedes09/pdf/Heath-DC.pdf). No claim of historical Hebrew encoding.
