# MATTER-buffered-RC-cutoff-20261205
Independent numerical replication, not a new physical law. For n identical isolated unity-gain RC stages, normalized power is (1+x²)^(-n), x=f/fc. Setting power=1/2 gives x=sqrt(2^(1/n)-1). At x=1 power=2^(-n). Assumes ideal buffering, not directly connected passive stages. Prior art: https://faculty-web.msoe.edu/johnsontimoj/ELE4142/files4142/rc_passive_filters.pdf page 4; https://www.jensign.com/cascadedfilters/index.html (2013).
Python executed:
```python
import math
err=0
for n in range(1,65):
    lo,hi=0.,1.1
    for _ in range(80):
        x=(lo+hi)/2
        if n*math.log1p(x*x)>math.log(2): hi=x
        else: lo=x
    exact=math.sqrt(math.expm1(math.log(2)/n))
    err=max(err,abs((lo+hi)/2-exact))
print(err)
```
Actual output: 64 checks, maximum absolute error 1.1102230246251565e-16. n=2: .6435942529055826; n=8: .3008450309798346; n=16: .21041336085765522; n=64: .10435174196773363.
RG-R v1.1: R0; 64 deterministic checks, all match within 1e-15; no random control population, no p-value or multiplicity claim. Checks share the same transfer function and are not independent evidence. No laboratory data. Corpus-wide novelty not established.
