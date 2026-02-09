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

## Base de données

1. Créer la base PostgreSQL (ex. `boilerplate_db`) et configurer `.env` (`DATABASE_*`).
2. Exécuter les migrations : `pnpm run migration:run`
3. (Optionnel) Insérer un utilisateur de test : `pnpm run seed` → `admin@example.com` / `Admin123!`

## Tester les routes avec la vraie base

- **Swagger** : `http://localhost:3000/api/docs`
- **Register** : `POST /auth/register` (body : email, password, firstname, lastname, role) → crée un user en base et retourne un token.
- **Login** : `POST /auth/login` (email, password) → retourne token et user. Utiliser le token dans l’en-tête `Authorization: Bearer <token>` pour les routes protégées.
- **Users** : `GET /users/all`, `GET /users/:id`, `PUT /users/update/:id`, `DELETE /users/delete/:id` (toutes protégées par JWT).
