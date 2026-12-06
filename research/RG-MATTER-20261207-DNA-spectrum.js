// DNA Hamming graph quotient; test predicted multiplicities before enumeration.
const pred=[1,6,30,54,45], q=4,n=4;
const words=Array.from({length:256},(_,i)=>Array.from({length:4},(_,j)=>(i>>(2*j))&3));
const id=w=>w.reduce((s,x,j)=>s+(x<<(2*j)),0);
const rc=w=>id([...w].reverse().map(x=>x^3));
const reps=words.map((w,i)=>Math.min(i,rc(w)));
const R=[...new Set(reps)], idx=new Map(R.map((x,i)=>[x,i]));
const B=R.map(i=>{let a=Array(136).fill(0);for(let j=0;j<4;j++)for(let x=0;x<4;x++)if(x!==words[i][j]){let w=[...words[i]];w[j]=x;a[idx.get(reps[id(w)])]++}return a});
const eig=[12,8,4,0,-4];
let P=B.map((r,i)=>r.map((_,j)=>+(i===j))), traces=[];
for(let k=0;k<=5;k++){traces.push(P.reduce((s,r,i)=>s+r[i],0));P=P.map(r=>B[0].map((_,j)=>r.reduce((s,x,i)=>s+x*B[i][j],0)))}
const expected=traces.map((_,k)=>eig.reduce((s,x,i)=>s+pred[i]*x**k,0));
if(JSON.stringify(traces)!==JSON.stringify(expected))throw Error('FAIL');
console.log(JSON.stringify({vertices:R.length,eig,pred,traces,expected,pass:true}));
// Actual output: {"vertices":136,"eig":[12,8,4,0,-4],"pred":[1,6,30,54,45],"traces":[136,0,1728,3840,64512,430080],"expected":[136,0,1728,3840,64512,430080],"pass":true}