# RG-HUMAN-INTERFACE — MATTER
2026-12-02. Generic organism model; no personal data. Software is an analogy.
## Architecture
State x includes extracellular chemistry, temperature, energy stores, hormones, autonomic tone, neural activity, synaptic weights, musculoskeletal configuration and gene expression. Inputs include external sensory signals, internal receptors, nutrients and disturbances. Outputs include movement, secretion, heat and communication. Transition model dx/dt=F(x,u,d,theta); observations y=H(x)+noise; adaptive parameters theta evolve separately. No single central controller is assumed.
Sensing: receptor transduction and interoception; spinal/brainstem reflexes and autonomic loops; hypothalamic/endocrine regulation; distributed neural processing, attention and action selection; hippocampal and cortical memory and synaptic learning; motor commands with proprioceptive feedback; development and gene regulation alter the plant and controller. Approximate overlapping timescales: milliseconds for spikes, seconds for reflexes, minutes-hours for endocrine responses, days-years for development and learning. These are not fixed clock rates.
## Testable minimal model
Linearized homeostatic error e, actuator a: de/dt=-e-a+d; tau da/dt=k e-a. Characteristic polynomial tau*s²+(tau+1)*s+1+k. For positive tau,k stable; damping ratio (tau+1)/(2 sqrt(tau*(1+k))). A step disturbance d=1 has equilibrium e=1/(1+k), a=k/(1+k). Integral control could eliminate residual but saturation and delay can defeat this. Prediction: stronger proportional feedback reduces steady error yet can produce oscillatory transients. This is a model prediction, not measured human data.
## Reproducible numerical experiment
Euler dt=.001, T=40, tau=1, initial e=a=0, d=1. Code:
```js
for(const k of [0,1,4,9]){
 let e=0,a=0,peak=0;
 for(let i=0;i<40000;i++){let de=1-e-a,da=k*e-a;e+=.001*de;a+=.001*da;peak=Math.max(peak,e)}
 console.log(k,e,a,peak)
}
```
## Evidence and boundaries
Established frameworks: Hodgkin & Huxley 1952, DOI 10.1113/jphysiol.1952.sp004764 (membrane dynamics); Wolpert, Ghahramani & Jordan 1995, DOI 10.1126/science.7569931 (internal model for sensorimotor integration); Schultz, Dayan & Montague 1997, DOI 10.1126/science.275.5306.1593 (reward prediction error); Jacob & Monod 1961, DOI 10.1016/S0022-2836(61)80072-7 (gene regulation, bacterial model, not direct human evidence). Bibliographic references from established knowledge, not live-verified this cycle. Counterexamples to universal controller: local reflexes can operate without conscious attention; endocrine feedback can be pulsatile; gene regulation is context-dependent. No claim of literal software, universal algorithm, or subjective-experience explanation.

Actual executed output:
```json
[
  {
    "k": 0,
    "e": 0.9999999999999445,
    "a": 0,
    "peak": 0.9999999999999445
  },
  {
    "k": 1,
    "e": 0.4999999999999646,
    "a": 0.5000000000000077,
    "peak": 0.6041032574470386
  },
  {
    "k": 4,
    "e": 0.1999999999999943,
    "a": 0.7999999999999918,
    "peak": 0.3827339236883572
  },
  {
    "k": 9,
    "e": 0.10000000000000499,
    "a": 0.8999999999999895,
    "peak": 0.27818153972375864
  }
]
```
