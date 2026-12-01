# MATTER — Parallel bond defect interaction in hypercubes
2026-12-01. Exact graph model, not a laboratory experiment.
Question: does separation of two parallel failed bonds affect network redundancy even when single-bond resistance is identical?
Let Q_d have unit conductance edges, d>=2. Two equally oriented edges along coordinate 1 have transverse Hamming distance h=1,...,d-1. Let b,c be their incidence vectors. Transfer resistance T=b^T L^+ c. Walsh characters diagonalize L with eigenvalues 2|S|. Only subsets containing coordinate 1 contribute, giving T=2^(1-d) sum_{j=0}^h sum_{k=0}^{d-1-h} (-1)^j C(h,j) C(d-1-h,k)/(1+j+k).
Using 1/(1+j+k)=integral_0^1 x^(j+k) dx gives T=2^(1-d) integral_0^1 (1-x)^h(1+x)^(d-1-h) dx. Strictly positive and strictly decreasing with h, since the ratio of successive integrands is (1-x)/(1+x)<1 in the interior. R=T(d,0)=2(1-2^-d)/d.
By matrix-tree theorem and rank-two determinant lemma on the mean-zero subspace, the ratio of spanning tree counts after deleting both edges to the original is P=(1-R)^2-T^2. Thus P strictly increases with separation. It is also the probability that a uniform random spanning tree avoids both edges. This is a redundancy proxy, not a general failure probability or measured material property. For independent uniform spanning tree sampling the prediction is testable.
Q10 has 1024 vertices, R=0.1998046875. Results:
[
  {
    "h": 1,
    "T": 0.021983506944444477,
    "p": 0.6398292635693962
  },
  {
    "h": 2,
    "T": 0.005251736111111104,
    "p": 0.6402849574147919
  },
  {
    "h": 3,
    "T": 0.0019717261904761895,
    "p": 0.6403086504428024
  },
  {
    "h": 4,
    "T": 0.0009889632936507882,
    "p": 0.6403115600985765
  },
  {
    "h": 5,
    "T": 0.0005983382936507883,
    "p": 0.640312180138259
  },
  {
    "h": 6,
    "T": 0.00040922619047619114,
    "p": 0.6403123706808976
  },
  {
    "h": 7,
    "T": 0.00030381944444444656,
    "p": 0.6403124458407178
  },
  {
    "h": 8,
    "T": 0.00023871527777777926,
    "p": 0.6403124811619888
  },
  {
    "h": 9,
    "T": 0.0001953124999999986,
    "p": 0.6403125
  }
]
Independent direct Walsh enumeration compared with grouped binomial sum for d=2..10, all 45 comparisons passed at tolerance 1e-12; strict monotonicity also checked.
Reproduction JavaScript:
```js
(n,k)=>k<0||k>n?0:k===0?1:C(n-1,k-1)+C(n-1,k)
function transfer(d,h){let s=0;for(let j=0;j<=h;j++)for(let k=0;k<=d-1-h;k++)s+=(-1)**j*C(h,j)*C(d-1-h,k)/(1+j+k);return 2**(1-d)*s}
for(let d=2;d<=10;d++) for(let h=1;h<d;h++){let s=0;for(let m=0;m<2**(d-1);m++){let pop=x=>x.toString(2).replace(/0/g,"").length;s+=(-1)**pop(m&((1<<h)-1))/(1+pop(m));} if(Math.abs(s*2**(1-d)-transfer(d,h))>1e-12)throw Error("mismatch");console.log(d,h,transfer(d,h),(1-transfer(d,0))**2-transfer(d,h)**2);}
```
Background: Kirchhoff matrix-tree theorem; Burton and Pemantle (1993), Local characteristics, entropy and limit theorems for spanning trees and domino tilings via transfer-impedances. The transfer-current framework is known; the explicit monotonic specialization is derived here, global novelty not established. Targeted repository search "spanning tree hypercube defect" returned no matches; not exhaustive.