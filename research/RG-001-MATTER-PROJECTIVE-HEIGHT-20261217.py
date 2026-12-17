from itertools import product
from math import gcd
import json
def shell(r):
 return {tuple(x//gcd(*v) for x in v) for v in product(range(-r,r+1),repeat=4) if max(map(abs,v))==r and next(x for x in v if x)!=0 and next(x for x in v if x)>0}
seen=set(); rows=[]
for r in range(1,9):
 s=shell(r); new=s-seen
 assert len(s)==32*r**3+8*r
 assert len(new)==len(s)-sum(rows[d-1]['new'] for d in range(1,r) if r%d==0)
 rows.append(dict(r=r,shell=len(s),new=len(new),repeated=len(s&seen),cumulative=len(seen|s)))
 seen|=s
print(json.dumps(rows,indent=2))
