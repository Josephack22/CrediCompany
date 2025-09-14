import os
import time
# import asyncio
import httpx
from fastapi import FastAPI, HTTPException

BASE = os.getenv("COINGECKO_BASE", "https://api.coingecko.com/api/v3")
app = FastAPI(title="svc-mercados")

_cache = {}
TTL = 30  # segundos

def _key(ids, vs): return f"{ids}:{vs}"

async def fetch_price(ids: str, vs: str):
    url = f"{BASE}/simple/price"
    params = {"ids": ids, "vs_currencies": vs}
    async with httpx.AsyncClient(timeout=10) as client:
        r = await client.get(url, params=params)
        if r.status_code != 200:
            raise HTTPException(status_code=502, detail=f"Proveedor CoinGecko error {r.status_code}")
        return r.json()

@app.get("/health")
def health(): return {"ok": True}

@app.get("/precio")
async def precio(ids: str="bitcoin", vs: str="usd"):
    k = _key(ids, vs)
    now = time.time()
    if k in _cache and now - _cache[k]["ts"] < TTL:
        return {"source":"cache", "data":_cache[k]["data"]}
    data = await fetch_price(ids, vs)
    _cache[k] = {"ts": now, "data": data}
    return {"source":"coingecko", "data": data}
