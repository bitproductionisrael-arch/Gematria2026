from collections import Counter, defaultdict, deque
from math import comb

def mesh(n):
    a = [(((0,0),(2**n,0),(0,2**n)),0)]
    def mid(p,q):
        return tuple((x+y)//2 for x,y in zip(p,q))
    for _ in range(n):
        b = []
        for (A,B,C),k in a:
            d,e,f = mid(A,B),mid(B,C),mid(C,A)
            b.extend([((A,d,f),k),((d,B,e),k),((f,e,C),k),((d,e,f),k+1)])
        a = b
    return a

def formula_E(n,k):
    return 3*sum(2**(n-1-j)*comb(j,k)*3**(j-k) for j in range(k,n))

Vprev,Eprev=Counter(),Counter()
for n in range(1,9):
    a=mesh(n); ed={}; adj=[[] for _ in a]; E=Counter()
    P=Counter(k for _,k in a)
    vs=defaultdict(list)
    for i,(t,k) in enumerate(a):
        for v in t: vs[v].append(k)
        for p,q in zip(t,t[1:]+t[:1]):
            e=tuple(sorted((p,q)))
            if e in ed:
                j=ed.pop(e); l=a[j][1]
                assert abs(k-l)==1
                E[min(k,l)]+=1
                adj[i].append(j); adj[j].append(i)
            else: ed[e]=i
    assert all(P[k]==comb(n,k)*3**(n-k) for k in range(n+1))
    assert all(E[k]==formula_E(n,k) for k in range(n))
    V=Counter()
    for vals in vs.values():
        k=min(vals)
        if len(vals)==6:
            assert sorted(vals)==[k,k,k+1,k+1,k+1,k+2]; V[k]+=1
        elif len(vals)==3: assert sorted(vals)==[0,0,1]
        else: assert vals==[0]
    assert V==Vprev+Eprev
    Vprev,Eprev=V,E
    q=deque(i for i,(_,k) in enumerate(a) if k==0)
    dist={i:0 for i in q}
    while q:
        i=q.popleft()
        for j in adj[i]:
            if j not in dist: dist[j]=dist[i]+1; q.append(j)
    bad=sum(dist[i]!=k for i,(_,k) in enumerate(a))
    if n==4: assert bad==19
    print(n,len(a),sum(E.values()),[E[k] for k in range(n)],dict(sorted(V.items())),bad)
n=20
print('prediction',4**n,3*(4**n-2**n)//2,(2**n-1)*(2**n-2)//2,formula_E(n,5),sum(formula_E(j,5) for j in range(n)))
