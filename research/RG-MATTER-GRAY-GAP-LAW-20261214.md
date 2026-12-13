# RG-MATTER-GRAY-GAP-LAW-20261214
RG-001, R0. Criterion: generalize the binary/quaternary boundary gap for every prefix size, and test whether gap=2m singles out 136. Fix prefix S=[0,m) and all perfect matchings of 10 bit positions. For any XOR mask with highest bit h, complete blocks of length 2^(h+1) contribute zero crossing; in the partial block the mask bijects its halves. Thus cut=min(r,2^(h+1)-r), r=m mod 2^(h+1), independent of lower bits. These weights are nondecreasing in h (distance to nested multiples). In any matching the jth smallest maximum index is at least 2j-1 (j starts at 1); adjacent pairing attains all bounds. Hence the minimum extra cut is sum of c(m,h) for odd h. By the classical Lindsey edge-isoperimetric theorem for products of complete graphs, adjacent pairing also attains the quaternary minimum and the binary prefix attains the binary minimum. The gap law holds in every even binary dimension. Exact enumeration in JavaScript: 512 nontrivial sizes up to half, 945 matchings each; gap=2m at 64,128,132,136 only. Thus 136 is not uniquely selected by this condition. No independent statistical trials; structural 4/512, post hoc target, no p-value or multiplicity-adjusted claim. Python reproduction supplied but not separately run. External priority of specific formula not established; classical theorem known (Lindsey 1964). No physical mechanism inferred.

Output:
```json
{
  "sizes": 512,
  "pairings": 945,
  "tests": 483840,
  "hits": [
    64,
    128,
    132,
    136
  ],
  "weights136": [
    0,
    0,
    0,
    8,
    8,
    8,
    8,
    120,
    136,
    136
  ],
  "hist": {
    "272": 45,
    "280": 60,
    "288": 90,
    "296": 120,
    "400": 180,
    "408": 450
  }
}
```
