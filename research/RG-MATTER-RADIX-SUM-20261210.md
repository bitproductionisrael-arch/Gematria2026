# RG-MATTER-RADIX-SUM-20261210 — RG-004 / RG-001
Question: does the fixed radix triple 10,16,20 reconstruct the 888 anchor uniquely, and is that uniqueness discriminating?
Criterion before enumeration: digits 0–9 only; read each radix string as decimal; exhaust x=0..888 (sum >= x). Exact target 888.
Result: 889 trials, 123 admissible, one hit (520,208,160). Among targets 0..888, 63 attained, all 63 unique. Thus uniqueness is generic, not special evidence.
Proof: for fixed radix b>=10, decimal reading of admissible digit strings is strictly increasing with x: numerical ordering in either base is lexicographic after zero padding. Sum therefore strictly increases. No target can have two preimages. This is an elementary positional notation property; specific corpus application priority not established. 1024-136=888 supplies target, not independent evidence. No physical mechanism. RG-R0; one selected target, 889 candidate trials, dependent comparisons, no inferential p-value or multiplicity claim.
Reproduction (Python):
```python
from collections import Counter
def enc(x,b):
    ds=[]
    while x:
        x,r=divmod(x,b); ds.append(r)
    if any(d>9 for d in ds): return None
    return sum(d*10**i for i,d in enumerate(ds))
rows=[]
for x in range(889):
    a,b=enc(x,16),enc(x,20)
    if a is not None and b is not None: rows.append((x,a,b,x+a+b))
hits=[r for r in rows if r[-1]==888]
c=Counter(r[-1] for r in rows if r[-1]<=888)
assert hits==[(520,208,160,888)]
print(len(rows),hits,len(c),sum(v==1 for v in c.values()),max(c.values()))
```
Actual local output: 123 admissible; [(520,208,160,888)]; 63 attained targets; 63 unique; max multiplicity 1.
