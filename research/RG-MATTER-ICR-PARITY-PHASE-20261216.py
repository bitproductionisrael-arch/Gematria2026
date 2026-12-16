from itertools import product, permutations
from collections import Counter
from math import comb
import json
S=[x for x in product(range(-3,4),repeat=4) if max(map(abs,x))==3 and x>tuple(-a for a in x)]
weights=Counter(sum(a%2 for a in x) for x in S)
assert len(S)==888 and 0 not in weights
hist=Counter(); matches=[]; count=0
for p in permutations(range(4)):
 for s in product([-1,1],repeat=4):
  if any(p[p[i]]!=i or s[i]*s[p[i]]!=1 for i in range(4)):continue
  count+=1; c=[0]*5
  for x in S:
   y=tuple(s[i]*x[p[i]] for i in range(4)); w=sum(a%2 for a in x)
   if y==x:c[w]+=1
   elif y==tuple(-a for a in x):c[w]-=1
  for bits in product([0,1],repeat=5):
   trace=sum(a*(-1)**b for a,b in zip(c,bits))
   anf=[sum(comb(j,i)*bits[i] for i in range(j+1))%2 for j in range(5)]
   degree=max((j for j,v in enumerate(anf) if v),default=0)
   if trace==-72:
    hist[degree]+=1;matches.append((p,s,bits,c,degree))
assert count==76 and hist=={3:24,4:24}
assert len({(p,s,b[1:]) for p,s,b,c,d in matches})==24
p=(1,0,2,3)
idx={x:i for i,x in enumerate(S)}
a=[]
for x in S:
 y=tuple(-x[p[i]] for i in range(4)); z=max(y,tuple(-v for v in y)); sign=(1 if y==z else -1)*(-1 if sum(v%2 for v in x)==1 else 1)
 a.append((idx[z],sign))
assert all(a[j][0]==i and a[j][1]*sgn==1 for i,(j,sgn) in enumerate(a))
fixed=Counter(sgn for i,(j,sgn) in enumerate(a) if i==j)
cycles=(888-sum(fixed.values()))//2
assert fixed=={1:19,-1:91} and cycles==389
words=list(product(range(4),repeat=4)); rc=lambda w:tuple(3-a for a in w[::-1]); f=sum(rc(w)==w for w in words)
assert f==16
out=dict(shell_directions=len(S),weight_counts=dict(sorted(weights.items())),signed_involutions=count,phase_tables=32,trials=count*32,matches=len(matches),distinct_parameter_pairs_on_shell=24,matches_by_degree=dict(sorted(hist.items())),canonical_fixed=dict(fixed),canonical_two_cycles=cycles,positive=cycles+fixed[1],negative=cycles+fixed[-1],trace=fixed[1]-fixed[-1],dna_rc_fixed=f,dna_residual_trace=4*f-(256+f)//2,rarity='RG-R0')
assert out['trace']==out['dna_residual_trace']==-72
print(json.dumps(out,indent=2,sort_keys=True))
