const key=x=>x.join(',');
const R=p=>[-p[1],p[0]], rot=(p,k)=>{while(k--)p=R(p);return p};
const J=x=>[...R(x.slice(0,2)),...R(x.slice(2))];
const canon=x=>{let a=[];for(let i=0;i<4;i++){a.push(key(x));x=J(x)}return a.sort()[0]};
const cp=p=>[0,1,2,3].map(k=>key(rot(p,k))).sort()[0].split(',').map(Number);
const Q=x=>key([...cp(x.slice(0,2)),...cp(x.slice(2))]);
const arr=k=>k.split(',').map(Number);
const axis=x=>(x[0]===0&&x[1]===0)||(x[2]===0&&x[3]===0);
const T=x=>canon([...R(x.slice(0,2)),...x.slice(2)]), S=x=>canon([...x.slice(2),...x.slice(0,2)]);
const perms=a=>a.length?a.flatMap((v,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[v,...p])):[[]];
const check=(b)=>{if(!b)throw Error('failed')};
for(let m=1;m<=6;m++){
 const n=2*m,Y=new Set();
 for(let a=-m;a<=m;a++)for(let b=-m;b<=m;b++)for(let c=-m;c<=m;c++)for(let d=-m;d<=m;d++)if(Math.max(...[a,b,c,d].map(Math.abs))===m)Y.add(canon([a,b,c,d]));
 const B=[...Y].filter(k=>!axis(arr(k))),Z=new Set(B.map(k=>Q(arr(k)))),h={};
 check(Y.size===2*n*(n*n+1)&&Y.size-B.length===2*n&&B.length===2*n**3&&Z.size===n**3/2);
 for(const p of perms([0,1,2,3])){if(Math.floor(p[0]/2)!==Math.floor(p[1]/2))continue;for(let mask=0;mask<16;mask++){
  const f=k=>Q(p.map((j,i)=>arr(k)[j]*((mask>>i&1)?1:-1)));
  check(new Set([...Z].map(f)).size===Z.size);
  if([...Z].every(k=>f(f(k))===k)){let z=[...Z].filter(k=>f(k)===k).length;h[z]=(h[z]||0)+1}
 }}
 console.log(n,Y.size,Y.size-B.length,B.length,Z.size,JSON.stringify(h));
 if(n===8){
  const seen=new Set(),counts={};for(const k of B){if(seen.has(k))continue;let o=new Set(),v=k;for(let i=0;i<4;i++){o.add(v);o.add(S(arr(v)));v=T(arr(v))}for(const w of o)seen.add(w);counts[o.size]=(counts[o.size]||0)+1}
  check(counts[4]===8&&counts[8]===124&&h[16]===undefined);console.log('geometry D4',counts);
 }
}
const D=[];for(let u=0;u<16;u++)for(let v=0;v<16;v++)for(let c=0;c<4;c++)D.push([u,v,c]);
const dc={};const ds=new Set();for(const [u,v,c] of D){if(ds.has(key([u,v,c])))continue;const o=new Set();for(let k=0;k<4;k++){o.add(key([u,v,(c+k)%4]));o.add(key([v,u,(5-c-k+4)%4]))}for(const x of o)ds.add(x);dc[o.size]=(dc[o.size]||0)+1}check(dc[4]===16&&dc[8]===120);console.log('DNA D4',dc);