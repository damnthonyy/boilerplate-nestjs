# Boilerplate NestJS

Minimal README for this project.

## Dependencies and roles

| Dependency | Role |
|------------|------|
| `@nestjs/common` / `@nestjs/core` / `@nestjs/platform-express` | NestJS framework core (controllers, services, modules) |
| `@nestjs/config` | Config and environment variables (`.env`) loading |
| `@nestjs/jwt` | JWT token generation and verification |
| `@nestjs/passport` + `passport` + `passport-jwt` | Authentication (JWT strategy, guards) |
| `@nestjs/swagger` | API documentation (Swagger / OpenAPI) |
| `bcrypt` | Password hashing |
| `class-validator` + `class-transformer` | DTO validation and transformation (body, query, etc.) |

## Run the server

```bash
pnpm run start:dev
```

## Ports and URLs

| Service | URL |
|---------|-----|
| **API server** | `http://localhost:3000` |
| **Swagger (doc)** | `http://localhost:3000/api/docs` |
| **Swagger YAML (JSON API)** | `http://localhost:3000/swagger/yaml` |

Default port is `3000`; you can override it with the `PORT` environment variable in `.env`.
