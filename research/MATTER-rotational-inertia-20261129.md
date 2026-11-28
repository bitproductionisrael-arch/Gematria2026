# MATTER — rotational inertia fingerprint — 2026-11-29
Question: can equal-mass homogeneous twin cuboids be distinguished by rotational dynamics despite identical trace of inertia?
Standard rigid-body integral I_x=integral(y²+z²)dm=M(b²+c²)/12 for centered uniform box; integrate each coordinate over its symmetric interval. Define J=12I/M, principal values x=b²+c²,y=a²+c²,z=a²+b². Let s=a+b+c,q=ab+ac+bc,V=abc,T=s²-2q. Then sum J=2T; pair sum J=T²+q²-2sV; product J=T(q²-2sV)-V². Proof: set A=a²,B=b²,C=c²; J=T-A etc; AB+AC+BC=q²-2sV and ABC=V². Consequently at fixed s,q, volume can be reconstructed from pair sum J: V=(T²+q²-pair sum J)/(2s). For twins pair sum difference A minus B=2*54*320=34560. Equal mass is required for comparing unnormalized inertia; equal density gives unequal mass, so normalize. Under equal torque about longest axis, equal masses, angular acceleration B/A=(8²+20²)/(10²+16²)=116/89. No laboratory data. Standard mechanics, scoped application, not new fundamental law. Prior directional conductance and spectral gap reports inspected or known from context; repository search for moment of inertia, gyration tensor, rotational inertia returned no hits, not exhaustive.
Executed output: {"checks":81000,"fail":0,"rows":[{"a":8,"b":20,"c":26,"x":1076,"y":740,"z":464,"sum":2280,"pair":1638864,"product":369455360},{"a":10,"b":16,"c":28,"x":1040,"y":884,"z":356,"sum":2280,"pair":1604304,"product":327292160}]}
Reproduction JS:
```js
let checks=0,fail=0;for(let a=1;a<=30;a++)for(let b=1;b<=30;b++)for(let c=1;c<=30;c++){let s=a+b+c,q=a*b+a*c+b*c,v=a*b*c,A=a*a,B=b*b,C=c*c,t=A+B+C;let x=B+C,y=A+C,z=A+B;for(let ok of [x+y+z===2*t,x*y+x*z+y*z===t*t+q*q-2*s*v,x*y*z===t*(q*q-2*s*v)-v*v]){checks++;if(!ok)fail++;}}
console.log({checks,fail});
```
