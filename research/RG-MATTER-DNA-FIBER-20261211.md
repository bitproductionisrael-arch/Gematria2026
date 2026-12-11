# RG-001 / RG-MATTER-DNA-FIBER-20261211
Goal: test whether subtraction 1024−136 can be implemented by a reverse-complement-equivariant selection, rather than merely counting.
Let R be reverse complement, and delete the middle letter of a word of length 2n+1. Deletion commutes with R. Odd words have no fixed points. Each fixed even word has four extensions forming two orbits; each nonfixed even orbit has eight extensions forming four orbits. Thus at n=2 there are 16 fibers of size 2 and 120 of size 4, totaling 512 odd orbits over 136 even orbits.
No equivariant section on oriented words exists: a fixed even word would have to map to a fixed odd word, impossible. Even more generally no R-invariant subset of 136 odd words can contain exactly one representative per even orbit: within each fiber an invariant subset has even cardinality. A section on orbit spaces exists, with 2^16 * 4^120 = 2^256 choices; lifting it selects 272 oriented words, leaving 752, not 888. Selecting 136 oriented words requires breaking R symmetry.
Test fixed before enumeration: exact fiber histogram for n=1..4, zero exceptions. R0; four dependent checks of one theorem, no probability claim or multiple-testing inference. Classical orbit counting and equivariant-map fixed-point obstruction; specific priority not established. No physical mechanism claimed.
Reproducible Python:
```python
from itertools import product
from collections import Counter
C=dict(zip('ACGT','TGCA'))
def rc(w): return ''.join(C[x] for x in w[::-1])
def canon(w): return min(w,rc(w))
for n in range(1,5):
    base={canon(''.join(w)) for w in product(C,repeat=2*n)}
    odd={canon(''.join(w)) for w in product(C,repeat=2*n+1)}
    fibers=Counter(canon(w[:n]+w[n+1:]) for w in odd)
    assert set(fibers)==base
    assert Counter(fibers.values())=={2:4**n,4:(4**(2*n)-4**n)//2}
    print(n,len(base),len(odd),dict(sorted(Counter(fibers.values()).items())))
```
Observed output:
```
1 10 32 {2: 4, 4: 6}
2 136 512 {2: 16, 4: 120}
3 2080 8192 {2: 64, 4: 2016}
4 32896 131072 {2: 256, 4: 32640}
```
