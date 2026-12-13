# RG-001 — Binary/quaternary boundary compatibility (2026-12-14)
Criterion before enumeration: determine whether a single 136-element subset attains the binary and quaternary lexicographic edge-isoperimetric minima simultaneously. Fix S={0,...,135} in F2^10. All 945 perfect matchings of ten bit positions define five quaternary coordinates. Each H(5,4) edge is either a single bit flip or a paired bit flip.
Results: binary cut 424; adjacent pairing quaternary cut 696; paired-flip cut 272. Histogram (cut,count): (696,45),(704,60),(712,90),(720,120),(824,180),(832,450). Total 945. Thus simultaneous minima exist, but only 45/945 pairings for this fixed S. Classical edge-isoperimetric theorem for products of complete graphs (Lindsey, 1964) gives lexicographic optimality; external priority of this specific enumeration not checked. R0: deterministic dependent controls, no physical or statistical inference; 45/945 is a structural fraction, not a p-value. Choice of S and coordinate matching family is model-specific. No reverse-complement constraint imposed.
```python
from collections import Counter
S=set(range(136))
def cut(masks): return sum((x^m) not in S for x in S for m in masks)
B=[1<<i for i in range(10)]
def matchings(xs):
 if not xs: yield []; return
 a,*rest=xs
 for b in rest:
  for tail in matchings([c for c in rest if c!=b]): yield [(a,b)]+tail
D=[3<<(2*i) for i in range(5)]
hist=Counter(cut(B+[(1<<a)|(1<<b) for a,b in p]) for p in matchings(list(range(10))))
print(cut(B),cut(B+D),cut(D),sorted(hist.items()))
assert cut(B+D)==696 and sum(hist.values())==945
```
Actual Python output: 424 696 272; [(696,45),(704,60),(712,90),(720,120),(824,180),(832,450)].
