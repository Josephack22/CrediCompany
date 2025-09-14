from pydantic import BaseModel, EmailStr, field_validator

class SolicitudIn(BaseModel):
    nombre: str
    email: EmailStr
    documento: str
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

class SolicitudOut(BaseModel):
    id: int
    nombre: str
    email: str
    documento: str
    monto: float
    plazo: int
    estado: str