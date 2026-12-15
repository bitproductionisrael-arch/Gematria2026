const prod=(a,n)=>n===0?[[]]:prod(a,n-1).flatMap(x=>a.map(y=>[...x,y]));
const perms=a=>a.length===0?[[]]:a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p]));
const V=prod([-3,-2,-1,0,1,2,3],4).filter(v=>Math.max(...v.map(Math.abs))===3);
const eq=(a,b)=>a.every((x,i)=>x===b[i]);
const neg=v=>v.map(x=>-x);
const hist={};let total=0;
for(const p of perms([0,1,2,3]))for(const s of prod([-1,1],4)){
 const g=v=>p.map((j,i)=>s[i]*v[j]);
 if(![0,1,2,3].every(i=>{const e=[0,0,0,0];e[i]=1;return eq(g(g(e)),e)}))continue;
 const t=(V.filter(v=>eq(g(v),v)).length-V.filter(v=>eq(g(v),neg(v))).length)/2;
 hist[t]=(hist[t]||0)+1;total++;
}
if(hist[-72]||V.length!==1776||total!==76)throw Error("unexpected");
const result={shell:V.length,involutions:total,traceHistogram:hist,target:-72,matches:hist[-72]||0};
console.log(JSON.stringify(result,null,2));
