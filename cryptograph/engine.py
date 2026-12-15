"""Free SHA-256 research baseline. Python 3.9+, no dependencies."""
import argparse
import hashlib
import json
import math
import random
import time
import unittest

def digest(data):
    return hashlib.sha256(data).digest()

def graph():
    # Coarse dependency DAG, not a bit-level circuit.
    nodes = ["message", "padding", "schedule"] + [f"round_{i}" for i in range(64)] + ["initial_state", "feedforward", "digest"]
    edges = [["message","padding"],["padding","schedule"],["initial_state","round_0"]]
    for i in range(64):
        edges.append(["schedule",f"round_{i}"])
        if i: edges.append([f"round_{i-1}",f"round_{i}"])
    edges += [["round_63","feedforward"],["initial_state","feedforward"],["feedforward","digest"]]
    return {"scope":"single-block SHA-256, coarse dependency graph","nodes":nodes,"edges":edges}

def experiment(n=10000, seed=42):
    rng = random.Random(seed)
    counts = [0]*256
    distances = []
    start = time.perf_counter()
    for _ in range(n):
        msg = bytearray(rng.getrandbits(8) for _ in range(32))
        a = digest(msg)
        bit = rng.randrange(256)
        msg[bit//8] ^= 1 << (bit%8)
        b = digest(msg)
        delta = int.from_bytes(a,"big") ^ int.from_bytes(b,"big")
        distances.append(bin(delta).count("1"))
        for j in range(256): counts[j] += (delta >> j)&1
    elapsed = time.perf_counter()-start
    mean = sum(distances)/n
    z = (mean-128)/(8/math.sqrt(n))
    # Conservative familywise screening; exploratory, not proof of independence.
    threshold = math.sqrt(2*math.log(2*256/0.05))
    flagged = [j for j,c in enumerate(counts) if abs(c-n/2)/math.sqrt(n/4)>threshold]
    return {"samples":n,"seed":seed,"mean_changed_bits":mean,"expected":128,"mean_z":z,"screened_bit_positions":flagged,"elapsed_seconds":elapsed,"note":"Includes analysis overhead; no mining advantage established."}

def benchmark(n):
    start = time.perf_counter()
    for i in range(n): digest(i.to_bytes(8,"little"))
    return n/max(time.perf_counter()-start,1e-12)

class Tests(unittest.TestCase):
    def test_vector(self):
        self.assertEqual(digest(b"abc").hex(),"ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad")
    def test_graph(self):
        g=graph()
        self.assertEqual(len(set(g["nodes"])),len(g["nodes"]))
        self.assertTrue(all(a in g["nodes"] and b in g["nodes"] for a,b in g["edges"]))
    def test_reproducibility(self):
        self.assertEqual(experiment(20)["mean_changed_bits"],experiment(20)["mean_changed_bits"])

if __name__ == "__main__":
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--samples",type=int,default=10000)
    p.add_argument("--seed",type=int,default=42)
    p.add_argument("--test",action="store_true")
    p.add_argument("--graph",action="store_true")
    a=p.parse_args()
    if not 1<=a.samples<=1000000: p.error("samples must be 1..1000000")
    if a.test: unittest.main(argv=["cryptograph"])
    elif a.graph: print(json.dumps(graph(),indent=2))
    else: print(json.dumps({"exploration":experiment(a.samples,a.seed),"replication":experiment(a.samples,a.seed+1),"baseline_hashes_per_second":benchmark(a.samples)},indent=2))
