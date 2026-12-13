from itertools import permutations,product
from collections import Counter
P=list(permutations(range(4)))
W=list(product(range(4),repeat=4))
c=lambda x:x^1
rc=lambda w:tuple(c(x) for x in w[::-1])
gc=lambda w:sum(x>=2 for x in w)
bal=lambda w:sum((2,-2,10,-10)[x] for x in w)==0
hist=Counter()
for p in P:
 if tuple(p[i] for i in p)!=(3,2,1,0):continue
 for a in P:
  m={0:a}; i=0
  for _ in range(3):
   m[p[i]]=tuple(m[i].index(c(x)) for x in range(4))
   i=p[i]
  def f(w):return tuple(m[i][w[j]] for i,j in enumerate(p))
  assert all(f(f(w))==rc(w) for w in W)
  g=all(gc(w)==gc(f(w)) for w in W)
  d=sum(bal(w)!=bal(f(w)) for w in W)
  hist[g,d]+=1
print(hist)
assert sum(hist.values())==48
assert sum(n for (g,d),n in hist.items() if g)==8
assert sum(n for (g,d),n in hist.items() if d==0)==4
assert hist[True,0]==0
