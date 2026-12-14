from itertools import product
from collections import Counter
import numpy as np
W=list(product(range(4),repeat=4))
def rc(w): return tuple(3-x for x in w[::-1])
def key(w): return min(w,rc(w))
K=sorted(set(map(key,W))); ix={w:i for i,w in enumerate(K)}
Q=np.zeros((len(K),len(K)),dtype=int)
for w in K:
 for i in range(4):
  for a in range(4):
   if a!=w[i]:
    v=w[:i]+(a,)+w[i+1:]
    Q[ix[w],ix[key(v)]]+=1
assert len(K)==136 and np.all(Q.sum(axis=1)==12)
weights=np.array([1 if w==rc(w) else 2 for w in K])
assert np.array_equal(weights[:,None]*Q,(weights[:,None]*Q).T)
S=np.sqrt(weights[:,None]/weights[None,:])*Q
ev=np.linalg.eigvalsh(S)
assert np.max(abs(ev-np.rint(ev)))<1e-8
print(dict(sorted(Counter(np.rint(ev).astype(int)).items())))
print("fixed",sum(weights==1),"paired",sum(weights==2),"loops",np.trace(Q))
