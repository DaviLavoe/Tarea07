# 🗃️ RC-SYSTEM — Sistema de Registro de Clientes

> **Tarea 07** — API REST con Autenticación JWT y CRUD completo  
> Desarrollo Backend con Node.js, Express, MySQL y Sequelize

---

## 📋 Descripción General

Sistema web full-stack para la gestión de un **Registro de Clientes**, compuesto por:

- **Backend:** API REST construida con Node.js y Express, conectada a MySQL mediante Sequelize ORM, protegida con autenticación JWT.
- **Frontend:** Interfaz visual con React.js con temática retro-terminal que consume la API.

---

## 🗂️ Estructura del Proyecto

```
Tarea07/
├── backend/                    ← API REST (Node.js + Express)
│   ├── src/
│   │   ├── config/
│   │   │   └── base_datos.js           ← Conexión a MySQL con Sequelize
│   │   ├── controllers/
│   │   │   ├── autenticacion.controlador.js  ← Lógica de Login y Registro
│   │   │   ├── cliente.controlador.js        ← CRUD de Clientes
│   │   │   └── usuario.controlador.js        ← Gestión de Usuarios (Admin)
│   │   ├── middlewares/
│   │   │   └── autenticacion.middleware.js   ← Verificación del Token JWT
│   │   ├── models/
│   │   │   ├── Usuario.js              ← Modelo Sequelize de Usuario
│   │   │   └── Cliente.js              ← Modelo Sequelize de Cliente (Soft Delete)
│   │   ├── routes/
│   │   │   ├── autenticacion.rutas.js  ← Rutas: /api/auth/
│   │   │   ├── cliente.rutas.js        ← Rutas: /api/clients/
│   │   │   └── usuario.rutas.js        ← Rutas: /api/usuarios/
│   │   └── servidor.js                 ← Punto de entrada del servidor
│   ├── .env                            ← Variables de entorno (credenciales)
│   └── package.json
│
├── frontend/                   ← Interfaz Visual (React.js)
│   └── src/
│       ├── App.js              ← Componente principal (Login + Dashboard)
│       └── App.css             ← Estilos con temática retro-terminal
│
├── base_datos.sql              ← Respaldo de la base de datos MySQL
└── package.json                ← Script maestro (inicia frontend + backend)
```

---

## ⚙️ Requisitos Previos

Antes de ejecutar el proyecto, asegúrate de tener instalado:

| Herramienta | Versión mínima |
|---|---|
| Node.js | v18 o superior |
| npm | v9 o superior |
| WampServer | v3.x (MySQL 8.0) |

---

## 🚀 Instalación y Configuración

### 1. Configurar la Base de Datos

1. Abre **phpMyAdmin** en `http://localhost/phpmyadmin`
2. Crea una base de datos vacía llamada **`rclientes`**
3. Selecciona la base de datos `rclientes`, ve a la pestaña **"Importar"**
4. Selecciona el archivo `base_datos.sql` de la raíz del proyecto
5. Haz clic en **"Importar"** → las tablas se crearán automáticamente con datos de prueba

### 2. Configurar Variables de Entorno

El archivo `backend/.env` ya está configurado. Verifica que contenga:

```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=rclientes
DB_USER=root
DB_PASS=
JWT_SECRET=tu_clave_secreta_aqui
PORT=3001
```

### 3. Instalar Dependencias

Desde la raíz del proyecto (`Tarea07/`), ejecuta:

```bash
npm run install-all
```

Esto instalará automáticamente las dependencias del monorepo, frontend y backend.

### 4. Ejecutar el Proyecto

```bash
npm run dev
```

Este comando levanta **ambos servidores simultáneamente**:

| Servicio | URL |
|---|---|
| 🖥️ Frontend (React) | http://localhost:3000 |
| ⚙️ Backend (API REST) | http://localhost:3001 |

---

## 🔐 Credenciales de Acceso

| Rol | Correo | Contraseña |
|---|---|---|
| **Administrador** | da783519@gmail.com | Davi1412 |
| Usuario estándar | prueba01@gmail.com | (la que se configuró) |

> ⚠️ El servidor crea automáticamente la cuenta de Administrador al iniciar si no existe.

---

## 📡 Endpoints de la API

### Autenticación — `/api/auth`

| Método | Ruta | Descripción | Protegida |
|---|---|---|---|
| `POST` | `/api/auth/register` | Registrar nuevo usuario | No |
| `POST` | `/api/auth/login` | Iniciar sesión (devuelve JWT) | No |

### Clientes — `/api/clients`

| Método | Ruta | Descripción | Protegida |
|---|---|---|---|
| `GET` | `/api/clients` | Listar todos los clientes | No |
| `GET` | `/api/clients/:id` | Obtener cliente por ID | No |
| `POST` | `/api/clients` | Crear nuevo cliente | ✅ Sí (JWT) |
| `PUT` | `/api/clients/:id` | Actualizar cliente | ✅ Solo Admin |
| `DELETE` | `/api/clients/:id` | Eliminar cliente (Soft Delete) | ✅ Solo Admin |

### Usuarios — `/api/usuarios`

| Método | Ruta | Descripción | Protegida |
|---|---|---|---|
| `GET` | `/api/usuarios` | Listar todos los usuarios | ✅ Solo Admin |
| `PUT` | `/api/usuarios/:id` | Actualizar datos de usuario | ✅ Solo Admin |
| `DELETE` | `/api/usuarios/:id` | Eliminar usuario | ✅ Solo Admin |

### Parámetros de Consulta (GET /api/clients)

```
/api/clients?search=Ana&sortBy=name&order=ASC
```

| Parámetro | Descripción | Ejemplo |
|---|---|---|
| `search` | Filtrar por nombre | `?search=Carlos` |
| `sortBy` | Campo de ordenamiento | `?sortBy=name` |
| `order` | Dirección del orden | `?order=ASC` o `?order=DESC` |

---

## ✅ Requisitos Técnicos Cumplidos

### Obligatorios

- [x] **Configuración del entorno:** Proyecto Node.js con npm, scripts `start` y `dev`
- [x] **Estructura de carpetas:** `/controllers`, `/models`, `/routes`, `/middlewares`, `/config`
- [x] **API REST con Express:** GET, GET por ID, POST, PUT, DELETE implementados
- [x] **Base de datos MySQL + Sequelize:** Conexión, ORM, modelos y sincronización automática
- [x] **Autenticación con JWT:** Registro, login, generación de token, protección de rutas
- [x] **Seguridad básica:** CORS, protección SQL Injection (Sequelize), manejo de errores

### Mejoras Propias (se pedían 2, se implementaron 5)

| # | Mejora | Descripción |
|---|---|---|
| 1 | **Relación entre tablas** | Usuario → Clientes. Cada cliente registra quién lo creó |
| 2 | **Soft Delete** | `paranoid: true` en Sequelize. Los clientes eliminados conservan `deletedAt` en BD |
| 3 | **Filtros de búsqueda** | Parámetro `?search=` que usa `Op.like` de Sequelize |
| 4 | **Ordenamiento dinámico** | Parámetros `?sortBy=` y `?order=` para ordenar resultados |
| 5 | **Sistema de Roles (Admin/Usuario)** | Jerarquía de permisos: solo el admin puede editar o borrar |

---

## 🗄️ Modelo de Base de Datos

```
┌─────────────────────┐         ┌──────────────────────────┐
│      usuarios       │         │         clientes         │
├─────────────────────┤         ├──────────────────────────┤
│ id (PK)             │◄────────│ usuarioId (FK)           │
│ email               │  1:N    │ id (PK)                  │
│ password (bcrypt)   │         │ name                     │
│ rol (admin/usuario) │         │ email                    │
│ createdAt           │         │ phone                    │
│ updatedAt           │         │ company                  │
└─────────────────────┘         │ status                   │
                                │ deletedAt (Soft Delete)  │
                                │ createdAt                │
                                │ updatedAt                │
                                └──────────────────────────┘
```

---

## 🎨 Interfaz Visual

La interfaz usa una **temática retro-terminal** con:

- Tipografía pixel `Press Start 2P` + `VT323` (Google Fonts)
- Efecto de scanlines CRT y parpadeo de cursor
- Paleta de colores: verde terminal `#00ff41`, ámbar `#ffb000`, rojo `#ff3131`
- Panel de administrador con pestañas de **Clientes** y **Usuarios**
- Cabecera con el correo y rol del usuario activo
- Botón "ojito" para mostrar/ocultar contraseña en el login

---

## 🔧 Tecnologías Utilizadas

| Categoría | Tecnología |
|---|---|
| Runtime | Node.js v24 |
| Framework Backend | Express.js v5 |
| ORM | Sequelize v6 |
| Base de Datos | MySQL 8.0 (WampServer) |
| Autenticación | jsonwebtoken (JWT) |
| Encriptación | bcryptjs |
| Variables de Entorno | dotenvx |
| Auto-reinicio | nodemon |
| Framework Frontend | React.js v18 |
| Ejecución paralela | concurrently |

---

*Proyecto desarrollado para la Tarea 07 — API REST con Autenticación JWT*
