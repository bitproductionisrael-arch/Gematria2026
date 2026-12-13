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
