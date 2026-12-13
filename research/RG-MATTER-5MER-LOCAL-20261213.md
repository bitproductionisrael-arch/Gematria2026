# RG-001 — local chemical selectors (2026-12-13)
Goal: remove alphabet ordering while retaining reverse-complement invariance. Exhaustive test: two mirrored Watson–Crick match flags and central GC flag partition 1024 five-mers into 8 classes of sizes 32,96,288 (multiplicities 2,4,2). All 256 unions fail to reach 136, since all sizes are divisible by 32.
Refine each mirrored pair by GC count (0,1,2) and complement-match flag. This gives 50 classes: 32 of size 8, 16 of size 32, 2 of size 128. Exact subset-sum DP counts 9,602,385,184 selectors of weight 136 among 2^50. Minimum two classes (8+128). Example: central AT, both mirrored pairs AT-only and noncomplementary (8); or central AT, both mirrored pairs mixed AT/GC (128). Both are invariant under reverse complement, reversal and complement separately. No alphabet order or fixed central nucleotide. Selection is retrospective and nonunique; no biological mechanism. RG-R0; two nested dependent model families, no p-value or multiplicity claim. Standard counting/subset-sum methods; external priority not established.
Reproduction Python:
```python
from itertools import product
from collections import Counter
C=dict(zip('ACGT','TGCA'))
W=list(product('ACGT',repeat=5))
def pair(a,b): return (sum(x in 'GC' for x in (a,b)),a==C[b])
def f(w): return (pair(w[0],w[4]),pair(w[1],w[3]),w[2] in 'GC')
r=Counter(map(f,W))
assert all(f(w)==f(tuple(C[x] for x in w[::-1])) for w in W)
dp=[0]*1025;dp[0]=1
for v in r.values():
 for j in range(1024,v-1,-1): dp[j]+=dp[j-v]
assert sum(dp)==2**50
assert dp[136]==9602385184
print(Counter(r.values()),dp[136])
```
Actual local output: classes 50; sizes [(8,32),(32,16),(128,2)]; hits 9602385184; minimum 2.