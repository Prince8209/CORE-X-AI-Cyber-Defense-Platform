# CORE-X Phase 1 Setup Guide

## Quick Start

### Prerequisites
- Node.js 20+ LTS
- Docker & Docker Compose
- Git

### 1. Clone Repository
```bash
git clone https://github.com/Prince8209/CORE-X-AI-Cyber-Defense-Platform.git
cd CORE-X-AI-Cyber-Defense-Platform
```

### 2. Environment Setup
```bash
# Copy environment template
cp .env.example .env

# Edit .env with your configuration
# Update JWT_SECRET, database passwords, etc.
```

### 3. Start Services with Docker
```bash
# Start all services (databases + backend + frontend)
docker-compose up -d

# View logs
docker-compose logs -f

# Check service status
docker-compose ps
```

### 4. Initialize Database
```bash
# The schema is automatically loaded on first start
# To manually run migrations:
docker exec -i corex-postgres psql -U corex_user -d corex_db < database/postgres/schema.sql
```

### 5. Access the Application

- **Frontend**: http://localhost:3000
- **API Gateway**: http://localhost:8080
- **API Documentation**: http://localhost:8080/api/docs (coming soon)
- **RabbitMQ Management**: http://localhost:15672 (guest/guest)

### 6. Login

Use the default admin credentials:
- **Email**: admin@core-x.io
- **Password**: Admin@123

## Development Setup (Without Docker)

### Backend Services

#### API Gateway
```bash
cd backend/api-gateway
npm install
npm run dev
```

#### Auth Service
```bash
cd backend/auth-service
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Databases

Start databases individually:
```bash
# PostgreSQL
docker run -d --name corex-postgres \
  -e POSTGRES_DB=corex_db \
  -e POSTGRES_USER=corex_user \
  -e POSTGRES_PASSWORD=corex_password \
  -p 5432:5432 \
  postgres:16-alpine

# MongoDB
docker run -d --name corex-mongodb \
  -p 27017:27017 \
  mongo:7

# Redis
docker run -d --name corex-redis \
  -p 6379:6379 \
  redis:7-alpine
```

## Project Structure

```
HACKAI/
├── frontend/              # React web application
├── backend/
│   ├── api-gateway/      # API Gateway service
│   └── auth-service/     # Authentication service
├── database/             # Database schemas
├── docker-compose.yml    # Docker orchestration
└── .env.example          # Environment template
```

## Available Scripts

### Docker Commands
```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# Rebuild services
docker-compose up -d --build

# View logs
docker-compose logs -f [service-name]

# Execute commands in containers
docker-compose exec api-gateway sh
```

### Development Commands
```bash
# Install dependencies (all services)
npm run install:all

# Start development servers
npm run dev

# Run tests
npm test

# Lint code
npm run lint
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh-token` - Refresh access token
- `POST /api/auth/mfa/setup` - Setup MFA
- `POST /api/auth/mfa/verify` - Verify MFA token

### Users
- `GET /api/users/profile` - Get current user profile
- `PUT /api/users/profile` - Update profile
- `GET /api/users` - Get all users (admin only)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Troubleshooting

### Port Already in Use
```bash
# Check what's using the port
netstat -ano | findstr :8080

# Kill the process (Windows)
taskkill /PID <process_id> /F
```

### Database Connection Issues
```bash
# Check if PostgreSQL is running
docker ps | grep postgres

# Check logs
docker logs corex-postgres

# Restart database
docker-compose restart postgres
```

### Frontend Not Loading
```bash
# Clear node_modules and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## Next Steps

Phase 1 is complete! Next phases will include:

- **Phase 2**: Threat Detection Engines (Malware, Phishing)
- **Phase 3**: AI/ML Integration
- **Phase 4**: Compliance Management
- **Phase 5**: Desktop Application
- **Phase 6**: Production Deployment

## Support

- Documentation: [/docs](./docs/)
- Issues: [GitHub Issues](https://github.com/Prince8209/CORE-X-AI-Cyber-Defense-Platform/issues)
- Email: dev@core-x.io

## Security Note

⚠️ **Important**: Change all default passwords before deploying to production!

- Update `.env` with strong passwords
- Change default admin password after first login
- Enable MFA for all admin accounts
- Review security configuration in `docker-compose.yml`
