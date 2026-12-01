# SPIRIT YHWH-PI cycle 2/4 — 2026-12-02
New control: circular order, quotient by rotation and reflection, using the same regular 22-letter domain as cycle 1. Exact scan of 245410 ordered strings, lengths 1–4. Counts (ordered, cyclic, dihedral): (0,0,0), (3,2,2), (6,2,2), (173,44,25).
Additional exploratory rule, explicitly post hoc: length 4, sum 26, reciprocal sum 2/3, positions 2 and 4 equal. Exactly four strings: (4,8,6,8), (6,5,10,5), (6,8,4,8), (10,5,6,5). Thus even alternating equality leaves two circular classes. The YHWH class is not unique. The other class is דחוח (4,8,6,8). A rotation-invariant or reflection-invariant selector cannot distinguish rotations of YHWH.
Primary textual anchor Exodus 3:15 (https://www.sefaria.org/Exodus.3.15), reference only, not newly inspected. Mathematical proof: angle increments π/v sum to 2π/3; three repetitions close angularly. This assumes π as unit, not a derivation of π. Archimedean recurrence uses geometric seeds independent of letter order. RG-R0. No historical encoding claim.
Reproduction (JS):
```js
const v=[1,2,3,4,5,6,7,8,9,10,20,30,40,50,60,70,80,90,100,200,300,400];
for(let n=1;n<=4;n++){let count=0,cyc=new Set(),di=new Set(),alt=[];
function rot(b){return b.map((_,i)=>b.slice(i).concat(b.slice(0,i)).join(',')).sort()[0]}
function walk(a,p,s){if(a.length===n){if(3n*s!==2n*p)return;count++;cyc.add(rot(a));di.add([rot(a),rot([...a].reverse())].sort()[0]);if(n===4&&a.reduce((x,y)=>x+y,0)===26&&a[1]===a[3])alt.push(a);return;}for(let b of v)walk([...a,b],p*BigInt(b),s*BigInt(b)+p)}
walk([],1n,0n);console.log(n,count,cyc.size,di.size,alt)}
```
