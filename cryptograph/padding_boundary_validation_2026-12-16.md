# Padding boundary validation — 2026-12-16

Independent experiment extending engine.py (blob 32260d2c1270ad88b298d64d2d4dade585071a49), not a direct engine CLI run. Compared main before writing: 11 ahead, 4 behind, 11 added files, zero deletions. No merge.

Reproduction (Python 3):
```python
import hashlib, random, math, statistics
for length in (55,56,63,64,65):
    r=random.Random(20261216+length); ds=[]
    for i in range(4000):
        a=bytearray(r.getrandbits(8) for _ in range(length))
        h=hashlib.sha256(a).digest(); j=r.randrange(length*8)
        a[j//8]^=1<<(j%8)
        k=hashlib.sha256(a).digest()
        ds.append((int.from_bytes(h,'big')^int.from_bytes(k,'big')).bit_count())
    m=statistics.mean(ds)
    print(length,len(ds),m,(m-128)/(8/math.sqrt(len(ds))),statistics.stdev(ds))
```
Actual output (length, n, mean, z, sample SD):
```
55 4000 127.82675 -1.369661511560397 7.8786263159040875
56 4000 128.1185 0.9368247568249741 7.988548803005117
63 4000 127.943 -0.4506245665740112 7.824324636286732
64 4000 128.118 0.9328719097496324 8.014058415251961
65 4000 127.869 -1.035645933705146 7.869010060346375
```
20,000 pairs, 40,000 single SHA-256 calls. No mean exceeds even an unadjusted absolute z of 1.96. Exploratory normal approximation assumes ideal independent output bits; does not establish independence or mining advantage. The existing single-block coarse graph does not cover multi-block chaining, so these tests do not validate that graph for longer inputs. No throughput measured. Runtime check: torch present; ollama, llama-cli, transformers, llama_cpp absent. No independent pretrained AI inference verified. Ten-milestone gate remains incomplete; no proof-of-work search, paid resources, or main edits.
