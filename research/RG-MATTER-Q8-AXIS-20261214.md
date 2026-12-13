# RG-001 — Q8 axis distinction threshold (2026-12-14)
Question and criterion before enumeration: find the minimum k of individually distinguished coordinate axes such that an invariant 136-edge subset exists under permutations of the remaining 8-k axes. This advances the generator by quantifying necessary symmetry breaking, not by claiming physical dynamics.
For k=0 the orbit weights are 8*C(7,j); modulo 7 only the two endpoints contribute 1 each. For k=1 the distinguished-direction orbits have weights C(7,j), and the other directions have weights 7*C(6,j) for each distinguished bit. Again only two endpoint orbits contribute 1 each modulo 7. Thus 136 mod 7 = 3 is impossible in both cases.
For k=2 exact orbit enumeration and subset-sum DP gives 52 orbits, 5,246,806,684 invariant subsets of size 136. Hence k=2 is minimal in this nested family, not among all subgroups. No unique generator.
Python run output (k, orbits, edges, candidate unions, matches):
0 8 1024 256 0
1 22 1024 4194304 0
2 52 1024 4503599627370496 5246806684
Reproduction:
```python
from collections import Counter
for k in range(3):
    c=Counter()
    for x in range(256):
        for d in range(8):
            if x>>d&1: continue
            c[d if d<k else k,x&((1<<k)-1),(x>>k).bit_count()]+=1
    dp={0:1}
    for w in c.values():
        for s,n in list(dp.items()):
            dp[s+w]=dp.get(s+w,0)+n
    print(k,len(c),sum(c.values()),2**len(c),dp.get(136,0))
```
RG-R0: three nested dependent models, exact counts not independent evidence; target chosen retrospectively, no calibrated null or multiplicity-adjusted p-value. Standard orbit-stabilizer and subset-sum methods; external priority of application not established. No physical or biological evidence.
