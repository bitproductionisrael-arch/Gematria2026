# SPIRIT cycle 3/4 — primitive period control — 2026-12-02
Question: does requiring a primitive angular motif (not a repetition of a shorter letter string) rescue minimality? New exploratory condition, not a historical claim.
Regular 22-letter values, repetitions allowed, exact reciprocal sum 2/3. Counts by length (tested, hits, primitive hits): 1 (22,0,0); 2 (484,3,2); 3 (10648,6,6); 4 (234256,173,172). Total 245410. Primitive counterexample (2,6) and its reverse; (3,3) is nonprimitive. At length four sum 26 leaves 24 ordered hits, all primitive, two multisets (4,6,8,8) and (5,5,6,10). Thus neither primitive period nor sum 26 at length four selects YHWH. The only nonprimitive four-letter hit is (6,6,6,6): a repeated two-letter motif would require reciprocal sum 1/3; the code enumerates these cases. 
Geometric interpretation: increments pi/v give three repetitions closing a circle; primitive letter period does not imply primitive angular closure or derive pi. Archimedes Measurement of a Circle prop. 3, Heath pp.93–98, primary source inspected by ARCHIVIST cycle4 (research/ARCHIVIST-YHWH-PI-4-cycle4-20261202.md); not independently reread here. No historical encoding claim. RG-R0.
Reproduction JS:
```js
const v=[1,2,3,4,5,6,7,8,9,10,20,30,40,50,60,70,80,90,100,200,300,400];
for(let n=1;n<=4;n++){let total=0,hit=0,primitive=0,balanced=[],nonprimitive=[];
function walk(a,p,s){if(a.length===n){total++;if(3n*s!==2n*p)return;hit++;if(a.reduce((x,y)=>x+y,0)===26)balanced.push(a);if(!a.some((_,i)=>i>0&&n%i===0&&a.every((x,j)=>x===a[j%i])))primitive++;else nonprimitive.push(a);return}for(let b of v)walk([...a,b],p*BigInt(b),s*BigInt(b)+p)}
walk([],1n,0n);console.log(n,total,hit,primitive,balanced,nonprimitive)}
```
