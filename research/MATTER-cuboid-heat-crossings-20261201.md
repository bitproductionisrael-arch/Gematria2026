# Cuboid heat-trace crossings — 2026-12-01

A=(8,20,26), B=(10,16,28). Both have sum 54 and pair-product sum 888; volumes 4160 and 4480. Exhaustive sorted positive integer enumeration at fixed sum and pair sum returned only these two triples. Existing geometry is not new; this study tests thermal discrimination. Repository search for "thermal relaxation cuboid" returned no matches, not a proof of novelty.

Model: unit nearest-neighbor conductances, equal node heat capacities, insulated boundaries, dT/dt=-LT. Path eigenvalues 4 sin²(pi k/(2n)), Cartesian sums; reference https://conferences.matheo.si/event/10/attachments/79/161/Lecture_1_Laplacian_Mednykh_Rogla_2015.pdf . Heat trace H(t)=product of three path heat traces. It is total return probability, not total heat or normalized mean. At t=0 difference is 320; at t=10 positive, t=100 negative, t=1000 positive. Continuity implies at least two crossings (numerical signs, not interval-certified); no claim of exactly two. At late times B dominates because its gap is smaller and both gaps simple. Gap ratio gives ratio of slowest relaxation times B/A. Experimental prediction: prepare longest-axis cosine modes on two equal-conductance thermal networks; measure exponential decay. No physical experiment performed. Standard spectral theory, project-specific application, world novelty unestablished.

Reproduction JS:
```js
const A=[8,20,26],B=[10,16,28];
const spec=n=>Array.from({length:n},(_,i)=>4*Math.sin(Math.PI*i/(2*n))**2);
const H=(a,t)=>a.reduce((p,n)=>p*spec(n).reduce((s,l)=>s+Math.exp(-t*l),0),1);
const D=t=>H(B,t)-H(A,t);
const rows=[0,1,10,100,1000].map(t=>[t,H(A,t),H(B,t),D(t)]);
const roots=[[10,100],[100,1000]].map(([a,b])=>{for(let i=0;i<45;i++){let m=(a+b)/2;if(D(a)*D(m)>0)a=m;else b=m;}return (a+b)/2;});
const gap=a=>spec(Math.max(...a))[1];
console.log(JSON.stringify({rows,roots,ratio:gap(A)/gap(B)}));
```
Actual output:
```json
{
  "rows": [
    [
      0,
      4160,
      4480,
      320
    ],
    [
      1,
      167.76685889171776,
      177.16302382533743,
      9.396164933619673
    ],
    [
      10,
      7.944633413504038,
      8.158727549789289,
      0.21409413628525087
    ],
    [
      100,
      1.341034508737201,
      1.3187434022128284,
      -0.022291106524372717
    ],
    [
      1000,
      1.000000464544616,
      1.0000034553727706,
      0.0000029908281544699378
    ]
  ],
  "roots": [
    17.448556197056604,
    120.25573081828469
  ],
  "ratio": 1.159568907064871
}
```
