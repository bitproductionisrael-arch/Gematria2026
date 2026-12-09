# RG-MATTER-DYADIC-CT-20261209 — RG-001 / RG-003
Goal: discriminate the binary generator from the centered triangular geometry already documented in the phase ladder.
Criterion before enumeration: exact equality T(2^k)=CT3(m), k=0..4096; unrestricted control a=1..100000.
T(a)=a(a+1)/2; CT3(m)=1+3m(m-1)/2. Equality iff t=1 mod 3 and D=1+8(t-1)/3 is an odd square. Odd k impossible modulo 3.
Executed local exhaustive integer test: 4097 trials, 2049 eligible, hits (k,m,t)=(0,1,1),(2,3,10),(4,10,136). Unrestricted 100000 trials: nine hits at a=1,4,16,61,229,856,3196,11929,44521.
At a=16, 4a²=1024 and 4a²-T(a)=888. This is the largest matching dyadic index within tested range, not an infinite uniqueness theorem. General equality is a generalized Pell equation: (2a+1)^2-3(2m-1)^2=6. Classical Pell methods are prior art; novelty of restricted intersection not established. R0: retrospective choice, no probability model, dependent tests, no multiplicity-adjusted p-value. No physical claim.
Code:
```python
from math import isqrt
for mode,indices in [('dyadic',(2**k for k in range(4097))),('all',range(1,100001))]:
 hits=[]; eligible=0
 for a in indices:
  t=a*(a+1)//2
  if (t-1)%3: continue
  eligible+=1
  d=1+8*((t-1)//3); s=isqrt(d)
  if s*s==d: hits.append((a,(s+1)//2,t))
 print(mode,eligible,hits)
```
