from itertools import product, combinations_with_replacement
from collections import Counter
from math import comb
B=list(product((0,1),repeat=4))
P=lambda u:116+12*(u[0]+u[2])+8*(u[1]+u[3])
gc=lambda u:int(u[0]==u[1])+int(u[2]==u[3])
def cat(u,v):
    return 'diagonal' if u==v else 'comparable' if all(x<=y for x,y in zip(u,v)) or all(x>=y for x,y in zip(u,v)) else 'incomparable'
counts=Counter((cat(u,v),P(u)==P(v),gc(u)+gc(v)) for u,v in combinations_with_replacement(B,2))
for c in ('diagonal','comparable','incomparable'):
    for b in (True,False):
        print(c,b,[counts[c,b,g] for g in range(5)],sum(counts[c,b,g] for g in range(5)))
for m in range(1,5):
    N=4**m
    words=list(product((0,1),repeat=2*m))
    hist=Counter(sum(12*u[i]+8*u[i+1] for i in range(0,2*m,2)) for u in words)
    balance=sum(v*(v+1)//2 for v in hist.values())
    odd=3**(2*m)
    total=N*(N+1)//2
    print(m,N,total,odd,total-odd,2*odd-total,balance)
def rc2(u):return tuple(1-x for x in u[2:]+u[:2])
def f(u,v): return tuple(sorted((min(u,rc2(u)),min(v,rc2(v)))))
d=Counter(f(u,v) for u,v in combinations_with_replacement(B,2) if cat(u,v)=='incomparable')
print(len(d),Counter(d.values()))
