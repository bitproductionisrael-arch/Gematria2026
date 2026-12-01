# MATTER — Cycle trap spacing, 2026-12-01
Question: how does spatial distribution of identical perfect absorbers change diffusion capture time on a periodic one-dimensional lattice?
Model: N sites on a cycle, unbiased nearest-neighbor discrete-time walk, k absorbing sites, uniform initial site including traps. Positive cyclic gaps g_i sum to N.
Theorem: mean absorption time = sum(g_i^3-g_i)/(6N). Within a gap, t(j)=j(g-j), since t(0)=t(g)=0 and 2t(j)=2+t(j-1)+t(j+1). Uniqueness follows from the discrete maximum principle. Summing j(g-j) gives (g^3-g)/6. Convexity by integer exchange: f(g+1)-f(g)=g(g+1)/2, strictly increasing. Moving one unit from a gap at least two larger to a smaller gap strictly reduces the sum. Thus minima have gaps differing by at most one; maxima have k-1 gaps of 1 and one of N-k+1. For q=floor(N/k), r=N mod k, minimum numerator is (k-r)f(q)+r f(q+1); maximum f(N-k+1).
For N=1024,k=4: evenly spaced mean 10922.5 steps; contiguous traps mean 173230.99609375 steps. Same absorber count, different geometry. Prediction applies to ideal periodic random walk, not measured physical material. Standard gambler's ruin expected duration and convexity; no global novelty claim. Repository search for "isospectral mass chain" was unrelated to final topic; targeted trap search required before claiming corpus novelty.
Actual exhaustive verification: 262140 configurations with site 0 trapped, N=3..18; zero failures. Verified recurrence, sum and extremal bounds. Rotation covers all nonempty trap sets. Reproducible JS:
```js
let checks=0,fail=0;
for(let n=3;n<=18;n++)for(let mask=1;mask<(1<<n);mask++){
 if(!(mask&1))continue;
 let a=[];for(let i=0;i<n;i++)if(mask>>i&1)a.push(i);
 let gaps=a.map((v,i)=>(a[i+1]??n)-v),t=Array(n).fill(0);
 for(let i=0;i<a.length;i++)for(let j=1;j<gaps[i];j++)t[(a[i]+j)%n]=j*(gaps[i]-j);
 let sum=t.reduce((x,y)=>x+y,0),f=g=>(g**3-g)/6;
 let ok=sum===gaps.reduce((s,g)=>s+f(g),0);
 for(let i=0;i<n;i++)if(!(mask>>i&1))ok&&=2*t[i]===2+t[(i+n-1)%n]+t[(i+1)%n];
 let k=a.length,q=Math.floor(n/k),r=n%k;
 ok&&=sum>=(k-r)*f(q)+r*f(q+1)&&sum<=f(n-k+1);
 checks++;if(!ok)fail++;
}
console.log({checks,fail});
```
Output: {checks:262140,fail:0}.
Limitations: unbiased homogeneous steps, perfect static traps, uniform initial condition. No experiment, no claims of supernatural identity.
Targeted repository search result: {"results":[]}