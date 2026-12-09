# RG-MATTER-DNA-C4-ROOT-20261210
RG-001; RG-R0. Follow-up to RG-MATTER-SHELL-RC-STABILIZER-20261209. Goal: determine whether a natural order-four action on DNA itself can refine the RC quotient while retaining chemical invariants. Criterion before enumeration: square equals RC on all 256 words; then test GC and zero proton deviation preservation. Domain: all 24 coordinate permutations times 16 independent Watson-Crick complement masks (384 maps). Alphabet A,T,G,C encoded 0,1,2,3; complement XOR 1.

## Result
Exactly four roots: (p,m) = ((1,3,0,2),6), ((1,3,0,2),9), ((2,0,3,1),6), ((2,0,3,1),9). Each has four fixed words, preserves GC count, and fails to preserve proton balance. The square fixes 16 words, so cycle counts are 4 singles, 6 pairs, 60 quadruples. C4 quotient =70, RC quotient=136=2*70-4. This does not remove the geometric shell obstruction 132.

Proof: coordinate permutation must square to reversal (14)(23), so it is one of two 4-cycles. Complement bits must satisfy m_i XOR m_{p(i)}=1, hence exactly two alternating masks per cycle. Fixed words determined by one free base (four choices); square-fixed words determined by two. More generally the alternating mask flips exactly two signs, and a balanced word with A on both flipped positions and T on both unflipped positions maps to TTTT; hence balance fails for every root. For alphabet size q with fixed-point-free complement the same argument gives q fixed words and q² square-fixed words; C4 quotient=(q⁴+q²+2q)/4. Standard Burnside counting precedent: https://www.appliedcombinatorics.org/book/s_polya_burnside.html (cited by previous dossier; not independently retrieved this run). Specific application priority open.

Controls: 384 candidate maps, 4 exact roots, 4/4 GC-preserving, 0/4 balance-preserving. Deterministic dependent checks, no statistical p-value or multiple-test significance; R0. No physical or biological mechanism inferred. This is a DNA-side refinement only, not an equivariant shell bijection.

## Reproduction code (Python)
```python
from itertools import product, permutations
W=list(product(range(4),repeat=4))
rc=lambda w:tuple(x^1 for x in w[::-1])
bal=lambda w:sum((2,-2,10,-10)[x] for x in w)==0
gc=lambda w:sum(x>=2 for x in w)
roots=[]
for p in permutations(range(4)):
 for m in range(16):
  f=lambda w:tuple(w[j]^((m>>i)&1) for i,j in enumerate(p))
  if not all(f(f(w))==rc(w) for w in W):continue
  row=(p,m,sum(f(w)==w for w in W),sum(bal(w)!=bal(f(w)) for w in W),all(gc(w)==gc(f(w)) for w in W))
  roots.append(row)
  print(row)
assert len(roots)==4 and all(r[2]==4 and r[3]>0 and r[4] for r in roots)

```
## Observed JS enumeration output
4 roots with fixed counts 4 each; GC true and balance false for all. Python listing is an equivalent reproducibility script, not independently executed in this run.
