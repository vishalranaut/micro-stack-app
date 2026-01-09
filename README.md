# MicroStack App

A production-grade microservices application with micro-frontend architecture, built with Node.js, TypeScript, React, and PostgreSQL.

## Architecture Overview

### Backend
- **API Gateway**: Single entry point for all client requests
- **Auth Service**: Handles authentication and authorization (JWT-based)
- **User Service**: Manages user profiles and user-related operations

### Frontend
- **Shell Application**: Main container application
- **Auth Module**: Authentication UI (login/register)
- **Profile Module**: User profile management

## Tech Stack

### Backend
- Node.js 18+ with TypeScript
- Express.js
- PostgreSQL with Sequelize ORM
- JWT for authentication
- Zod for validation
- Clean Architecture pattern

### Frontend
- React 18+ with TypeScript
- Tailwind CSS
- Framer Motion
- Micro-frontend architecture

### Infrastructure
- Docker & Docker Compose
- GitHub Actions for CI/CD

## Prerequisites

- Node.js 18+ and npm
- Docker and Docker Compose
- PostgreSQL (if running locally without Docker)

## Quick Start

### Using Docker (Recommended)

1. Clone the repository:
```bash
git clone https://github.com/vishalranaut/micro-stack-app.git
cd microstack-app
```

2. Create environment files:
```bash
cp backend/services/auth-service/.env.example backend/services/auth-service/.env
cp backend/services/user-service/.env.example backend/services/user-service/.env
cp backend/api-gateway/.env.example backend/api-gateway/.env
```

3. Start all services:
```bash
docker-compose up -d
```

4. Run database migrations:
```bash
docker-compose exec auth-service npm run migrate
docker-compose exec user-service npm run migrate
```

5. Access the application:
- Frontend: http://localhost:4000
- API Gateway: http://localhost:3000
- Auth Service: http://localhost:3001
- User Service: http://localhost:3002

### Local Development

1. Install dependencies:
```bash
npm install
```

2. Start PostgreSQL (or use Docker):
```bash
docker-compose up -d postgres
```

3. Setup environment variables (see `.env.example` files)

4. Run migrations:
```bash
cd backend/services/auth-service && npm run migrate
cd backend/services/user-service && npm run migrate
```

5. Start services in development mode:
```bash
npm run dev
```

## Project Structure

```
microstack-app/
├── backend/
│   ├── api-gateway/          # API Gateway service
│   └── services/
│       ├── auth-service/     # Authentication service
│       └── user-service/     # User profile service
├── frontend/
│   ├── shell/                # Main application shell
│   └── modules/
│       ├── auth/             # Auth micro-frontend
│       └── profile/          # Profile micro-frontend
├── docker-compose.yml        # Docker orchestration
└── .github/
    └── workflows/            # CI/CD pipelines
```

## API Endpoints

### Authentication (via API Gateway)
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh JWT token

### User Profile (via API Gateway)
- `GET /api/users/profile` - Get current user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/:id` - Get user by ID (protected)

## Development

### Running Tests
```bash
npm test
```

### Linting
```bash
npm run lint
```

### Formatting
```bash
npm run format
```

## Production Deployment

See `.github/workflows/` for CI/CD pipeline configuration.

## License

MIT

