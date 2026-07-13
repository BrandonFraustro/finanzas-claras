# Finanzas Claras

Aplicacion de gestion de finanzas personales construida con React, Node.js, Express y PostgreSQL.

## Requisitos Previos

- Docker y Docker Compose instalados
- Node.js 20+ (para desarrollo local sin Docker)

## Inicio Rapido con Docker

```bash
# Clonar el repositorio
cd finanzas-claras

# Levantar todos los servicios
docker-compose up -d

# Crear las tablas en la base de datos
docker-compose exec backend npx prisma db push

# Cargar datos de prueba
docker-compose exec backend npm run db:seed
```

La aplicacion estara disponible en:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000

## Credenciales de Prueba

- Email: martinez@empresa.com
- Contrasena: password123

## Desarrollo Local

### Backend

```bash
cd backend
npm install
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Estructura del Proyecto

```
finanzas-claras/
├── backend/          # API REST con Express + Prisma
├── frontend/         # SPA con React + Vite + Tailwind
├── docker-compose.yml
└── .env.example
```

## API Endpoints

### Auth
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me

### Transacciones
- GET /api/transactions
- POST /api/transactions
- PUT /api/transactions/:id
- DELETE /api/transactions/:id

### Presupuestos
- GET /api/budgets
- POST /api/budgets
- DELETE /api/budgets/:id

### Pagos
- GET /api/payments
- GET /api/payments/upcoming
- POST /api/payments
- PUT /api/payments/:id
- PATCH /api/payments/:id/pay
- DELETE /api/payments/:id

### Reportes
- GET /api/reports/summary
- GET /api/reports/monthly
- GET /api/reports/distribution
- GET /api/reports/top-categories

### Configuracion
- GET /api/settings
- PUT /api/settings
- PUT /api/settings/password
- PATCH /api/settings/two-factor
- DELETE /api/settings
