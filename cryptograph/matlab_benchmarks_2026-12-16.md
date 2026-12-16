# MATLAB experiments 003–005 — 2026-12-16

Provenance: user-pasted MATLAB R2026b Update 2 console output; not independently executed or verified in this environment.

- 003: 2048 pairs, 4096 hashes, 2 known vectors and 32 Java checks passed; mean final Hamming distance 127.90625, p=0.59588309; descriptive 49–51% diffusion from round 12. No security inference.
- 004: 20000 inputs, five trials, four Java calling methods, 20/20 equivalence checks. Median direct digest 109858.72 H/s versus reusable update/digest 63657.78 H/s.
- 005: 32768 fixed 32-byte inputs, seed 43, five timed trials, 42/42 benchmark equivalence checks including warmup. Median H/s by batch: 16=25492.41, 64=97719.25, 256=309777.93, 1024=692710.98, 4096=517220.70, 16384=663266.13. Java baseline 110003.66 H/s. Best batch 1024, reported 6.297163x; paired ratios 6.300778, 6.235935, 6.303726, 6.266561, 6.420989. Total reported hashes 1410025 including warmup and reference.

Next: replicate on fresh inputs with preselected batch size, compare against native bulk implementations and record hardware/runtime. MATLAB Mobile may execute remotely; do not infer handset throughput or energy efficiency. No proof-of-work, mining advantage, or independent generative AI integration established. Keep proof-of-work gate closed until all ten milestones verified.
