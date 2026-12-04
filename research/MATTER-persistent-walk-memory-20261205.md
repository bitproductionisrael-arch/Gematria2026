# Persistent walk memory — 2026-12-05
For a symmetric initial direction and probability p of retaining direction, rho=2p-1. E[v_i v_j]=rho^|i-j| by conditional expectation. Thus MSD(n)=n+2 sum_{k=1}^{n-1}(n-k)rho^k. At rho=1 motion is ballistic; rho=-1 yields parity oscillation. For |rho|<1, MSD/n tends to (1+rho)/(1-rho). This is a known result, not a priority claim. Source: https://pmc.ncbi.nlm.nih.gov/articles/PMC2504494/ and MIT lecture 10 https://ocw.mit.edu/courses/18-366-random-walks-and-diffusion-fall-2006/8c699d35fafdde8b4741d0aea231e706_lecture10.pdf
Independent distribution propagation: 1260 comparisons, maximum absolute error 1.0231815394945443e-12. No laboratory evidence. RG-R0: deterministic identity, no rarity population; 21 parameter values and 60 times, dependent comparisons, no inferential p-value or multiplicity claim.
Reproduction (JS):
```js
let checks=0,max=0; for(let j=0;j<=20;j++){let rho=j/10-1,p=(1+rho)/2;let d=new Map([["0,1",.5],["0,-1",.5]]);for(let n=1;n<=60;n++){let e=new Map();for(const [k,w] of d){let [x,v]=k.split(",").map(Number);for(const s of [v,-v]){let key=[x+s,s].join(",");e.set(key,(e.get(key)||0)+w*(s===v?p:1-p))}}d=e;let ms=0;for(const [k,w] of d)ms+=Number(k.split(",")[0])**2*w;let f=n;for(let k=1;k<n;k++)f+=2*(n-k)*rho**k;max=Math.max(max,Math.abs(ms-f));checks++;}} console.log(checks,max);
```
