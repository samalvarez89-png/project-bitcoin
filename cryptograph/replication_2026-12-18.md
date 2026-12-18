# Local replication — 2026-12-18

Read engine.py blob 32260d2c1270ad88b298d64d2d4dade585071a49 and solver.py blob b22ef763f4c328bcd18267ea92f26eed4b7193b9. Reproduced their core loops locally, not the repository CLI. Before write: 14 ahead, 8 behind main; no merge.

4096 pairs per seed, Python random.Random, 32 random bytes per pair, one uniformly chosen input bit flipped, hashlib SHA-256. Output XOR popcount mean and standardized mean (SE=0.125), maximum absolute standardized output-bit count (SE=32):

| Seed | Mean | z | Max bit z |
|---|---:|---:|---:|
|20261218|127.942626953125|-0.458984375|2.8125|
|20261219|127.873291015625|-1.013671875|3.375|

No bit exceeds engine's conservative threshold sqrt(2 ln(512/0.05)). Exploratory, not proof of independence or advantage.

SymPy satisfiable(Xor(And(a,b),c), all_models=True) matched exhaustive enumeration of eight inputs exactly: (a,b,c) = (0,0,1), (1,0,1), (0,1,1), (1,1,0). Assertion passed. Educational circuit only.

Runtime probes: ollama, llama-cli, llama-server absent; transformers and llama_cpp modules absent; sympy present. No independent generative AI integration verified. Full milestone gate remains closed; no proof-of-work search or paid resources used. NIST reference: https://csrc.nist.gov/projects/cryptographic-algorithm-validation-program/secure-hashing (informal testing is not certification).
