from itertools import product
from collections import Counter
P=dict(A=70,T=66,G=78,C=58)
C=dict(A='T',T='A',G='C',C='G')
def rc(w): return ''.join(C[x] for x in w[::-1])
W=[''.join(w) for w in product(P,repeat=4)]
Q={min(w,rc(w)) for w in W}
a=Counter();b=Counter()
for w in Q:
    g=sum(x in 'GC' for x in w)
    (a if sum(P[x] for x in w)==272 else b)[g]+=1
print('balanced', [a[g] for g in range(5)])
print('unbalanced', [b[g] for g in range(5)])
assert len(Q)==136 and sum(a.values())==26 and sum(b.values())==110
assert [b[g] for g in range(5)]==[5,32,36,32,5]
assert sum(b[g] for g in (0,1))==37
assert sum(b[g] for g in (2,3,4))==73
