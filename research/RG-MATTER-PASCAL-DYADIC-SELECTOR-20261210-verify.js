const T=n=>n*(n+1n)/2n;
const hits=[],joint=[];let tests=0,direct=0;
for(let a=1;a<=12;a++)for(let l=1;l<=12;l++){
 const q=2n**BigInt(a),k=a*l,N=q**BigInt(l),f=l%2?0n:q**BigInt(l/2),M=(N+f)/2n,D=T(N)-T(M),A=(q-1n)*N*N,B=(N*N-N)/2n;tests++;
 if(D===3n**BigInt(k)){hits.push([Number(q),l]);if(5n*A===32n*B)joint.push([Number(q),l]);}
 if(N<=64n){const n=Number(N),b=Number(q),rc=x=>{let y=0;for(let i=0;i<l;i++){y=y*b+((x%b)^1);x=Math.floor(x/b)}return y};let c=0,S=new Set();for(let x=0;x<n;x++)for(let y=0;y<n;y++){if(x*n+y>rc(y)*n+rc(x))continue;c++;S.add([Math.min(x,rc(x)),Math.min(y,rc(y))].sort((a,b)=>a-b).join(','))}if(BigInt(c)!==T(N)||BigInt(S.size)!==T(M))throw Error('direct');direct++;}
}
let parity=[];for(let k=1;k<=8;k++){let r=[1],s=0;for(let n=0;n<2**k;n++){s+=r.reduce((a,b)=>a+b,0);r=[1,...r.slice(1).map((v,i)=>v^r[i]),1]}if(s!==3**k)throw Error('parity');parity.push(s)}
if(JSON.stringify(hits)!=='[[2,4],[4,2]]'||JSON.stringify(joint)!=='[[4,2]]')throw Error('selector');
console.log(JSON.stringify({tests,hits,joint,direct,parity},null,2));