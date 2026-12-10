# RG-MATTER-DNA-TRIANGULAR-CANONICAL-20261210
RG-001; RG-R0. Objective: replace numerical equality with a canonical bijection between reverse-complement classes and triangular multisets. Criterion before enumeration: map must be invariant and bijective for every half length; count check m=1..4.
Proof: write w=uv with equal halves, and map to ordered coordinates (u,RC(v)). This is invertible since RC²=id. RC(w)=RC(v)RC(u), so the coordinates swap. Thus the quotient is canonically the unordered multisets of two halfwords, with N diagonal and N(N−1)/2 off-diagonal classes. N=4^m. At m=2: 136=16+120; 1024−136=3×256+120=888. More strongly the symmetric and alternating tensor dimensions are 136 and 120; four copies of the tensor square split as 3 full copies plus the alternating part after removing one symmetric copy. This is an algebraic model, not a biological conservation law. Standard symmetric square and orbit-counting mathematics; exact application priority unverified. Four dependent deterministic checks, all pass; no probabilistic null or multiplicity claim, R0. No personal data.

Executed JS (text is the runtime output function):
```js
const A="ACGT", c={A:"T",T:"A",C:"G",G:"C"};
const words=n=>n===0?[""]:words(n-1).flatMap(w=>[...A].map(a=>w+a));
const rc=w=>[...w].reverse().map(a=>c[a]).join("");
for(let m=1;m<=4;m++){
 const W=words(m), N=W.length, pairs=new Set(), orbits=new Set();
 for(const u of W)for(const v of W){
 const w=u+v, k=[u,rc(v)].sort().join("|");
 pairs.add(k);orbits.add([w,rc(w)].sort()[0]);
 if(k!==[rc(v),u].sort().join("|"))throw Error("symmetry");
 }
 if(pairs.size!==N*(N+1)/2||orbits.size!==pairs.size)throw Error("count");
 const residual=4*N*N-pairs.size;
 if(residual!==3*N*N+N*(N-1)/2)throw Error("residual");
 text({m,N,orbits:pairs.size,residual,diagonal:N,offDiagonal:N*(N-1)/2});
}
```
Output:
```json
[
  {
    "m": 1,
    "N": 4,
    "orbits": 10,
    "residual": 54,
    "diagonal": 4,
    "offDiagonal": 6
  },
  {
    "m": 2,
    "N": 16,
    "orbits": 136,
    "residual": 888,
    "diagonal": 16,
    "offDiagonal": 120
  },
  {
    "m": 3,
    "N": 64,
    "orbits": 2080,
    "residual": 14304,
    "diagonal": 64,
    "offDiagonal": 2016
  },
  {
    "m": 4,
    "N": 256,
    "orbits": 32896,
    "residual": 229248,
    "diagonal": 256,
    "offDiagonal": 32640
  }
]
```
