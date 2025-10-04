# Express.js + PostgreSQL (TypeORM)

## 📋 Prerequisites

- Node.js
- Docker & Docker Compose
- pnpm (recommended) or npm

### 1. Environment Setup

Create and configure your `.env` file:

```env
NODE_ENV=dev
POSTGRES_DB=your_database_name
POSTGRES_USER=your_username
POSTGRES_PASSWORD=your_password
POSTGRES_PORT=5432
POSTGRES_HOST=localhost
PORT=3000
Start docker compose
docker compose up
```

### 2. Database Setup

To generate migration

```
pnpm migration:generate src/database/migration/InitialSchema
```

To run migration

```
pnpm migration:run
```

To revert migration

```
pnpm migration:revert
```

To seed database

```
pnpm seed
```

### 3. Work with server

To start server

```
pnpm dev //dev
pnpm start //prod
```
