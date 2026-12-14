const mon=[0,1,2,4,8]; for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)mon.push((1<<i)|(1<<j));
let hits=0,best=16,bestZero=16;
for(let c=0;c<2048;c++){let errors=0;for(let v=0;v<16;v++){let t=0;mon.forEach((m,i)=>{if((c>>i&1)&&((v&m)===m))t^=1});errors+=Number(t!==Number(v!==0));}hits+=Number(errors===0);best=Math.min(best,errors);if(!(c&1))bestZero=Math.min(bestZero,errors);}
let S=0;for(let u=0;u<16;u++)for(let v=0;v<16;v++)S+=Number(u<=v);
if(hits!==0||best!==1||bestZero!==3||S!==136)throw Error("failed");
console.log(JSON.stringify({tests:2048,hits,best,bestZero,transversal:S}));