from sqlalchemy import Column, Integer, String, Float
from .database import Base

class Solicitud(Base):
    __tablename__ = "solicitudes"
    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String, nullable=False)
    email = Column(String, nullable=False, index=True)
    documento = Column(String, nullable=False, index=True)
    monto = Column(Float, nullable=False)
    plazo = Column(Integer, nullable=False)
    estado = Column(String, default="recibida")
