# RG-MATTER-PROTON-RC-20261213
RG-001 / RG-R0. Test whether free-base proton balance selects all 136 reverse-complement classes. Criterion: every orbit has zero deviation from 272. A,T,G,C proton counts 70,66,78,58. Reverse complement maps Z to 544-Z; every orbit has mean 272, but only 26 orbits have both members at 272 (36 words, including 16 fixed). 110 fail. This is nuclear proton count, not net electric charge. Control: ordered positive integer offsets a,b in 1..67 around 68, 4489 deterministic assignments; 4378 have 36 neutral words, 44 have 44, 67 have 96. No statistical p-value; dependent counts, one descriptive test, no multiplicity inference. Standard complement arithmetic; specific application priority unverified. No empirical mechanism. Code and output:

```python
from itertools import product
from collections import Counter
z=dict(A=70,T=66,G=78,C=58)
c=dict(A='T',T='A',G='C',C='G')
rc=lambda w: ''.join(c[x] for x in w[::-1])
charge=lambda w:sum(z[x] for x in w)
W=[''.join(w) for w in product(z,repeat=4)]
O={min(w,rc(w)) for w in W}
assert len(O)==136
assert all(charge(w)+charge(rc(w))==544 for w in W)
h=Counter(abs(charge(w)-272) for w in O)
fixed=[w for w in W if w==rc(w)]
neutral=[w for w in W if charge(w)==272]
assert len(fixed)==16 and set(fixed)<=set(neutral)
print('orbit histogram',sorted(h.items()))
print('neutral words',len(neutral),'neutral orbits',h[0],'fixed',len(fixed))
print('nonneutral orbits',136-h[0])
control=Counter()
for a in range(1,68):
 for b in range(1,68):
  q=[a,-a,b,-b]
  control[sum(sum(t)==0 for t in product(q,repeat=4))]+=1
print('control',sorted(control.items()),'trials',sum(control.values()))
```

```
orbit histogram [(0, 26), (4, 20), (8, 25), (12, 24), (16, 10), (20, 16), (24, 6), (28, 4), (32, 4), (40, 1)]
neutral words 36 neutral orbits 26 fixed 16
nonneutral orbits 110
control [(36, 4378), (44, 44), (96, 67)] trials 4489
```
