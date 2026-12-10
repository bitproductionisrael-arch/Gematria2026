from itertools import product
def rot(x): a,b,c,d=x;return -b,a,-d,c
def canon(x):
 s=[]
 for _ in range(4):s.append(x);x=rot(x)
 return min(s)
S={canon(x) for x in product(range(-2,3),repeat=4) if max(map(abs,x))==2}
def rc(x):return tuple(3-a for a in x[::-1])
def dc(x):return min(x,rc(x))
D={dc(x) for x in product(range(4),repeat=4)}
def swap(x):return x[2:]+x[:2]
def conj(x):a,b,c,d=x;return a,-b,c,-d
def flip(x):a,b,c,d=x;return -a,-b,c,d
def rev(x):return x[::-1]
def blocks(Q,f,c):
 return sorted({tuple(sorted({x,c(f(x))})) for x in Q},key=lambda x:(len(x),x))
for name,f in [('swap',swap),('conj',conj),('flip',flip)]:
 B=blocks(S,f,canon);print(name,len(S),sum(len(x)==1 for x in B),sum(len(x)==2 for x in B))
B=blocks(D,rev,dc);A=blocks(S,swap,canon)
assert list(map(len,A))==list(map(len,B))
M={x:y for a,b in zip(A,B) for x,y in zip(a,b)}
assert len(M)==len(set(M.values()))==136
assert all(M[canon(swap(x))]==dc(rev(M[x])) for x in S)
print('DNA',len(D),sum(len(x)==1 for x in B),sum(len(x)==2 for x in B))
print('equivariance checks',len(M))
