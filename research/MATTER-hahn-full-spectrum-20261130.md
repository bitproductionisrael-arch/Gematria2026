# MATTER — Full weighted tetrahedral spectrum, 2026-11-30
Independent numerical closure of previous hypothesis, not a claim of worldwide novelty.
Vertices a in nonnegative Z^4 with sum N. Transfer i to j has weight a_i(a_j+1), symmetric under reversal. L is weighted graph Laplacian. Eigenvalues j(j+3), multiplicity binomial(j+2,2), j=0..N. Scalar oscillator model only; physical realization requires engineered couplings. For N=15, 816 modes, 136 at eigenvalue 270. New prediction: largest/smallest nonzero angular frequency ratio sqrt(270/4)=sqrt(67.5), independent of uniform stiffness/mass scale. Numerical evidence, not experimental evidence.
Background: multivariate Hahn polynomials, see Dunkl and Xu, Orthogonal Polynomials of Several Variables, 2nd ed., Cambridge 2014 (bibliographic pointer, not consulted this run).
Reproduction (Python/NumPy):
```python
import numpy as np
from itertools import product
from math import comb
for N in [1,2,3,5,10,15]:
 a=[(i,j,k,N-i-j-k) for i in range(N+1) for j in range(N-i+1) for k in range(N-i-j+1)]
 ix={v:i for i,v in enumerate(a)}; L=np.zeros((len(a),len(a)))
 for p,v in enumerate(a):
  for i,j in product(range(4),repeat=2):
   if i==j or not v[i]: continue
   b=list(v);b[i]-=1;b[j]+=1;w=v[i]*(v[j]+1)
   L[p,p]+=w;L[p,ix[tuple(b)]]-=w
 assert np.array_equal(L,L.T)
 e=np.linalg.eigvalsh(L); target=np.repeat([j*(j+3) for j in range(N+1)],[comb(j+2,2) for j in range(N+1)])
 err=max(abs(e-target));assert err<1e-8
 print(N,len(a),err,int(np.trace(L)),int(np.sum(L*L)))
```
Actual output (N, dimension, max error, trace, trace squared operator):
```
1 4 1.7763568394002505e-15 12 48
2 10 7.105427357601002e-15 72 648
3 20 1.7763568394002505e-14 252 3888
5 56 4.973799150320701e-14 1512 49248
10 286 4.263256414560601e-13 24024 2412696
15 816 2.3305801732931286e-12 139536 28465344
```
Repository search "Hahn weighted spectrum tetrahedral" returned no results; not exhaustive.