from itertools import product
from collections import Counter
g=Counter()
for w in product(range(4),repeat=5):
 c=tuple(w.count(i) for i in range(4))
 g[min(c,(c[1],c[0],c[3],c[2]))]+=1
dp=[0]*1025
dp[0]=1
for n in g.values():
 for j in range(1024,n-1,-1): dp[j]+=dp[j-n]
assert sum(g.values())==1024 and len(g)==28
assert dp[136]==dp[888]==0
print(sorted(Counter(g.values()).items()),dp[136],dp[888])
