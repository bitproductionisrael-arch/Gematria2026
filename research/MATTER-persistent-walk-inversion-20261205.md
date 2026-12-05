# MATTER-persistent-walk-inversion-20261205
Persistent random walk: inverse correlation from MSD curvature.
Unit steps ±1, unbiased initial direction, constant continuation probability p, rho=2p−1. M(n)=n+2 sum_{k=1}^{n−1}(n−k)rho^k. Therefore M(n+1)−2M(n)+M(n−1)=2rho^n for n≥1 (M(0)=0). In particular p=M(2)/4. More generally for stationary unit increments the second difference equals twice the lag-n autocorrelation, by expanding the square. This is an identifiability diagnostic, not proof of Markov dynamics: higher moments can differ. Prior art: https://pmc.ncbi.nlm.nih.gov/articles/PMC2504494/ and MIT lecture 10 (2003), https://www.ocw.mit.edu/courses/18-366-random-walks-and-diffusion-fall-2006/8c699d35fafdde8b4741d0aea231e706_lecture10.pdf . No novelty claim or lab evidence.
Numerical distribution propagation: 1344 parameter/time pairs, max absolute error 1.0231815394945443e-12, zero failures at 1e-8. Code (JS):
```js
for(let j=0;j<=20;j++){let p=j/20,rho=2*p-1,d=new Map([["1,1",.5],["-1,-1",.5]]);for(let n=1;n<=64;n++){let m=0;for(const [k,w] of d){let [x,v]=k.split(",").map(Number);m+=x*x*w}let f=n;for(let k=1;k<n;k++)f+=2*(n-k)*rho**k;if(Math.abs(m-f)>1e-8)throw Error("fail");let e=new Map();for(const [k,w] of d){let [x,v]=k.split(",").map(Number);for(const [u,a] of [[v,p],[-v,1-p]]){let z=`${x+u},${u}`;e.set(z,(e.get(z)||0)+w*a)}}d=e}}
```
RG-R0: deterministic identity, 1344 dependent numerical checks, no rarity null or p-value, no multiplication of evidence; retrospective search count unknown, no multiplicity claim.
