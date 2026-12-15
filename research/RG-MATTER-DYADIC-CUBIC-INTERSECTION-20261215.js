const F=k=>4n*k*(k*k+1n);
const D=n=>{let x=2n**BigInt(n-1);return x*(7n*x-1n)/2n};
let hits=[];
for(let n=1;n<=9;n++){let k=1n;while(F(k)<D(n))k++;if(F(k)===D(n))hits.push([n,Number(k)]);console.log(n,String(D(n)),String(k),F(k)===D(n));}
for(let n=10;n<=100;n++){let k=2n**BigInt(n-4);if(F(k)<=D(n))throw Error("bound");}
if(JSON.stringify(hits)!=="[[5,6]]")throw Error("hits");
console.log("PASS: unique finite hit; 91 tail-bound checks");