# RG-MATTER-C4-FULL-CHEMISTRY-20261213
RG-001 / RG-R0. Extends RG-MATTER-DNA-C4-ROOT-20261210 beyond complement masks to the full Hamming isometry group. Goal: decide whether a natural C4 refinement of 136 RC classes can preserve both GC count and proton balance. Criterion: exact square RC, then both invariants on every word.

Executed JS equivalent: 48 roots; 8 GC preserving; 4 proton-balance preserving; 0 jointly preserving. Balance mismatch histogram: 0:4, 32:16, 40:28. Python reproduction listing not executed in this run.

Proof of completeness: every Hamming isometry is a coordinate permutation with independent alphabet permutations (standard Hamming graph automorphism theorem). The coordinate permutation must square to reversal, hence one of two 4-cycles. Writing local maps m_i, the equation is m_i composed with m_{p(i)} = c (Watson-Crick complement). Thus m_{p(i)} = inverse(m_i) composed with c. One arbitrary alphabet permutation determines all four maps; four iterations return the initial map since c²=identity. Exactly 2*24=48 roots out of 24*(24^4)=7,962,624 isometries. Exhaustive check on 256 words per root gives the counts above. No joint chemical symmetry exists in this domain. This strengthens the previous 384-map negative result without changing the shell obstruction.

Controls: 48 exact candidates, 256 words each, two dependent invariant tests; no stochastic sampling or p-value; no multiplicity-adjusted significance claimed, R0. Chemical balance means free-base nuclear proton count equals 272, not net charge. No biological mechanism claimed. Standard group theorem and Burnside precedent; specific application priority not externally verified.

Code: RG-MATTER-C4-FULL-CHEMISTRY-20261213.py; output: RG-MATTER-C4-FULL-CHEMISTRY-20261213.txt.
