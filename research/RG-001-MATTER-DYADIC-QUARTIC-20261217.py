import json
rows=[]
for a in range(1,5):
 for m in range(1,5):
  if a*m>4: continue
  q=2**a; n=q**m; L=q*n*n-n*(n+1)//2
  k=1
  while 4*k*(k*k+1)<L: k+=1
  rows.append(dict(a=a,m=m,n=n,L=L,k=k,match=4*k*(k*k+1)==L))
assert [(r['a'],r['m'],r['k']) for r in rows if r['match']]==[(2,2,6)]
print(json.dumps(rows,indent=2))
