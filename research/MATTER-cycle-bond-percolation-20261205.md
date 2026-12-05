# MATTER-cycle-bond-percolation-20261205
Independent bond survival p on a cycle of n vertices. Connectivity iff zero or one bond fails: R=p^n+n*p^(n-1)*(1-p). Proof: deleting one edge leaves a spanning path; deleting two disconnects. Known precedent: https://www.mathstat.dal.ca/~dcox/danielle_cox_phd_thesis_2013.pdf example 1.4.2. Not a first discovery.
Exact exhaustive BFS verification, n=3..16, 131064 configurations, 14 coefficient tests, zero failures. At n=16,p=1/2: 17/65536=0.0002593994 (RG-R1 under uniform labeled edge masks; not a discovery p-value). Fourteen sizes inspected; Bonferroni bound for this selected example 14*17/65536=0.0036316, conditional on this family only; broader retrospective search unmeasured. No multiplication of dependent evidence. No laboratory evidence.
```python
from itertools import product
from fractions import Fraction
for n in range(3,17):
    counts=[0]*(n+1)
    for bits in product((0,1),repeat=n):
        seen={0}; stack=[0]
        while stack:
            i=stack.pop()
            for j,e in (((i+1)%n,i),((i-1)%n,(i-1)%n)):
                if bits[e] and j not in seen: seen.add(j);stack.append(j)
        if len(seen)==n: counts[sum(bits)]+=1
    assert counts==[0]*(n-1)+[n,1]
    print(n,2**n,sum(counts),Fraction(sum(counts),2**n))
```
Output (n, masks, connected, fraction):
```
3 8 4 1/2
4 16 5 5/16
5 32 6 3/16
6 64 7 7/64
7 128 8 1/16
8 256 9 9/256
9 512 10 5/256
10 1024 11 11/1024
11 2048 12 3/512
12 4096 13 13/4096
13 8192 14 7/4096
14 16384 15 15/16384
15 32768 16 1/2048
16 65536 17 17/65536
```
