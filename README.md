# IronTrack - Backend (API REST)

API REST de IronTrack, un sistema de gestión de rutinas de gimnasio. Trabajo final de Plataformas de Desarrollo.

**Integrantes:** Marcos Benicio Mercante y Galo Rosselli

**Stack:** Node.js, Express 5, Prisma ORM, MySQL 8, JWT, bcrypt, Joi.

Frontend: https://github.com/galo2552/irontrack-frontend

## Roles

| Rol | Permisos |
|---|---|
| `TRAINER` (entrenador) | Gestiona socios, catálogo de ejercicios y rutinas de cualquier socio |
| `MEMBER` (socio) | Ve su propia rutina y registra su progreso (ejercicio completado y peso real) |

Los endpoints protegidos requieren el header `Authorization: Bearer <token>`.

## Requisitos

- Node.js 18 o superior
- Docker (para la base MySQL)

## Instalación y ejecución

```bash
# 1. Levantar MySQL (queda en el puerto 3307)
docker compose up -d

# 2. Variables de entorno (en Windows: copy .env.example .env)
cp .env.example .env

# 3. Dependencias
npm install

# 4. Generar el cliente de Prisma y crear las tablas
npx prisma generate
npx prisma migrate deploy

# 5. Cargar datos de prueba
npm run seed

# 6. Iniciar el servidor
npm run dev
```

La API queda en `http://localhost:5000`. Al abrir esa URL en el navegador se ve la documentación de los endpoints. Si `migrate deploy` falla la primera vez, esperá unos segundos a que MySQL termine de iniciar y reintentá.

## Variables de entorno (`.env`)

| Variable | Descripción |
|---|---|
| `DATABASE_URL` | Conexión a MySQL |
| `PORT` | Puerto de la API (5000) |
| `JWT_SECRET` | Secreto para firmar los tokens (cambiarlo) |
| `JWT_EXPIRES_IN` | Duración del token (por defecto 2h) |
| `ENVIRONMENT` | Formato de logs de morgan (`dev`) |

## Usuarios de prueba (creados por el seed)

| Rol | Usuario | Clave |
|---|---|---|
| Entrenador | `admin` | `123` |
| Socio | `socio` | `123` |

## Endpoints

### Auth
| Método | Ruta | Acceso |
|---|---|---|
| POST | `/api/auth/register` | Público (crea siempre un socio) |
| POST | `/api/auth/login` | Público |
| GET | `/api/auth/profile` | Autenticado |

### Socios
| Método | Ruta | Acceso |
|---|---|---|
| GET | `/api/users?role=MEMBER` | TRAINER |
| POST | `/api/users` | TRAINER |
| DELETE | `/api/users/:id` | TRAINER |

### Ejercicios (catálogo)
| Método | Ruta | Acceso |
|---|---|---|
| GET | `/api/exercises` | Autenticado |
| POST | `/api/exercises` | TRAINER |
| DELETE | `/api/exercises/:id` | TRAINER |

### Rutinas
| Método | Ruta | Acceso |
|---|---|---|
| GET | `/api/routines/user/:userId?week=1` | TRAINER, o el socio dueño |
| POST | `/api/routines` | TRAINER |
| POST | `/api/routines/duplicate-day` | TRAINER |
| PUT | `/api/routines/:id` | TRAINER |
| PATCH | `/api/routines/:id/progress` | TRAINER, o el socio dueño |
| DELETE | `/api/routines/:id` | TRAINER |

## Códigos de respuesta

`200` OK, `201` creado, `400` datos inválidos, `401` sin token o token inválido, `403` sin permisos, `404` no encontrado, `409` valor duplicado.