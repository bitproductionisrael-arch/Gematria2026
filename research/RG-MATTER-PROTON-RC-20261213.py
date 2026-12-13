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
