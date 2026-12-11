# RG-001 — RG-MATTER-PROTON-SELECT-20261211
Goal: test whether the existing free-base proton counts provide an independent reverse-complement invariant selector of 136 out of 1024 oriented 5-mers.
Predeclared criterion: any lower or upper cumulative threshold of absolute strand proton imbalance must select exactly 136.
A=70,T=66,G=78,C=58 (neutral free bases). Both complementary pairs sum to 136, so every five-pair duplex has 680 base protons, independent of sequence. This is not a whole-molecule proton count. Absolute imbalance is invariant under reverse complement. No threshold selects 136; nearest upper tail is 132 at >=52. No physical mechanism established.
Code:
```python
from itertools import product
from collections import Counter
p=dict(A=70,T=66,G=78,C=58); c=dict(A='T',T='A',G='C',C='G')
h=Counter()
for w in product(p,repeat=5):
 a=sum(p[x] for x in w); b=sum(p[c[x]] for x in w)
 assert a+b==680
 h[abs(a-b)]+=1
s=0; hits=[]
for k,v in sorted(h.items()):
 s+=v; print(k,s,1024-s+v)
 if s==136:hits.append(('lower',k))
 if 1024-s+v==136:hits.append(('upper',k))
assert not hits
```
Observed output (imbalance, lower, upper):
```
4 210 1024
12 360 814
20 562 664
28 682 462
36 792 342
44 892 232
52 932 132
60 982 92
68 1002 42
76 1012 22
84 1022 12
100 1024 2
```
RG-R0: 1024 words, 24 nested threshold tests, zero hits; no p-value, no multiplication of dependent evidence. Classical additive composition counting; specific priority not established. Scope excludes nonmonotone selectors and chemical energetics.
