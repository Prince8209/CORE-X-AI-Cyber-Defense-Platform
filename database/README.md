# CORE-X Database Setup

## PostgreSQL Schema

### Initial Setup

The database schema is located in `schema.sql` and includes:

- **Users & Authentication**: User accounts, roles, permissions, sessions
- **Audit Logging**: Complete audit trail of all system actions
- **System Configuration**: Key-value configuration store

### Default Credentials

**Admin Account:**
- Email: `admin@core-x.io`
- Password: `Admin@123`
- Role: Administrator

**Test Accounts (Development Only):**
- SOC Manager: `manager@core-x.io` / `Manager@123`
- Analyst: `analyst@core-x.io` / `Analyst@123`
- Auditor: `auditor@core-x.io` / `Auditor@123`
- Viewer: `viewer@core-x.io` / `Viewer@123`

### Running Migrations

```bash
# Using psql
psql -h localhost -U corex_user -d corex_db -f database/postgres/schema.sql

# Using Docker
docker exec -i corex-postgres psql -U corex_user -d corex_db < database/postgres/schema.sql
```

### Seeding Data

```bash
# Seed test users
psql -h localhost -U corex_user -d corex_db -f database/postgres/seeds/users.sql
```

## MongoDB Collections

MongoDB collections will be created automatically when first accessed. Indexes are defined in the application code.

## Redis

Redis is used for:
- Session storage
- Rate limiting
- Caching
- Real-time metrics

No schema required - data structures are defined in the application code.

## Backup & Restore

### PostgreSQL Backup
```bash
pg_dump -h localhost -U corex_user corex_db > backup.sql
```

### PostgreSQL Restore
```bash
psql -h localhost -U corex_user -d corex_db < backup.sql
```

### MongoDB Backup
```bash
mongodump --uri="mongodb://localhost:27017/corex" --out=./backup
```

### MongoDB Restore
```bash
mongorestore --uri="mongodb://localhost:27017/corex" ./backup/corex
```
