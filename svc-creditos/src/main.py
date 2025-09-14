from fastapi import FastAPI
from pydantic import BaseModel, field_validator
from math import isclose

app = FastAPI(title="svc-creditos")

INTERES_MENSUAL = 0.10  # 10% mensual

class SimulacionIn(BaseModel):
    monto: float
    plazo: int

    @field_validator("monto")
    @classmethod
    def v_monto(cls, v):
        if v <= 0: raise ValueError("monto > 0")
        return v

    @field_validator("plazo")
    @classmethod
    def v_plazo(cls, v):
        if v < 1 or v > 60:
            raise ValueError("plazo entre 1 y 60")
        return v

def cuota_fija(P: float, r: float, n: int) -> float:
    # EMI = P*r*(1+r)^n / ((1+r)^n - 1) [8][11][21]
    x = (1 + r) ** n
    return P * (r * x) / (x - 1)

@app.get("/health")
def health(): return {"ok": True}

@app.post("/simular")
def simular(payload: SimulacionIn):
    P = payload.monto
    n = payload.plazo
    r = INTERES_MENSUAL
    emi = cuota_fija(P, r, n)
    saldo = P
    tabla = []
    for m in range(1, n+1):
        interes = saldo * r
        capital = emi - interes
        if capital < 0:
            capital = 0.0
        saldo = max(0.0, saldo - capital)
        tabla.append({
            "mes": m,
            "cuota": round(emi, 2),
            "capital": round(capital, 2),
            "interes": round(interes, 2),
            "saldo": round(saldo, 2)
        })
    total_intereses = round(sum(f["interes"] for f in tabla), 2)
    total_pagado = round(emi * n, 2)
    return {
        "monto": P,
        "plazo": n,
        "tasa_mensual": r,
        "cuota": round(emi, 2),
        "total_intereses": total_intereses,
        "total_pagado": total_pagado,
        "tabla": tabla
    }
