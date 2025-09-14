# CrediCompany

Aplicación web para servicios financieros: registro de solicitudes de crédito, simulación de préstamos y consulta de precios de criptomonedas.

## Arquitectura

La aplicación utiliza una arquitectura de microservicios con:
- **Frontend**: React + Vite
- **Backends**: FastAPI (Python)
  - svc-registro: Gestión de solicitudes de crédito
  - svc-creditos: Simulación de préstamos
  - svc-mercados: Consulta de precios crypto
- **Gateway**: Nginx para enrutamiento
- **Base de datos**: SQLite (dev), PostgreSQL (prod)
- **Cache**: Redis (prod)

## Estructura del Proyecto

```
CrediCompany/
├── README.md
├── .gitignore
├── .env.example
├── pyproject.toml
├── docker-compose.yml          # Desarrollo
├── docker-compose.prod.yml     # Producción
├── .github/
│   └── workflows/
│       ├── ci.yml              # CI/CD
│       └── deploy.yml          # Despliegue
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   ├── .eslintrc.js
│   ├── .prettierrc
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── tests/
├── gateway/
│   ├── nginx.conf
│   └── Dockerfile
├── svc-registro/
│   ├── requirements.txt
│   ├── Dockerfile
│   ├── src/
│   │   ├── main.py
│   │   ├── schemas.py
│   │   ├── routers/
│   │   ├── services/
│   │   └── database.py
│   └── tests/
├── svc-creditos/
│   └── ... (similar)
├── svc-mercados/
│   └── ... (similar)
└── assets/
    └── logo-credicompany.svg
```

## Instalación y Ejecución

### Desarrollo Local

1. Clonar el repositorio
2. Copiar `.env.example` a `.env` y configurar variables
3. Ejecutar con Docker:

```bash
docker-compose up --build
```

Acceder en http://localhost:27001

### Producción

```bash
docker-compose -f docker-compose.prod.yml up --build
```

## API Endpoints

### svc-registro
- `GET /health` - Health check
- `POST /solicitudes` - Crear solicitud
- `GET /solicitudes` - Listar solicitudes

### svc-creditos
- `GET /health` - Health check
- `POST /simular` - Simular crédito

### svc-mercados
- `GET /health` - Health check
- `GET /precio?ids=bitcoin&vs=usd` - Precio crypto

## Desarrollo

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd svc-registro
pip install -r requirements.txt
uvicorn src.main:app --reload
```

## Testing

### Frontend
```bash
cd frontend
npm test
```

### Backend
```bash
cd svc-registro
pytest tests/
```

## Linting y Formateo

### Frontend
```bash
npm run lint
npm run format
```

### Backend
```bash
black src/
flake8 src/
```

## Despliegue

- **Frontend**: Vercel
- **Backends**: Heroku/AWS ECS
- **DB**: PostgreSQL managed
- **Cache**: Redis Cloud

## Mejoras Implementadas

- **Modularidad**: Separación de concerns con routers, services, schemas
- **Manejo de Errores**: HTTPExceptions y logging
- **Testing**: Jest para frontend, pytest para backends
- **Linting**: ESLint/Prettier, black/flake8
- **CI/CD**: GitHub Actions para build/test/deploy
- **Contenedorización**: Docker con healthchecks y networks
- **Escalabilidad**: Soporte para PostgreSQL y Redis en prod

## Próximos Pasos

- Agregar autenticación JWT
- Integrar pagos con Stripe
- Migrar a Kubernetes para orquestación
- Implementar monitoreo con Prometheus