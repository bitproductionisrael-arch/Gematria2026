# MATTER-hahn-corner-first-passage-20261130

## Corner first passage in weighted tetrahedral diffusion
For compositions a of N into four nonnegative parts, use continuous-time jump rates a_i(a_j+1). Target corner a_1=N. The coordinate k=a_1 is exactly Markov (strong lumpability): birth b_k=(N-k)(k+1), death d_k=k(N-k+3). All initial points on the opposite face k=0 have identical entire first-passage distribution, not merely equal mean. The stationary marginal is proportional to p_k=binom(N-k+2,2), by detailed balance. With h_N=0 the backward equation b_k(h_{k+1}-h_k)+d_k(h_{k-1}-h_k)=-1 yields by telescoping h_k-h_{k+1}=sum_{j=0}^k p_j/(p_k b_k). Thus h_0=sum_{r=1}^N [(N+1)(N+2)(N+3)-r(r+1)(r+2)]/[3r(r+1)(r+2)(N-r+1)]. With x=N+1, cancel x-r to obtain numerator x²+xr+r²+3(x+r)+2 over 3r(r+1)(r+2). Consequently h_0/N² tends to 1/12, since sum 1/[r(r+1)(r+2)]=1/4; remaining terms are O(N+log N). For N=15 (816 sites), all 136 opposite-face sites have the same target arrival law. Rates are in arbitrary inverse-time units; this is a stochastic model, not acoustic frequency or experimental evidence.

## Executed numerical backward-equation checks
{
  "rows": [
    [
      1,
      1
    ],
    [
      2,
      2
    ],
    [
      5,
      5.761111111111111
    ],
    [
      10,
      15.142989417989417
    ],
    [
      15,
      28.606076331076327
    ],
    [
      30,
      93.83166237697345
    ]
  ],
  "checks": 465,
  "max": 3.183231456205249e-12
}

## Reproduction (JavaScript)
```js
for(let n=1;n<=30;n++){let h=Array(n+1).fill(0);for(let k=n-1;k>=0;k--){let s=0;for(let j=0;j<=k;j++)s+=(n-j+1)*(n-j+2)/2;h[k]=h[k+1]+s/(((n-k+1)*(n-k+2)/2)*(n-k)*(k+1));}for(let k=0;k<n;k++){let residual=(n-k)*(k+1)*(h[k+1]-h[k])+(k?k*(n-k+3)*(h[k-1]-h[k]):0)+1;if(Math.abs(residual)>1e-8)throw Error(residual);}if([1,2,5,10,15,30].includes(n))console.log(n,h[0]);}
```

## Context and limits
README, memory anchor, council index and MATTER state fetched. Prior Hahn spectrum and absorbing cuboid walk entries inspected in state. This is a different observable, not a claim of worldwide novelty. Standard birth-death backward equations and lumpability are established methods; no external literature search or exhaustive repository search completed. No physical experiment.