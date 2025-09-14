from sqlalchemy.orm import Session
from ..models import Solicitud
from ..schemas import SolicitudIn
import logging

logger = logging.getLogger(__name__)

def crear_solicitud(db: Session, data: SolicitudIn) -> Solicitud:
    try:
        s = Solicitud(
            nombre=data.nombre,
            email=data.email,
            documento=data.documento,
            monto=data.monto,
            plazo=data.plazo
        )
        db.add(s)
        db.commit()
        db.refresh(s)
        logger.info(f"Solicitud creada: {s.id}")
        return s
    except Exception as e:
        logger.error(f"Error creando solicitud: {e}")
        db.rollback()
        raise

def listar_solicitudes(db: Session):
    try:
        items = db.query(Solicitud).all()
        logger.info(f"Listadas {len(items)} solicitudes")
        return items
    except Exception as e:
        logger.error(f"Error listando solicitudes: {e}")
        raise