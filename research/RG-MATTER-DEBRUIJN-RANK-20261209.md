# RG-MATTER-DEBRUIJN-RANK-20261209
Goal: distinguish a genuine linear constraint interpretation of 888 from a mere subtraction in RG-001.
Construct the undirected multigraph on reverse-complement classes of length n words, retaining every length n+1 word as a separate edge between its prefix and suffix classes. Criterion: connected and nonbipartite implies unsigned incidence rank V over R. A loop column is 2e_v. Connectivity follows from the ordinary de Bruijn graph by quotient; constant words give loops. Left kernel satisfies x_a+x_b=0, hence vanishes by propagation from a loop. Thus nullity = 4^(n+1) - (4^n+4^(n/2))/2 for even n. At n=4 this is 888. Ordinary oriented incidence instead gives 889; identifying reverse-complement edges gives ordinary cycle rank 377. No physical mechanism claimed. Signed perturbations, not nonnegative concentrations. Standard incidence rank theorem; priority of this application not established.
Control: three even lengths, one target selected retrospectively, two alternative conventions, dependent deterministic tests, no p-value, RG-R0.
Reproduction (Python):
```python
from itertools import product
for n in (2,4,6):
    def rc(s): return tuple(3-x for x in s[::-1])
    def c(s): return min(s,rc(s))
    V={c(s) for s in product(range(4),repeat=n)}
    E=list(product(range(4),repeat=n+1))
    A={v:set() for v in V}; loops=0
    for e in E:
        a,b=c(e[:-1]),c(e[1:]); A[a].add(b); A[b].add(a); loops+=a==b
    seen=set(); stack=[next(iter(V))]
    while stack:
        a=stack.pop()
        if a in seen: continue
        seen.add(a); stack.extend(A[a]-seen)
    assert seen==V and loops>0
    assert len(V)==(4**n+4**(n//2))//2
    assert len({c(e) for e in E})==len(E)//2
    print(n,len(V),len(E),loops,len(E)-len(V),len(E)-len(V)+1,len(E)//2-len(V)+1)
```
Local execution output:
```
2 10 64 4 54 55 23
4 136 1024 4 888 889 377
6 2080 16384 4 14304 14305 6113
```
