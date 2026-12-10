# RG-001 / RG-003 — A2 shell orbit audit
Criterion before enumeration: test whether independent hexagonal rotations and exchange give 37 orbits of size 24 on norm 73. Rejected.
Q(a,b)=a²+ab+b². Rotation (-b,a+b) has order 6 and acts freely on nonzero vectors. Independent rotations and exchange have order 72. For odd total norm the component norms differ, so exchange cannot stabilize a pair. Both nonzero: orbit size 72; one zero: orbit size 12.
Output (norm, vectors, orbit-size histogram):
37 456 {12:2,72:6}
73 888 {12:2,72:12}
137 1656 {72:23}
271 3264 {12:2,72:45}
Thus 888=2×12+12×72, not 37 natural orbits of 24 under this group. This does not exclude other actions. R0; four selected controls, dependent theorem, no p-value. Classical orbit-stabilizer theorem; application priority not independently searched.
Reproduction Python:
```python
from collections import Counter
from itertools import product
def norm(v):
 a,b=v; return a*a+a*b+b*b
def orbit(v):
 out=[]
 for _ in range(6):
  out.append(v); a,b=v; v=(-b,a+b)
 return out
def key(x,y): return tuple(sorted((min(orbit(x)),min(orbit(y)))))
for n in (37,73,137,271):
 B=int((4*n/3)**.5)+1
 buckets={}
 for v in product(range(-B,B+1),repeat=2):
  q=norm(v)
  if q<=n: buckets.setdefault(q,[]).append(v)
 counts=Counter(key(x,y) for q,vs in buckets.items() for x in vs for y in buckets.get(n-q,[]))
 hist=Counter(counts.values())
 print(n,sum(counts.values()),dict(sorted(hist.items())))
 assert set(hist)<= {12,72}
 if n==73: assert hist=={12:2,72:12}
```
