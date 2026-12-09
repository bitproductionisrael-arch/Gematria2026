# RG-R rarity index v1.1 — 2026-12-01
Canonical bank: corpus-data.json (YHWH #2); atlas and council index consulted selectively. ROV888 v17 not located; full audit pending. Two anomalies audited; total corpus denominator unknown. RG-R.C = R0. RG-R.S-002 = R0 (no joint null). No cumulative probability.

R0 unmeasured; R1–R6 thresholds 1e-2,1e-4,1e-6,1e-8,1e-10,1e-12. Grade applies only to explicitly labeled metric. Exact finite frequencies are not p-values; deterministic uniqueness is not probability. Post-hoc selection, dependent identities and failed trials must be retained. Zero hits never imply zero population probability. Use joint null or justified multiplicity correction, not multiplication of dependent bounds.

## RG-R.A-002-SHARED-FACE-2V
Source: research/rovgrid-shared-face-double-volume-balance-2026-11-28.md. Formula and scope: S=54; equal Q; shared p; abs(V-V')=2p. Uniform unordered equal-Q pairs at S=54: 1/102 = 0.0098039215686, R1 descriptive exact count only. Conditional on shared face: 1/11, below R1 rarity threshold (not rare enough). Historical search retrospective, multiplicity unknown; inferential R0. Q=888 emerges but is not independent evidence. Wider scan 100/78427; shared-face denominator 100/3815. Geometry tags descriptive, original explicit tags not located. See [proof and executed code](MATTER-shared-face-rarity-20261201.md). JSON companion contains record.

## RG-R.A-YHWH-PI-CLOSURE
{"id":"RG-R.A-YHWH-PI-CLOSURE","version":1,"date":"2026-12-02","source":"research/MATTER-YHWH-PI-cycle1-20261202.md","formula":"sum(1/v)=2/3","geometry":["regular hexagon"],"null_model":"uniform ordered length-four strings over 22 standard Hebrew values","trials":234256,"matches":173,"grade":"R1","type":"exact finite descriptive frequency","selection":"retrospective","multiple_testing":"inferential R0","sensitivity":[{"condition":"also sum=26","matches":24,"trials":234256,"grade":"R1"},{"condition":"unordered closure multisets","matches":2,"trials":11}],"negative":"minimal length 2; joint length 4 has two multisets"}
Structural rarity is independent of retrospective discovery; search significance remains separately R0. No multiplication of dependent events.


## MATTER-YHWH-PI-cycle2-20261202
{"id":"RG-R.A-YHWH-PI-CLOSURE","version":2,"date":"2026-12-02","source":"research/MATTER-YHWH-PI-cycle2-20261202.md","formula":"sum reciprocal=2/3; sum=26; gcd=1","trials":234256,"matches":12,"grade":"R2","type":"exact finite descriptive frequency","selection":"retrospective","multiple_testing":"inferential R0","sensitivity":[{"trials":580,"matches":12,"condition":"sum=26"},{"trials":24,"matches":12,"condition":"sum=26 and closure"}],"negative":"12 orders; primitive condition not required for pi"}

## MATTER-YHWH-PI-cycle3-20261202
{"version":3,"date":"2026-12-02","source":"research/MATTER-YHWH-PI-cycle3-20261202.md","formula":"closure=2/3; sum=26; gcd=1","trials":245410,"matches":12,"grade":"R2","type":"exact finite descriptive frequency","null_model":"uniform over all ordered standard Hebrew strings lengths 1–4","selection":"retrospective","multiple_testing":"inferential R0","sensitivity":[{"condition":"sum=26","trials":612,"matches":12},{"condition":"sum=26 and closure","trials":24,"matches":12}],"negative":"no unique order; no physical necessity"}

## MATTER-YHWH-PI-cycle4-20261202
{"version":4,"date":"2026-12-02","source":"research/MATTER-YHWH-PI-cycle4-20261202.md","formula":"closure=2/3; sum=26; gcd=1; v2=v4; v1!=v3","trials":234256,"matches":2,"grade":"R2","type":"exact finite descriptive frequency","selection":"retrospective","multiple_testing":"inferential R0","sensitivity":[{"trials":12,"matches":2,"condition":"primitive joint closure"}],"negative":"two orders; extra condition not needed for pi"}


## RG-R.A-002-RESIDUE136
{"id":"RG-R.A-002-RESIDUE136","version":1,"date":"2026-12-02","source":"research/MATTER-DNA-quotient-information-20261202.md","family":"RG-R.S-002","geometry":["cuboid","face residues"],"formula":"sorted(ab mod 136,ac mod 136,bc mod 136)=(24,72,112)","null_model":"uniform sorted positive integer triples summing to 54","trials":243,"matches":1,"exact_fraction":"1/243","grade":"R1","type":"exact finite descriptive frequency","selection":"retrospective","multiple_testing":"unknown; inferential R0; dependent on cuboid family","sensitivity":[{"condition":"Q=888","trials":2,"matches":1}],"negative":"no global uniqueness or biological inference"}

## RG-R.A-002-RESIDUE136 v2 — ordered sensitivity
{"version":2,"date":"2026-12-02","source":"research/MATTER-DNA-uniform-sequence-entropy-20261202.md","condition":"ordered positive integer triples summing to 54","trials":1378,"matches":6,"exact_fraction":"6/1378","grade":"R1","type":"exact finite descriptive frequency","selection":"retrospective","multiple_testing":"inferential R0","sensitivity":[{"condition":"Q=888","trials":12,"matches":6}]}


## Moment dependency audit
{"id":"RG-R.A-002-MOMENT","version":1,"date":"2026-12-02","source":"research/MATTER-cuboid-moment-dependency-20261202.md","formula":"S=54; p2=1140 iff Q=888","trials":243,"matches":2,"grade":"R1","type":"exact finite descriptive frequency","selection":"retrospective","multiple_testing":"inferential R0","dependency":"same event as Q=888; not independent"}


## Shell overlap audit
{"id":"RG-R.A-TRIANGULAR-PYRAMIDAL","version":1,"date":"2026-12-02","source":"research/MATTER-shell-triangular-audit-20261202.md","formula":"8P_n+1 square; P_n=n(n+1)(2n+1)/6","trials":100000,"matches":4,"grade":"R2","type":"exact finite descriptive frequency","selection":"retrospective","multiple_testing":"inferential R0","sensitivity":[{"trials":7,"matches":3,"condition":"first seven shells","grade":"none"}]}


## RG-R.A-002-PROJECTION-VARIANCE
{"id":"RG-R.A-002-PROJECTION-VARIANCE","version":1,"date":"2026-12-03","source":"research/MATTER-isotropic-projection-variance-20261203.md","family":"RG-R.S-002","formula":"S=54,Q=888,D=(ab)^2+(ac)^2+(bc)^2=339264","null_model":"uniform sorted positive integer triples summing to 54","trials":243,"matches":1,"exact_fraction":"1/243","grade":"R1","type":"exact finite descriptive frequency","selection":"retrospective","multiple_testing":"inferential R0; D=Q²−2SV, equivalent to volume at fixed S,Q; do not multiply with moment or residue selectors","sensitivity":[{"condition":"Q=888","trials":2,"matches":1}],"original_tags_status":"not verified","negative":"not independent evidence; no laboratory validation"}


## RG-R.A-002-SCALE-MIN
{"id":"RG-R.A-002-SCALE-MIN","version":1,"date":"2026-12-03","source":"research/MATTER-cuboid-scale-minimality-20261203.md","family":"RG-R.S-002","formula":"min S at Q=222k² equals 27k","null_model":"uniform integer k=1..100","trials":100,"matches":2,"exact_fraction":"2/100","grade":"none (above R1)","type":"exact finite descriptive frequency","selection":"retrospective","multiple_testing":"inferential R0; dependent family","sensitivity":[{"trials":20,"matches":2}],"negative":"fails for k=3..100; no universal classification beyond range"}


## RG-R.A-002-DISTANCE4
{"id":"RG-R.A-002-DISTANCE4","version":1,"date":"2026-12-04","source":"research/MATTER-pair-distance-moments-20261204.md","family":"RG-R.S-002","formula":"S=54; Q=888; E[D^4]=60252.8","null_model":"uniform sorted positive integer triples summing to 54","trials":243,"matches":1,"exact_fraction":"1/243","grade":"R1","type":"exact finite descriptive frequency","selection":"retrospective","multiple_testing":"inferential R0; equivalent to volume at fixed S,Q","sensitivity":[{"condition":"Q=888","trials":2,"matches":1}],"negative":"not independent; ideal continuous uniform points, no experiment"}


## RG-R.A-SHELL-RC-STABILIZER
{"id":"RG-R.A-SHELL-RC-STABILIZER","version":1,"date":"2026-12-09","source":"research/RG-MATTER-SHELL-RC-STABILIZER-20261209.md","family":"RG-001","formula":"H(n)=2n(n²+1); axes=2n; free=2n³; independent-rotation quotient=n³/2","null_model":"all 128 signed coordinate symmetries normalizing independent plane quarter turns at n=8; 96 induce involutions including identity","trials":96,"matches":0,"grade":"R0","type":"exhaustive deterministic obstruction; no inferential probability","selection":"criterion fixed before enumeration; n=8 inherited from corpus","multiple_testing":"six n values ×128 candidate maps; no p-value, highly dependent maps; do not multiply evidence","negative":"geometry D4 has 132 classes, DNA D4 has 136; no involution with 16 fixed classes in scoped normalizer"}


## RG-R.A-DNA-PROTON-GC-26-37-73
{"id":"RG-R.A-DNA-PROTON-GC-26-37-73","version":1,"date":"2026-12-09","source":"research/RG-MATTER-DNA-PROTON-GC-26-37-73-20261209.md","family":"RG-001","formula":"136=26+(5+32)+(36+32+5); 37*73=2701","null_model":"exhaustive 256 4-mers, 136 RC classes; balance P=272; GC count 0..4","trials":136,"matches":26,"grade":"R0","type":"deterministic partition, no inferential probability","selection":"GC threshold examined after observing corpus target; two symmetric orientations, no independent evidence multiplication","multiple_testing":"post-hoc; no justified global correction or p-value","negative":"no physical mechanism or biological frequency inferred; free-base model only"}


## RG-R.A-PASCAL-DYADIC-SELECTOR
{"id":"RG-R.A-PASCAL-DYADIC-SELECTOR","version":1,"date":"2026-12-10","source":"research/RG-MATTER-PASCAL-DYADIC-SELECTOR-20261210.md","family":"RG-001","formula":"T_N−T_M=3^k; A/B=32/5; q=2^a,N=q^l=2^k","null_model":"all dyadic alphabets with fixed-point-free complement, block length l≥1; finite audit a,l=1..12","trials":144,"matches":2,"joint_matches":1,"grade":"R0","type":"deterministic infinite classification and finite verification","selection":"retrospective corpus selectors","multiple_testing":"no inferential p-value; correlated selectors, do not multiply","negative":"binary alphabet with length 4 also reproduces 136→55; no canonical Pascal-cell bijection or biological causality"}


## RG-R.A-PASCAL-BINARY-PROTON
{"id":"RG-R.A-PASCAL-BINARY-PROTON","version":1,"date":"2026-12-10","source":"research/RG-MATTER-PASCAL-BINARY-PROTON-20261210.md","family":"RG-001","formula":"136=16+65+10+45; 81=16+65;55=10+45;26=16+10;110=65+45","null_model":"all 136 unordered pairs of 4-bit blocks; block lengths m≥1 with fixed positive proton-weight encoding","trials":136,"matched_balance":26,"grade":"R0","type":"exact cross-classification and infinite length selector","selection":"retrospective corpus targets; binary labeling ordered by measured free-base proton counts","multiple_testing":"dependent counts and prior targets; no p-value","negative":"natural nested RC quotient restricted to even Pascal cells covers 29 of 55 images, not a bijection"}
