# RG-MATTER-RC-DEGREE-SHARP-20261215
RG-001 | R0. Goal: close the previous lower bound for literal reverse-complement transversals, not operator equivalence. Criterion before enumeration: all diagonal pairs selected, exactly one per nonfixed swap orbit, algebraic degree max(2,m). For u,v in F2^m define d_i=u_i+v_i and q=sum_i u_i product_{j>i}(1+d_j)+sum_i u_i v_i over F2. Select q=0. On diagonal q=sum u_i+sum u_i=0. Under swap q(u,v)+q(v,u)=sum_i d_i product_{j>i}(1+d_j)=1+product_i(1+d_i), by telescoping. Thus exactly one zero per nonfixed orbit. Degree at most max(2,m); restriction of the swap difference to u=0 gives OR of m bits, degree m, hence lower bound m. For m=1 no affine selector: vanishing at (0,0),(1,1) forces equal linear coefficients and hence equal values on swapped points. Therefore minimum degree exactly max(2,m) for all m>=1. At m=4 there are 136 zeros and 120 ones. The choice of ordered coordinates is additional structure, not canonical. For m=5 there are 528 zeros, not 136; this does not derive the fifth DNA base or physical mechanism. Controls: exhaustive 8 sizes, 87380 ordered pairs, dependent exact checks, no statistical null or multiplicity-adjusted p-value; R0. Standard Boolean ANF and orbit counting (MacWilliams & Sloane, Theory of Error-Correcting Codes, 1977); specific construction priority not independently established. Python and JS computations agree.
Output columns m, states, zeros, degree:
1 4 3 2
2 16 10 2
3 64 36 3
4 256 136 4
5 1024 528 5
6 4096 2080 6
7 16384 8256 7
8 65536 32896 8
