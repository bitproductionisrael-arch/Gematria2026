// Exact signed constraint graph, no floating point.
const W=Array.from({length:1024},(_,i)=>Array.from({length:5},(_,j)=>(i>>(2*j))&3));
const id=w=>w.reduce((s,x,j)=>s+(x<<(2*j)),0), sg=[1,1,-1,-1], adj=W.map(()=>[]);
let lifts=0;
for(let c=0;c<5;c++){let [a,b,d,e]=[0,1,2,3,4].filter(x=>x!==c);
for(let pairs of [[[a,b],[d,e]],[[a,d],[b,e]],[[a,e],[b,d]]]){lifts++;
W.forEach((w,i)=>{if(w[c])return;let v=w.slice();for(let [x,y] of pairs)[v[x],v[y]]=[v[y],v[x]];
adj[i].push([id(v),-sg[w[a]]*sg[w[b]]*sg[w[d]]*sg[w[e]]]);});}}
let seen=Array(1024).fill(0), counts=Array(6).fill(0);
for(let i=0;i<1024;i++){if(seen[i])continue;seen[i]=1;let stack=[i],bad=false;while(stack.length){let u=stack.pop();for(let [v,s] of adj[u]){let t=seen[u]*s;if(seen[v]){if(seen[v]!==t)bad=true;}else{seen[v]=t;stack.push(v);}}}if(!bad)counts[W[i].filter(Boolean).length]++;}
const result={lifts,complement_by_support:counts,span:1024-counts.reduce((a,b)=>a+b,0)}; console.log(JSON.stringify(result));