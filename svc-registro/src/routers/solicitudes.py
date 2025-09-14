from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..schemas import SolicitudIn, SolicitudOut
from ..services.solicitud_service import crear_solicitud, listar_solicitudes

router = APIRouter()

@router.post("/solicitudes", response_model=dict)
def crear_solicitud_endpoint(data: SolicitudIn, db: Session = Depends(get_db)):
    try:
        s = crear_solicitud(db, data)
        return {"id": s.id, "estado": s.estado}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/solicitudes", response_model=list[SolicitudOut])
def listar_solicitudes_endpoint(db: Session = Depends(get_db)):
    try:
        items = listar_solicitudes(db)
        return [{"id": i.id, "nombre": i.nombre, "email": i.email, "documento": i.documento, "monto": i.monto, "plazo": i.plazo, "estado": i.estado} for i in items]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))