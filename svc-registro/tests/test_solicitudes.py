from fastapi.testclient import TestClient
from ..src.main import app

client = TestClient(app)

def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"ok": True}

def test_crear_solicitud():
    data = {
        "nombre": "Juan Pérez",
        "email": "juan@example.com",
        "documento": "12345678",
        "monto": 1000.0,
        "plazo": 12
    }
    response = client.post("/solicitudes", json=data)
    assert response.status_code == 200
    assert "id" in response.json()