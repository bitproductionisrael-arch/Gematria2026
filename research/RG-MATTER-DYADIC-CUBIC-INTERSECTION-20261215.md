# RG-MATTER-DYADIC-CUBIC-INTERSECTION-20261215
RG-001; RG-R0. 2026-12-15.
Goal: test whether the existing cubic F(k)=4k³+4k and dyadic triangular subtraction D(n)=4^n-T(2^(n-1)) intersect uniquely for positive integers. Criterion: enumerate the finite remainder after proving a global bound.
Theorem: F(k)=D(n) iff (n,k)=(5,6).
Proof: put x=2^(n-1). D=x(7x-1)/2. For n>=6 its 2-adic valuation is n-2. Odd k gives valuation 3 for F, so k is even and v2(k)=n-4. Thus k>=2^(n-4). For n>=10, F(k)>=4*2^(3n-12)=2^(3n-10)>7*2^(2n-3)>D(n), since 2^(n-7)>7. For n=1..9 monotonicity of F allows exact enumeration; see output. Only n=5,k=6, giving 888. QED.
Controls: 9 finite cases, 1 hit; 91 redundant tail checks, all pass. Deterministic dependent checks, no statistical null or p-value; R0. Family chosen retrospectively, no physical prediction. Prior-art search on cubic/triangular Diophantine equations found general classical background but no verified exact precedent; priority unresolved. No claim of universal uniqueness outside these two families.
