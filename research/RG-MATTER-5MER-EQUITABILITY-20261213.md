# RG-MATTER-5MER-EQUITABILITY-20261213 — universal obstruction to equitable mutation closure
RG-001 / RG-R0. Goal: distinguish numerical selectors from an autonomous two-state mutation mechanism. Criterion before computation: a nontrivial equitable partition requires constant cross-degree on each side.
For any 136/888 partition of H(5,4), degree 15, let a,b be cross-degrees on the two sides. Double counting gives 136a=888b, hence 17a=111b. Connectedness forces positive a,b, so a>=111, impossible. This covers all binomial(1024,136) selectors, not just chemical selectors. Generalizes to any connected undirected graph of maximum degree <111 on these class sizes. For uniform single-base mutation the two-state projection cannot be strongly lumpable. Weak lumpability, nonuniform rates, and biological mechanisms are not ruled out. Standard equitable partition/detailed balance argument; external priority not established.
Actual JS exhaustive enumeration of prior chemical selector: 1024 vertices, 15360 directed neighbor checks. Selected cross-degree histogram {10:128,14:8}; complement {0:480,2:152,4:192,5:64}; cut 1392. Thus even selected vertices have different escape rates. One universal theorem and one dependent illustration; no sampling distribution, p-value, or multiple-test significance; R0. Python reproduction below (JS was executed, Python not separately run).
```python
from itertools import product
from collections import Counter
from math import gcd
W=list(product(range(4),repeat=5))
def pair(a,b): return (int(a in (1,2))+int(b in (1,2)),a+b==3)
def f(w):
 p=[pair(w[0],w[4]),pair(w[1],w[3])]
 return w[2] not in (1,2) and (all(n==0 and not m for n,m in p) or all(n==1 for n,m in p))
S={w for w in W if f(w)}
H=[Counter(),Counter()]
for w in W:
 d=sum((w in S)!= (w[:j]+(a,)+w[j+1:] in S) for j in range(5) for a in range(4) if a!=w[j])
 H[int(w in S)][d]+=1
assert len(S)==136 and gcd(136,888)==8
assert H[0]=={0:480,2:152,4:192,5:64}
assert H[1]=={10:128,14:8}
assert sum(k*v for k,v in H[0].items())==sum(k*v for k,v in H[1].items())==1392
print(len(S),H,1392)
```
