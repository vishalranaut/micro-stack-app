# Architecture Documentation

## System Overview

This application follows a microservices architecture for the backend and a micro-frontend architecture for the frontend, with an API Gateway pattern for service orchestration.

## Backend Architecture

### Services

#### 1. Auth Service (`backend/services/auth-service`)
- **Purpose**: Handles user authentication and authorization
- **Port**: 3001
- **Responsibilities**:
  - User registration
  - User login
  - JWT token generation and verification
  - Password hashing (bcrypt)

**Endpoints:**
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/verify` - Verify JWT token

**Database:**
- `users` table (id, email, password, firstName, lastName)

#### 2. User Service (`backend/services/user-service`)
- **Purpose**: Manages user profiles
- **Port**: 3002
- **Responsibilities**:
  - User profile CRUD operations
  - Protected route handling

**Endpoints:**
- `GET /api/users/profile` - Get current user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/:id` - Get profile by ID

**Database:**
- `profiles` table (id, userId, bio, avatar, phone, dateOfBirth, address, city, country)

#### 3. API Gateway (`backend/api-gateway`)
- **Purpose**: Single entry point for all client requests
- **Port**: 3000
- **Responsibilities**:
  - Request routing to microservices
  - Authentication middleware
  - Request/response logging
  - Error handling

**Routes:**
- `/api/auth/*` → Auth Service (no auth required)
- `/api/users/*` → User Service (auth required)

### Architecture Layers

Each service follows Clean Architecture principles:

1. **Controller Layer** (`controllers/`)
   - Handles HTTP requests/responses
   - Input validation
   - Response formatting

2. **Service Layer** (`services/`)
   - Business logic
   - Transaction management
   - Cross-cutting concerns

3. **Repository Layer** (`repositories/`)
   - Data access
   - Database operations
   - Data transformation

4. **Database Layer** (`database/`)
   - Sequelize models
   - Migrations
   - Database connection

### Shared Backend Utilities (`backend/shared/`)

- **Types**: Common TypeScript interfaces
- **Utils**: Logger, error handling, configuration
- **Errors**: Custom error classes

## Frontend Architecture

### Micro-Frontend Structure

#### 1. Shell Application (`frontend/shell`)
- **Purpose**: Main container application
- **Responsibilities**:
  - Application routing
  - Layout and navigation
  - Module orchestration

#### 2. Auth Module (`frontend/modules/auth`)
- **Purpose**: Authentication UI
- **Components**:
  - Login form
  - Registration form

#### 3. Profile Module (`frontend/modules/profile`)
- **Purpose**: User profile management
- **Components**:
  - Profile view
  - Profile edit form

#### 4. Shared Frontend (`frontend/shared`)
- **Types**: Common TypeScript interfaces
- **Utils**: API client, authentication utilities
- **Components**: Reusable UI components (Button, Input, ProtectedRoute)

### Frontend Stack

- **Framework**: React 18 with TypeScript
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Build Tool**: Vite

## Data Flow

### Authentication Flow

1. User submits login/register form
2. Frontend sends request to API Gateway
3. API Gateway routes to Auth Service
4. Auth Service validates credentials and generates JWT
5. Token returned to frontend and stored in localStorage
6. Subsequent requests include token in Authorization header

### Protected Route Flow

1. User navigates to protected route
2. Frontend checks for token in localStorage
3. If no token, redirect to login
4. If token exists, request sent with Authorization header
5. API Gateway validates token
6. Request forwarded to appropriate service
7. Service processes request and returns data

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR UNIQUE NOT NULL,
  password VARCHAR NOT NULL,
  firstName VARCHAR,
  lastName VARCHAR,
  createdAt TIMESTAMP NOT NULL,
  updatedAt TIMESTAMP NOT NULL
);
```

### Profiles Table
```sql
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  userId UUID UNIQUE NOT NULL,
  bio TEXT,
  avatar VARCHAR,
  phone VARCHAR,
  dateOfBirth DATE,
  address VARCHAR,
  city VARCHAR,
  country VARCHAR,
  createdAt TIMESTAMP NOT NULL,
  updatedAt TIMESTAMP NOT NULL
);
```

## Security

### Authentication
- JWT-based authentication
- Tokens stored in localStorage (frontend)
- Token expiration: 7 days (configurable)
- Password hashing: bcrypt with 12 salt rounds

### Authorization
- Protected routes require valid JWT token
- Token verification at API Gateway level
- Service-level authorization checks

### Best Practices
- Environment-based configuration
- Secrets management via environment variables
- CORS configuration
- Helmet.js for security headers
- Input validation (Zod)
- SQL injection prevention (Sequelize ORM)

## Deployment

### Docker
- Each service has its own Dockerfile
- Docker Compose orchestrates all services
- Multi-stage builds for optimized images

### CI/CD
- GitHub Actions for continuous integration
- Automated linting and building
- Docker image building
- Deployment workflows

## Scalability Considerations

### Backend
- Stateless services (can scale horizontally)
- Database connection pooling
- Service discovery ready (can integrate with Consul, etcd)
- API Gateway can be scaled independently

### Frontend
- Static assets can be served via CDN
- Module-based architecture allows independent deployment
- Lazy loading capabilities

## Monitoring & Logging

### Logging
- Structured logging with service names
- Log levels: error, warn, info, debug
- JSON format in production
- Colored output in development

### Health Checks
- `/health` endpoint on each service
- Docker health checks
- Service availability monitoring

## Future Enhancements

- Service mesh integration (Istio, Linkerd)
- Distributed tracing (Jaeger, Zipkin)
- Centralized logging (ELK stack)
- API rate limiting
- Caching layer (Redis)
- Message queue for async operations
- GraphQL API layer
- WebSocket support for real-time features

