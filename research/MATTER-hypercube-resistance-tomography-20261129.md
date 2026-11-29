# MATTER — Resistance tomography on weighted binary cubes

2026-11-29. Independent mathematical model; no laboratory claim.

Question: can electrical resistance measurements recover directional bond conductances in a binary cube? On Q_n each edge flipping bit i has positive conductance g_i. N=2^n. Walsh character chi_s(x)=(-1)^popcount(s&x) diagonalizes the Laplacian with eigenvalue 2 sum_{i in s} g_i. From the pseudoinverse, resistance from origin to x is R(x)=2/N sum_{s:chi_s(x)=-1} 1/sum_{i in s}g_i. Taking the normalized Walsh transform gives Rhat(s)=-1/(N sum_{i in s}g_i) for nonzero s. Therefore g_i=-1/(N Rhat(2^i)). All other coefficients are independent consistency tests in the sense of additional constraints, not independent statistical observations: -1/(N Rhat(s)) must equal the sum of reconstructed singleton conductances. This is a falsifiable model test for measured resistance profiles. Unknown global resistance calibration leaves conductance ratios identifiable only. Requires labeled vertices and translation-invariant directional bonds. Noise amplification near zero coefficients and nonuniform defects not resolved.

For n=10 (1024 vertices), 10 directional parameters and 1013 non-singleton constraints; 1023 nonzero displacements measured. No special physical property of 1024 inferred. General background: spectral graph theory, Laplacian pseudoinverse and Walsh characters; proof above self-contained, no external literature search performed. Targeted repository search for effective resistance hypercube and hypercube resistance antipodal returned no results; not exhaustive.

Actual JS verification (n=2..7, 12 deterministic conductance vectors per n): {"checks":2952,"maxerr":5.471179065352771e-13}.

```js
function test(){let checks=0,maxerr=0;for(let n=2;n<=7;n++){let N=1<<n;for(let t=1;t<=12;t++){let g=Array.from({length:n},(_,i)=>1+(i*7+t*3)%11);let R=Array(N).fill(0);for(let s=1;s<N;s++){let w=g.reduce((a,v,i)=>a+((s>>i&1)?v:0),0);for(let x=0;x<N;x++){let p=s&x,b=0;while(p){b^=1;p&=p-1}if(b)R[x]+=2/(N*w)}}for(let s=1;s<N;s++){let f=0;for(let x=0;x<N;x++){let p=s&x,b=0;while(p){b^=1;p&=p-1}f+=(b?-1:1)*R[x]/N}let w=g.reduce((a,v,i)=>a+((s>>i&1)?v:0),0);let e=Math.abs(-1/(N*f)-w);maxerr=Math.max(maxerr,e);if(e>1e-8)throw Error(e);checks++}}}return {checks,maxerr}}
console.log(test());
```
