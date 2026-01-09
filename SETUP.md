# Setup Instructions

## Prerequisites

- Node.js 18+ and npm
- Docker and Docker Compose
- PostgreSQL (optional, if not using Docker)

## Environment Variables

### Backend Services

#### Auth Service (`backend/services/auth-service/.env`)
```env
NODE_ENV=development
PORT=3001
DATABASE_URL=postgres://postgres:postgres@localhost:5432/microstack
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d
```

#### User Service (`backend/services/user-service/.env`)
```env
NODE_ENV=development
PORT=3002
DATABASE_URL=postgres://postgres:postgres@localhost:5432/microstack
JWT_SECRET=your-super-secret-jwt-key-change-in-production
```

#### API Gateway (`backend/api-gateway/.env`)
```env
NODE_ENV=development
PORT=3000
AUTH_SERVICE_URL=http://localhost:3001
USER_SERVICE_URL=http://localhost:3002
JWT_SECRET=your-super-secret-jwt-key-change-in-production
FRONTEND_URL=http://localhost:4000
```

### Frontend

#### Shell (`frontend/shell/.env`)
```env
REACT_APP_API_URL=http://localhost:3000
```

## Local Development Setup

### Option 1: Using Docker (Recommended)

1. **Clone and navigate to project:**
```bash
git clone <repository-url>
cd microstack-app
```

2. **Create environment files:**
Copy the example environment variables above to respective `.env` files in each service directory.

3. **Start all services:**
```bash
docker-compose up -d
```

4. **Run database migrations:**
```bash
docker-compose exec auth-service npm run migrate
docker-compose exec user-service npm run migrate
```

5. **Access the application:**
- Frontend: http://localhost:4000
- API Gateway: http://localhost:3000
- Auth Service: http://localhost:3001
- User Service: http://localhost:3002

### Option 2: Local Development (Without Docker)

1. **Install dependencies:**
```bash
npm install
```

2. **Start PostgreSQL:**
```bash
# Using Docker for just PostgreSQL
docker run -d \
  --name microstack-postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=microstack \
  -p 5432:5432 \
  postgres:16-alpine
```

3. **Setup environment variables:**
Create `.env` files in each service directory with the values from above.

4. **Run migrations:**
```bash
cd backend/services/auth-service && npm run migrate
cd backend/services/user-service && npm run migrate
```

5. **Start services:**
```bash
# Terminal 1: Auth Service
cd backend/services/auth-service && npm run dev

# Terminal 2: User Service
cd backend/services/user-service && npm run dev

# Terminal 3: API Gateway
cd backend/api-gateway && npm run dev

# Terminal 4: Frontend
cd frontend/shell && npm run dev
```

## Database Migrations

### Running Migrations

**Auth Service:**
```bash
cd backend/services/auth-service
npm run migrate
```

**User Service:**
```bash
cd backend/services/user-service
npm run migrate
```

### Rolling Back Migrations

**Auth Service:**
```bash
cd backend/services/auth-service
npm run migrate:undo
```

**User Service:**
```bash
cd backend/services/user-service
npm run migrate:undo
```

## Testing

### Backend Services
```bash
# Run tests for a specific service
cd backend/services/auth-service && npm test
cd backend/services/user-service && npm test
```

### Frontend
```bash
cd frontend/shell && npm test
```

## Linting and Formatting

### Lint all services
```bash
npm run lint
```

### Format all code
```bash
npm run format
```

## Production Build

### Build all services
```bash
npm run build
```

### Build Docker images
```bash
docker-compose build
```

## Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running
- Check `DATABASE_URL` in `.env` files
- Verify database credentials

### Port Conflicts
- Change port numbers in `.env` files if ports are already in use
- Update `docker-compose.yml` if using Docker

### Service Communication Issues
- Verify service URLs in API Gateway configuration
- Check network connectivity between services
- Review service logs: `docker-compose logs <service-name>`

## Health Checks

- API Gateway: http://localhost:3000/health
- Auth Service: http://localhost:3001/health
- User Service: http://localhost:3002/health

