from collections import Counter
def c(m,h):
    p=2**(h+1); r=m%p
    return min(r,p-r)
def match(xs):
    if not xs: yield []; return
    a,*rest=xs
    for b in rest:
        for t in match([x for x in rest if x!=b]):
            yield [(a,b)]+t
P=list(match(list(range(10))))
H=[tuple(max(a,b) for a,b in p) for p in P]
hits=[]
for m in range(1,513):
    w=[c(m,h) for h in range(10)]
    assert w==sorted(w)
    d=sum(w[1::2])
    assert min(sum(w[h] for h in hs) for hs in H)==d
    if d==2*m: hits.append(m)
print("sizes tested=512; pairings per size=945; hits=",hits)
m=136
print("weights=", [c(m,h) for h in range(10)])
print("gap histogram=", sorted(Counter(sum(c(m,h) for h in hs) for hs in H).items()))
assert hits==[64,128,132,136]
