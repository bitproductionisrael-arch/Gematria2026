# MATTER — Sixfold diffusion anisotropy
2026-11-29. Model: continuous-time symmetric nearest-neighbor random walk on infinite triangular lattice, rate D per bond, spacing a. Set q=a|k|. Decay rate / D = L(q,t)=2 sum_{j=0..2}(1-cos(q cos(t-j*pi/3))).

## Proof
Using cosine power identities and cancellation of harmonics 2 and 4 over the three axes, sums of powers 2,4,6 are 3/2,9/8,(30+3cos(6t))/32 respectively. Taylor expansion yields L=3q²/2-3q⁴/32+(10+cos(6t))q⁶/3840+O(q⁸). Thus the first angular anisotropy is sixth order; axis vs 30 degrees difference is q⁶/1920+O(q⁸). Effective diffusivity is 3Da²/2. A square nearest-neighbor lattice instead has fourth-order anisotropy. Prediction: Fourier decay measurements at equal wave number along the two directions converge to the stated coefficient; no laboratory evidence claimed. Known symmetry/Taylor method, not a claim of global novelty. Relevant corpus: memory anchor E8/A2 hexagonal geometry and prior triangular rigidity. Targeted repository searches for sixth order anisotropy hexagonal diffusion and triangular lattice dispersion isotropy returned zero results; not exhaustive.

## Executed JS results
1080 angular moment comparisons; maximum absolute errors [4.440892098500626e-16,6.661338147750939e-16,7.771561172376096e-16]. Rows [q,L(q,0),L(q,pi/6),difference/q^6]:
[[1,1.4090651407022299,1.4085626205901725,0.0005025201120574252],[0.8,0.9223426052941288,0.9222091616992779,0.0005090469163929046],[0.6,0.5279828136782192,0.5279588243552251,0.0005141744468895313],[0.4,0.2376117006292633,0.2376095794559752,0.0005178645722900166],[0.3,0.1342427100046188,0.13424233153582815,0.0005191615783820552]]
Limit 0.0005208333333333333.

## Reproduction JS
```js
const L=(q,t)=>[0,1,2].reduce((s,j)=>s+4*Math.sin(q*Math.cos(t-j*Math.PI/3)/2)**2,0);
for(let q of [1,.8,.6,.4,.3]) console.log(q,L(q,0),L(q,Math.PI/6),(L(q,0)-L(q,Math.PI/6))/q**6);
for(let i=0;i<360;i++)for(let k of [2,4,6]){let t=i*Math.PI/180;let a=[0,1,2].reduce((s,j)=>s+Math.cos(t-j*Math.PI/3)**k,0);let b=k===2?1.5:k===4?9/8:(30+3*Math.cos(6*t))/32;if(Math.abs(a-b)>1e-12)throw Error('moment');}
```
