# 📰 PROYECTO: BLOG DE NOTICIAS FULL STACK

## 🚀 FUNCIONALIDADES PRINCIPALES

### 👤 Usuarios
* Registro de usuario.
* Inicio de sesión con autenticación JWT.
* Almacenamiento de token en localStorage.

### 📄 Noticias
* Creación y visualización de noticias.
* Detalle individual de cada noticia.
* Carga de imagen mediante URL.
* Datos: Categoría, autor y fecha de publicación.

### 💬 Comentarios e Interacción
* Creación de comentarios (solo usuarios autenticados).
* Listado de comentarios por noticia.
* Reacciones: Like y dislike (un voto por usuario).
* Visualización de totales y usuarios que dieron like.

---

## 🛠️ REQUISITOS PREVIOS

* Node.js
* npm
* PostgreSQL
* pgAdmin o cliente SQL

---

## ⚙️ INSTALACIÓN Y EJECUCIÓN

1. Clonar el repositorio:
   git clone <URL_DEL_REPOSITORIO>

2. Configurar Base de Datos:
   Crea la DB "blog_noticias" y ejecuta tu script SQL.

3. Variables de Entorno (Crear archivo .env en carpeta backend):
   DB_USER=tu_usuario
   DB_HOST=localhost
   DB_NAME=blog_noticias
   DB_PASSWORD=tu_password
   DB_PORT=5432
   JWT_SECRET=tu_clave_secreta
   PORT=3000

4. Backend:
   cd backend
   npm install
   npm run dev (Corre en puerto 3000)

5. Frontend:
   cd frontend
   npm install
   npm run dev (Corre en puerto 5173)

---

## 🛣️ ENDPOINTS PRINCIPALES

* POST /api/auth/register -> Registrar usuario
* POST /api/auth/login -> Iniciar sesión
* GET /api/noticias -> Obtener todas las noticias
* POST /api/noticias -> Crear noticia (con token)
* POST /api/comentarios -> Crear comentario (con token)
* POST /api/likes -> Registrar reacción (con token)

---

## 👨‍💻 AUTOR
Rodrigo Valderrama Troncoso
Desarrollador Full Stack

* GitHub: [Tu enlace]
* LinkedIn: [Tu enlace]# 📰 PROYECTO: BLOG DE NOTICIAS FULL STACK

## 🚀 FUNCIONALIDADES PRINCIPALES

### 👤 Usuarios
* Registro de usuario.
* Inicio de sesión con autenticación JWT.
* Almacenamiento de token en localStorage.

### 📄 Noticias
* Creación y visualización de noticias.
* Detalle individual de cada noticia.
* Carga de imagen mediante URL.
* Datos: Categoría, autor y fecha de publicación.

### 💬 Comentarios e Interacción
* Creación de comentarios (solo usuarios autenticados).
* Listado de comentarios por noticia.
* Reacciones: Like y dislike (un voto por usuario).
* Visualización de totales y usuarios que dieron like.

---

## 🛠️ REQUISITOS PREVIOS

* Node.js
* npm
* PostgreSQL
* pgAdmin o cliente SQL

---

## ⚙️ INSTALACIÓN Y EJECUCIÓN

1. Clonar el repositorio:
   git clone <URL_DEL_REPOSITORIO>

2. Configurar Base de Datos:
   Crea la DB "blog_noticias" y ejecuta tu script SQL.

3. Variables de Entorno (Crear archivo .env en carpeta backend):
   DB_USER=tu_usuario
   DB_HOST=localhost
   DB_NAME=blog_noticias
   DB_PASSWORD=tu_password
   DB_PORT=5432
   JWT_SECRET=tu_clave_secreta
   PORT=3000

4. Backend:
   cd backend
   npm install
   npm run dev (Corre en puerto 3000)

5. Frontend:
   cd frontend
   npm install
   npm run dev (Corre en puerto 5173)

---

## 🛣️ ENDPOINTS PRINCIPALES

* POST /api/auth/register -> Registrar usuario
* POST /api/auth/login -> Iniciar sesión
* GET /api/noticias -> Obtener todas las noticias
* POST /api/noticias -> Crear noticia (con token)
* POST /api/comentarios -> Crear comentario (con token)
* POST /api/likes -> Registrar reacción (con token)

---

## 👨‍💻 AUTOR
Rodrigo Valderrama Troncoso
Desarrollador Full Stack

* GitHub: https://github.com/rodri-fullstack/Certificaci-n-final-Talento-Digital
* LinkedIn: https://www.linkedin.com/in/rodri-fullstack/