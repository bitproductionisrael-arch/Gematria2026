# RG-MATTER-DNA-BALANCE-THRESHOLD-20261209
RG-001; RG-R0. Advances the 26/110 proton partition by testing its first breakdown beyond tetranucleotides. Predeclared criterion: for excess weights (+1,-1,+r,-r), first balanced composition not pairwise equal occurs at length r+1. Control r=1..7, lengths 1..8, exhaustive RC representatives (56 cells, 611660 word visits). Proof: a-t=-r(g-c); if g-c nonzero, n>=|a-t|+|g-c| >=r+1. Equality attained by r copies of A and one C or complementary composition. At threshold exactly r+1 RC classes (no fixed points among them). DNA r=5 from free base proton deviations ±2,±10. First breakdown n=6: 6 classes, represented by placements of C among five A. At n=4 all 26 balanced classes pairwise equal; at n=6 232 pairwise equal +6=238. General pairwise equal count at n=2m is (binom(2m,m)^2+4^m)/2 by multinomial convolution and Burnside. At n=8 extra=224. Odd lengths cannot balance for odd r. No biological mechanism inferred. Control family deterministic, not random; no p-value, no independent evidence multiplication; RG-R0. Standard ingredients: Burnside orbit counting and integer linear equation; priority of application unverified.
Actual output (n, balanced, fixed, extra): (1,0,0,0),(2,4,4,0),(3,0,0,0),(4,26,16,0),(5,0,0,0),(6,238,64,6),(7,0,0,0),(8,2802,256,224). All seven threshold tests passed.
Reproduction Python:
```python
from itertools import product
for r in range(1,8):
 first=None
 for n in range(1,9):
  b=f=e=0
  for w in product(range(4),repeat=n):
   rc=tuple(x^1 for x in w[::-1])
   if w>rc: continue
   a,t,g,c=map(w.count,range(4))
   if a-t+r*(g-c)==0:
    b+=1; f+=w==rc; e+=(a!=t or g!=c)
  if e and first is None: first=n
  if r==5: print(n,b,f,e)
 assert first==r+1
```
