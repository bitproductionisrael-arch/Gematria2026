# RG-001: triangular dyadic gap selector
def gap(k):
    m=(2**k)*(2**k+1)//2
    d=2*k+2
    return sum(min(m%(2**(h+1)),(-m)%(2**(h+1))) for h in range(1,d,2))
for k in range(1,65):
    m=2**(2*k-1)+2**(k-1)
    g=gap(k)
    assert g==2*m+(k//2-2)*2**(k-1)
    if g==2*m: print(k,2**(2*k+2),m,2**(2*k+2)-m,g)
