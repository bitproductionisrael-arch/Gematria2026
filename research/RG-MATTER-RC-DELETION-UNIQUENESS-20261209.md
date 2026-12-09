# RG-MATTER-RC-DELETION-UNIQUENESS-20261209
RG-001; RG-R0. Goal: distinguish numerical rank from symmetry-forced deletion in the 1024→136 map. Criterion: enumerate all five order-preserving single-coordinate deletions; predict all ranks 136 but only central deletion descends to reverse-complement orbits.
Result (position, rank, violating words): (1,136,1020), (2,136,960), (3,136,0), (4,136,960), (5,136,1020). 5120 word-position tests, dependent; no statistical p-value, R0.
Proof: deletion at j followed by RC equals RC followed by deletion at 6-j. Central deletion therefore descends. Every deletion is surjective onto four-letter words, so every quotient map has rank 136 and kernel dimension 888. For any noncentral j, take a word with all A except C at j; deletion j yields AAAA while deletion 6-j retains C. These are not RC-equivalent. Thus uniqueness holds exactly within order-preserving single-coordinate deletion, not arbitrary maps. For any odd length and alphabet with fixed-point-free complement the same proof works using a distinct symbol; even for binary alphabet the single differing symbol cannot yield the complement of a constant word when output length >=2. No biological mechanism claimed. Standard equivariance and rank-nullity; application priority not independently checked.
Reproduction (JavaScript):
```js
const rc=w=>w.split('').reverse().map(x=>3-Number(x)).join('');
const canon=w=>[w,rc(w)].sort()[0];
const W=Array.from({length:1024},(_,i)=>i.toString(4).padStart(5,'0'));
const del=(w,j)=>w.slice(0,j)+w.slice(j+1);
const rows=Array.from({length:5},(_,j)=>{let f=w=>canon(del(w,j));return {position:j+1,rank:new Set(W.map(f)).size,violations:W.filter(w=>f(w)!==f(rc(w))).length}});
console.log(rows);
if(rows.filter(x=>x.violations===0).length!==1||rows.some(x=>x.rank!==136))throw Error("prediction failed");
```
