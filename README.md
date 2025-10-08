🛍️ Tienda Usuarios API (Node.js + Express + MySQL + JWT)

API REST segura desarrollada con Node.js, Express y MySQL, que gestiona los usuarios de una tienda de ropa.
Incluye autenticación mediante JWT, cifrado de contraseñas con bcrypt, y control de acceso basado en roles (cliente y admin).

--------------------------------------------------
👨‍💻 Autor
José Cordero
Universidad Católica de Cuenca (UCACUE) – Carrera de Sistemas Computacionales
Año: 2025
--------------------------------------------------

🚀 Tecnologías utilizadas
- Node.js v22.x
- Express.js
- MySQL
- bcryptjs para cifrado
- jsonwebtoken (JWT) para autenticación
- dotenv para variables de entorno
- Nodemon (modo desarrollo)
- Postman para pruebas de API

--------------------------------------------------
🧩 Estructura del proyecto
tienda-usuarios-api/
 ┣ controllers      → Lógica de autenticación y CRUD de usuarios
 ┣ middlewares      → Validación de token y roles
 ┣ routes           → Definición de rutas del API
 ┣ models           → Conexión a MySQL y queries
 ┣ index.js         → Punto de entrada del servidor
 ┣ package.json     → Dependencias y scripts
 ┣ .gitignore       → Archivos ignorados (node_modules, .env)
 ┗ README.txt        → Documentación del proyecto

--------------------------------------------------
⚙️ Configuración del entorno

1️⃣ Clonar el repositorio:
git clone https://github.com/joseeduc2005-cmd/tienda-usuarios-api.git
cd tienda-usuarios-api

2️⃣ Instalar dependencias:
npm install

3️⃣ Crear archivo .env en la raíz del proyecto:
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=tu_usuario_mysql
DB_PASSWORD=tu_contraseña_mysql
DB_NAME=tienda_ropa
JWT_SECRET=6c3a7f2a8d9c47e4c94b1f8a7c0e2d9f7a3b1e4d6f9c2a5b7d8e9f4c6a1b3d7e
JWT_EXPIRES=2h

4️⃣ Ejecutar el servidor:
npm run dev

El servidor se iniciará en: http://localhost:3000

--------------------------------------------------
🗃️ Base de datos MySQL

CREATE DATABASE IF NOT EXISTS tienda_ropa
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE tienda_ropa;

CREATE TABLE IF NOT EXISTS usuarios (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(80) NOT NULL,
  apellido VARCHAR(80) NOT NULL,
  email VARCHAR(120) NOT NULL,
  telefono VARCHAR(30) NULL,
  password_hash VARCHAR(100) NOT NULL,
  rol ENUM('cliente','admin') NOT NULL DEFAULT 'cliente',
  fecha_nacimiento DATE NULL,
  direccion TEXT NULL,
  activo TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uk_usuarios_email (email),
  UNIQUE KEY uk_usuarios_telefono (telefono)
);

--------------------------------------------------
🔐 Endpoints principales

Auth (público)
POST /api/auth/register     → Registrar nuevo usuario
POST /api/auth/login        → Iniciar sesión y obtener token
GET  /api/auth/me           → Obtener perfil autenticado

Usuarios (solo admin)
GET    /api/usuarios         → Listar todos los usuarios
GET    /api/usuarios/:id     → Obtener usuario por ID
POST   /api/usuarios         → Crear nuevo usuario
PUT    /api/usuarios/:id     → Actualizar usuario
DELETE /api/usuarios/:id     → Eliminar usuario

--------------------------------------------------
🔒 Seguridad aplicada
✅ Autenticación JWT con expiración (2h)
✅ Roles (admin / cliente) para control de acceso
✅ Contraseñas cifradas con bcryptjs
✅ Variables de entorno con dotenv
✅ Manejadores de errores y respuestas JSON
✅ .env y node_modules protegidos con .gitignore

--------------------------------------------------
🧪 Pruebas con Postman
Importa la colección:
tienda_usuarios_api.postman_collection.json

Endpoints incluidos:
- Register
- Login
- Me
- Usuarios (admin CRUD)

--------------------------------------------------
🧾 Ejemplo de respuesta (login)

{
  "token": "eyJhGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 3,
    "nombre": "Pedro",
    "apellido": "Lopez",
    "email": "pedro.lopez@example.com",
    "rol": "admin"
  }
}

--------------------------------------------------
📚 Créditos
Proyecto académico desarrollado como parte de la materia Programación Web / Gestión de Bases de Datos.
Facultad de Ingeniería, Universidad Católica de Cuenca (UCACUE).

Repositorio oficial:
https://github.com/joseeduc2005-cmd/tienda-usuarios-api
