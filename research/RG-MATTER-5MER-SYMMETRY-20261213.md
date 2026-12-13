# RG-001 — five-mer symmetry obstruction
Goal: test whether the 136/888 split can be selected intrinsically from 1024 five-mers without fixing auxiliary bits. Criterion before enumeration: an invariant subset of size 136 must be a union of orbits under paired alphabet relabelings commuting with reverse complement, central commuting relabelings and exchange of the two outer pairs.
Complement is x XOR 1. For each outer pair (a,b), independent permutations p act as (p(a), C p C(b)). Thus b=C(a) is preserved; S4 acts transitively on matching pairs (4 choices) and nonmatching pairs (12 choices). Central commuting permutations act transitively on 4 letters. Exchanging outer pairs merges the two one-mismatch cases. Orbit sizes are 4*4*4=64, 2*4*12*4=384, 12*12*4=576. All invariant subset sizes are multiples of 64, so neither 136 nor 888 is possible. This is a subgroup of Hamming isometries commuting with reverse complement, not a claim about chemically admissible relabelings. The obstruction applies to this chosen symmetry requirement only; chemical symmetry breaking remains open.
Control: all 1024 words, 57 generators (including redundant identity actions), eight orbit unions, zero target matches. Deterministic dependent counts, RG-R0; no p-value or multiple-testing inference. Standard orbit-stabilizer/group-action mathematics; external priority of this application not established. No physical mechanism claimed.
Output:
```json
{
  "words": 1024,
  "generators": 57,
  "orbits": [
    64,
    384,
    576
  ],
  "sizes": [
    0,
    64,
    384,
    448,
    576,
    640,
    960,
    1024
  ],
  "matching": 0
}
```
Reproduce with companion JS (append console.log(output)).