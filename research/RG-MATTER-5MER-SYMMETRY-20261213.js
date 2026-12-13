// RG-001: natural symmetry obstruction, five-base words.
const words=Array.from({length:1024},(_,n)=>Array.from({length:5},(_,i)=>(n>>(2*i))&3));
const id=w=>w.reduce((s,x,i)=>s+(x<<(2*i)),0);
const perms=[];for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++)for(let d=0;d<4;d++){let p=[a,b,c,d];if(new Set(p).size===4)perms.push(p)}
// Complement x XOR 1. Independent paired relabelings, central commuting relabelings, pair exchange.
const generators=[];
for(const [i,j] of [[0,4],[1,3]])for(const p of perms)generators.push(w=>{let v=w.slice();v[i]=p[w[i]];v[j]=p[w[j]^1]^1;return v});
for(const p of perms.filter(p=>p.every((x,i)=>p[i^1]===(x^1))))generators.push(w=>{let v=w.slice();v[2]=p[w[2]];return v});
generators.push(w=>[w[1],w[0],w[2],w[4],w[3]]);
const seen=new Set(),orbits=[];
for(let i=0;i<1024;i++){if(seen.has(i))continue;let q=[i];seen.add(i);for(let k=0;k<q.length;k++)for(const g of generators){let j=id(g(words[q[k]]));if(!seen.has(j)){seen.add(j);q.push(j)}}orbits.push(q.length)}
orbits.sort((a,b)=>a-b);
const sizes=Array.from({length:1<<orbits.length},(_,m)=>orbits.reduce((s,x,i)=>s+((m>>i)&1)*x,0)).sort((a,b)=>a-b);
if(JSON.stringify(orbits)!=="[64,384,576]"||sizes.includes(136)||sizes.includes(888))throw Error("failed");
const output=JSON.stringify({words:seen.size,generators:generators.length,orbits,sizes,matching:0},null,2);
console.log(output);
