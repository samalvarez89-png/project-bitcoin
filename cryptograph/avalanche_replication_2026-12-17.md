# Independent avalanche replication — 2026-12-17

Executed locally in Python, independently reconstructing the fetched engine's 32-byte single-bit-flip sampling method (engine blob 32260d2c1270ad88b298d64d2d4dade585071a49). No repository CLI execution claimed.

| Seed | Samples | Mean | Sample SD | Mean z (null SD=8) |
|---|---:|---:|---:|---:|
|20261217|10000|127.9404|8.006363595653308|-0.7450000000000401|
|20261218|10000|127.9523|7.8835930776506595|-0.5962500000000759|

Reproduction code:
```python
import hashlib, random, statistics
for seed in (20261217, 20261218):
    r = random.Random(seed)
    d = []
    for i in range(10000):
        m = bytearray(r.getrandbits(8) for _ in range(32))
        a = hashlib.sha256(m).digest()
        b = r.randrange(256)
        m[b//8] ^= 1 << (b%8)
        d.append((int.from_bytes(a,'big') ^ int.from_bytes(hashlib.sha256(m).digest(),'big')).bit_count())
    print(seed,len(d),statistics.mean(d),statistics.stdev(d),(statistics.mean(d)-128)/.08)
```

Both means are consistent with the idealized avalanche null; this is not proof of independence or mining advantage. No throughput measured. Local runtime discovery via shutil.which found no ollama, llama-cli or llama-server; ~/.ollama/models absent. This limited probe does not exclude other runtimes, but no genuine independent AI inference was performed. Ten-milestone gate remains closed. No proof-of-work search, paid resources, or main modifications. Branch comparison before commit: 13 ahead, 7 behind main; no merge attempted.
