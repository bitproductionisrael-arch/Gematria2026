# RG-MATTER-RC-LIFT-20261212
RG-001 / RG-R0. Criterion: can a reverse-complement invariant subset of five-mers cover every outer four-mer reverse-complement class with 136 states?
Delete central base; this map commutes with reverse complementation. The 136 outer classes consist of 16 singleton and 120 doubleton orbits. Their five-mer fibers have sizes 4 and 8 respectively. Reverse complementation on odd-length words is fixed-point-free because the central base has no self-complement. Thus each nonempty invariant fiber intersection has even size at least 2. Every invariant cover has size at least 272, attained by selecting one RC pair per fiber. All even sizes 272 through 1024 are attainable. Exactly 2^16*4^120 minimal covers; zero 136-state invariant covers. Without invariance there are 4^16*8^120 transversals.
This is an elementary orbit-counting consequence (Burnside/group actions, not a claim of new general mathematics); external priority not checked. One structural test, no empirical null or p-value; dependent counts are not independent evidence. Biological causation unestablished.
Reproducible Python:
```python
from itertools import product
from collections import Counter
def rc(w): return tuple(x^1 for x in w[::-1])
f={}
for w in product(range(4),repeat=5):
    o=w[:2]+w[3:]
    f.setdefault(min(o,rc(o)),set()).add(w)
assert len(f)==136
assert Counter(map(len,f.values()))=={4:16,8:120}
assert all(rc(w)!=w and rc(w) in s for s in f.values() for w in s)
sizes={0}
for s in f.values():
    sizes={a+b for a in sizes for b in range(2,len(s)+1,2)}
assert sizes==set(range(272,1025,2))
print(len(f),min(sizes),max(sizes),136 in sizes)
```
Output: 136 272 1024 False (equivalent local exhaustive enumeration and counting DP verified).
