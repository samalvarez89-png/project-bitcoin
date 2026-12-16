# CLI validation — 2026-12-15 (US Eastern)

Compared main and research before writing: research 3 ahead, 2 behind; no merge. Direct git clone failed DNS, so reconstructed connector-fetched source locally. Engine git blob hash matched remote 32260d2c1270ad88b298d64d2d4dade585071a49 exactly.

Executed engine.py --test: 3/3 passed. Executed --graph: topological sort succeeded, 70 nodes, 133 edges. Executed --samples 10000 --seed 20261216: mean 128.1831 (z=2.28875), replication seed 20261217 mean 127.9404 (z=-0.745), zero flagged bits in both. Single SHA-256 baseline 1,767,239 hashes/s on this transient CPU, not Bitcoin double-hash throughput. Executed solver.py and independently enumerated all 8 inputs: 4/4 satisfying assignments matched. Local solver blob b22ef763f4c328bcd18267ea92f26eed4b7193b9.

SymPy available; z3, transformers, llama_cpp, ollama, octave, llama-cli absent. No second model validated; no API credential used. No proof-of-work search until milestone gate clears. No additional spending. Main untouched. Graph remains coarse, not bit-level.
