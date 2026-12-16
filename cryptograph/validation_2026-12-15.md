# Validation — 2026-12-15

Compared main and cryptograph-research before writing: branch had two unique commits and main had two unique commits. No merge or main changes.

Locally reproduced engine.py avalanche loop using hashlib and Python random, with 10,000 pairs per seed. Results (seed, mean, z, flagged output bits):

- 42: 127.8775, -1.53125, none
- 43: 128.1787, 2.23375, none
- 20261215: 128.0058, 0.0725, none

Expected mean 128; screening threshold sqrt(2 ln(512/0.05)). No evidence of an advantage. These are reproduced loops, not execution of the repository CLI.

SymPy satisfiable(Xor(And(a,b),c), all_models=True) returned four assignments, exactly matching exhaustive enumeration of all eight Boolean input combinations. This is a toy circuit, not SHA-256 inversion.

Runtime probes: SymPy available; z3 and transformers Python modules absent; ollama, llama-cli and octave executables absent. No genuine second AI model validated. Offline review roles are not independent AI models. Full milestone gate remains closed; no proof-of-work search started. No paid resources used.
