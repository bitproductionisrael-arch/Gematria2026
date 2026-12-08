console.log(JSON.stringify((()=>{// E8 mod 2, Dynkin tree arms 1,2,4 from vertex 0.
// Criterion: 136 zeros and 120 ones; all 240 roots project to 120 distinct classes.
const edges=[[0,1],[0,2],[2,3],[0,4],[4,5],[5,6],[6,7]];
const q=x=>{let s=0;for(let i=0;i<8;i++)s+=(x>>i)&1;for(const [i,j] of edges)s+=((x>>i)&1)*((x>>j)&1);return s%2};
let counts=[0,0];for(let x=0;x<256;x++)counts[q(x)]++;
// Generate roots by simple reflections in the integral simple-root basis.
let roots=new Map(), queue=[];function add(v){let k=v.join(',');if(!roots.has(k)){roots.set(k,v);queue.push(v)}}
for(let i=0;i<8;i++)add(Array.from({length:8},(_,j)=>+(i===j)));
for(let k=0;k<queue.length;k++){let v=queue[k];for(let i=0;i<8;i++){let p=2*v[i];for(let [a,b] of edges){if(a===i)p-=v[b];if(b===i)p-=v[a]}let w=v.slice();w[i]-=p;add(w)}}
let classes=new Map();for(let v of roots.values()){let x=v.reduce((s,a,i)=>s+((a&1)<<i),0);if(!classes.has(x))classes.set(x,[]);classes.get(x).push(v)}
let good=[...classes].every(([x,vs])=>q(x)===1&&vs.length===2&&vs[0].every((a,i)=>a===-vs[1][i]));
let shifts={};for(let t=0;t<256;t++){let n=0;for(let x=0;x<256;x++)if(q(x)===0&&q(x^t)===0)n++;shifts[n]=(shifts[n]||0)+1}
return {counts,roots:roots.size,classes:classes.size,antipodal:good,shifts};})(),null,2));
