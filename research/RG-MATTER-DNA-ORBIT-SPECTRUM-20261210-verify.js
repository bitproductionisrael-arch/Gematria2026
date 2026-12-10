function run(){const out=[];for(let n=1;n<=8;n++){let N=4**n,seen=[new Set(),new Set(),new Set(),new Set()];for(let i=0;i<N;i++){let x=i,r=0;for(let j=0;j<n;j++){r=4*r+x%4;x=Math.floor(x/4)}let c=N-1-i,rc=N-1-r;[i,Math.min(i,r),Math.min(i,rc),Math.min(i,r,c,rc)].forEach((v,j)=>seen[j].add(v))}out.push([n,...seen.map(s=>s.size)])}return out;}
console.log(JSON.stringify(run()));
