const V=[];for(let a=0;a<4;a++)for(let u=0;u<16;u++)for(let v=0;v<16;v++)if(a!==0||u>v)V.push(a*256+u*16+v);
const S=new Set(V),counts={};for(const x of V){let d=0;for(let i=0;i<5;i++)for(let k=1;k<4;k++)if(S.has(x^(k<<(2*i))))d++;counts[d]=(counts[d]||0)+1}
if(V.length!==888||Object.values(counts).every(n=>n%37===0))throw Error("criterion failed");console.log(JSON.stringify({n:V.length,counts}));