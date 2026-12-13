# RG-MATTER-136-METRIC-20261213
RG-001 / RG-R0. Goal: test whether the triangular 136 bridge preserves mutation adjacency in a cyclic 16-pitch model. Criterion: H(2,4) has degree 6 and exactly two common neighbors for every distinct pair. Any undirected translation-invariant simple graph on Z16 of degree 6 must choose three of seven paired offsets (antipodal offset excluded by parity). Exhaustive enumeration of 35 candidates yields zero matches. DNA unordered pairs with repetition: distance histogram 16,48,72; cyclic pitch pairs: 16 at distances 0–7, 8 at distance 8. Both total 136, but no transposition-invariant adjacency realizes H(2,4). This does not exclude noncyclic musical models. Standard Hamming graphs and circulant graphs; priority of this application unverified. Deterministic exhaustive control, no p-value or independent evidence; no multiplicity inference. Code and output below.

```python
from itertools import product, combinations_with_replacement, combinations
from collections import Counter
X=list(product(range(4),repeat=2))
h=Counter(sum(a!=b for a,b in zip(x,y)) for x,y in combinations_with_replacement(X,2))
c=Counter(min((x-y)%16,(y-x)%16) for x,y in combinations_with_replacement(range(16),2))
assert h=={0:16,1:48,2:72}
assert c=={0:16,**{i:16 for i in range(1,8)},8:8}
matches=[]
for offsets in combinations(range(1,8),3):
 S=set(offsets)|{16-i for i in offsets}
 if all(len(S & {(x+d)%16 for x in S})==2 for d in range(1,16)): matches.append(offsets)
assert not matches
print(h,c,35,matches)
```
Output: DNA [(0,16),(1,48),(2,72)]; cyclic [(0,16),(1,16),(2,16),(3,16),(4,16),(5,16),(6,16),(7,16),(8,8)]; 35 candidates, 0 matches.
