"""Offline exploratory classifier; no mining or external AI calls.
Run with numpy, scipy, scikit-learn. Observed 2026-12-15 Eastern:
1944/4000 correct, majority baseline 1932/4000,
two-sided fair-coin p=0.07923533391613877,
95% exact CI [0.47040120809603725, 0.5016192607383205].
No demonstrated predictive advantage. This is not an independent LLM.
"""
import hashlib
import random
import numpy as np
from sklearn.linear_model import LogisticRegression
from scipy.stats import binomtest

def run():
    r = random.Random(2026121603)
    X, y = [], []
    for _ in range(12000):
        m = bytearray(r.getrandbits(8) for _ in range(32))
        b = r.randrange(256)
        a = hashlib.sha256(m).digest()
        m[b//8] ^= 1 << (b%8)
        c = hashlib.sha256(m).digest()
        X.append(b)
        y.append((a[0]^c[0])&1)
    X, y = np.eye(256)[X], np.array(y)
    model = LogisticRegression(max_iter=100).fit(X[:8000], y[:8000])
    k = int((model.predict(X[8000:]) == y[8000:]).sum())
    base = int((int(y[:8000].mean()>=.5) == y[8000:]).sum())
    test = binomtest(k, 4000, .5)
    print(k, base, test.pvalue, test.proportion_ci())

if __name__ == "__main__":
    run()
