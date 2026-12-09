# RG-MATTER-RC-SPECTRUM-20261209
RG-001; RG-R0. Goal: distinguish a genuine structural bridge from a cardinality coincidence by predicting the mutation spectrum of the 136 reverse-complement classes. Criterion before computation: exact quotient traces for powers 0 through 5 must equal symmetric-square prediction.
Split a four-letter word into halves u,v; map to (u,RC(v)). Reverse complement becomes swap. Single substitutions act as the Cartesian sum of two Hamming H(2,4) adjacency operators. Each has eigenvalues 6,2,-2 with multiplicities 1,6,9 (Cartesian sum of two K4 adjacency matrices). Restriction to symmetric tensors yields eigenvalues 12,8,4,0,-4 with multiplicities 1,6,30,54,45. Thus 136 is not merely a count: it is an invariant subspace for the uniform substitution operator. For four independent channels the full dimension is 1024; selecting one symmetric channel leaves 888 dimensions, but channel selection is extra and not biologically canonical.
Exact JS enumeration: 256 words, 136 classes, 3072 directed substitutions before quotient; quotient traces k=0..5: 136, 0, 1728, 3840, 64512, 430080. All six checks pass. These checks are dependent; no p-value or multiplicity correction applicable, R0. Standard Hamming graph spectrum and symmetric tensor algebra are known; priority of this specific application not established. No biological rate inference; unequal rates may break the symmetry. 
## Reproduction (Python)
```python
from itertools import product
import numpy as np
W=list(product(range(4),repeat=4))
def rc(w): return tuple(3-x for x in w[::-1])
O=sorted({min(w,rc(w)) for w in W})
ix={w:i for i,w in enumerate(O)}
Q=np.zeros((len(O),len(O)),dtype=int)
for w in O:
 for j in range(4):
  for a in range(4):
   if a!=w[j]:
    v=w[:j]+(a,)+w[j+1:]
    Q[ix[w],ix[min(v,rc(v))]]+=1
assert np.all(Q.sum(axis=1)==12)
e=np.linalg.eigvals(Q)
assert max(abs(e.imag))<1e-7
from collections import Counter
c=Counter(np.rint(e.real).astype(int))
assert max(abs(e.real-np.rint(e.real)))<1e-7
assert c=={12:1,8:6,4:30,0:54,-4:45}
print(len(O),sorted(c.items()),sum(Q.diagonal()))
```
