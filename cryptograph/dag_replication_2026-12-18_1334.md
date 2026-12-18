# DAG and avalanche replication — 2026-12-18

Read engine blob 32260d2c1270ad88b298d64d2d4dade585071a49 and solver blob b22ef763f4c328bcd18267ea92f26eed4b7193b9. Reconstructed their relevant loops locally (not full CLI). Before write: 16 ahead, 8 behind main; no merge.

Python graphlib.TopologicalSorter on engine's coarse single-block graph: 70 nodes, 133 edges; all edges ordered correctly, all nodes present, DAG assertion PASS. Not a bit-level dependency proof.

SymPy satisfiable(Xor(And(a,b),c),all_models=True) matched exhaustive eight-input-assignment enumeration: four satisfying assignments, PASS.

Fresh avalanche runs: random.Random(seed), 4096 pairs each, 32 bytes generated with getrandbits(8), uniformly chosen input bit flipped, hashlib SHA-256, XOR popcount. Seed 2026121813 mean 127.817138671875, max absolute output-bit z 3.28125; seed 2026121814 mean 128.06982421875, max absolute output-bit z 2.96875. Neither exceeds engine screening threshold sqrt(2 ln(512/0.05)). Exploratory only.

Runtime probes: ollama, llama-cli, llama-server absent; transformers and llama_cpp absent. No genuine multi-AI integration verified. Ten-milestone gate remains closed; no proof-of-work work or paid resources. NIST reference https://csrc.nist.gov/projects/cryptographic-algorithm-validation-program/secure-hashing (informal testing is not certification).
