from math import lcm
def order(a,p):
    k=1
    while pow(a,k,p)!=1:k+=1
    return k
def F(m):return (7*16**m-4**m)//2
p,q=37,73
a,b=order(4,p),order(4,q)
print("orders",a,b)
for p in (37,73):
    o=order(4,p)
    print(p,[m for m in range(o) if (7*pow(4,m,p)-1)%p==0])
print("joint period",lcm(a,b))
print("joint hits",[m for m in range(1,lcm(a,b)+1) if F(m)%2701==0])
print("37 hits",[m for m in range(1,101) if F(m)%37==0])
print("73 hits",[m for m in range(1,101) if F(m)%73==0])
