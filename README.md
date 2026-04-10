# 🎸 El Bordo — Backend API

Backend desarrollado con **Node.js**, **Express** y **Mongoose** para la tienda de instrumentos musicales *El Bordo*.

---

## 🛠️ Tecnologías utilizadas

- **Node.js** — entorno de ejecución
- **Express** — framework web
- **Mongoose** — ODM para MongoDB
- **MongoDB Atlas** — base de datos en la nube
- **JWT (jsonwebtoken)** — autenticación con tokens
- **bcryptjs** — encriptación de contraseñas
- **Multer** — subida de imágenes

---

## 📁 Estructura del proyecto

```
backend/
├── src/
│   ├── models/
│   │   ├── User.js        # Modelo de usuario
│   │   ├── Product.js     # Modelo de producto
│   │   └── Order.js       # Modelo de orden
│   ├── routes/
│   │   ├── users.js       # Rutas de usuarios y login
│   │   ├── products.js    # Rutas de productos y reseñas
│   │   └── orders.js      # Rutas de órdenes
│   ├── middleware/
│   │   ├── auth.js        # Verificación de JWT y rol admin
│   │   └── upload.js      # Subida de imágenes con Multer
│   ├── index.js           # Punto de entrada del servidor
│   └── seed.js            # Script para crear usuarios iniciales
├── uploads/
│   ├── products/          # Imágenes de productos
│   └── users/             # Imágenes de usuarios
├── .gitignore
├── package.json
└── README.md
```

---

## 🚀 Guía para iniciar el proyecto desde cero

### Requisitos previos
- Tener instalado **Node.js** (versión 18 o superior)
- Tener instalado **Git**

### Paso 1 — Clonar los repositorios

Abrí una terminal y ejecutá:

```bash
# Clonar el backend
git clone https://github.com/sugaxd/el-bordo-backend.git
cd el-bordo-backend
```

En otra terminal:

```bash
# Clonar el frontend
git clone https://github.com/sugaxd/Integrador-entregaN2-bootcamp.git
cd Integrador-entregaN2-bootcamp
```

### Paso 2 — Configurar el backend

Dentro de la carpeta `el-bordo-backend`, crear un archivo llamado `.env` con el siguiente contenido (el archivo `.env` se encuentra en la carpeta de Drive del proyecto):

```
PORT=5000
MONGODB_URI=mongodb+srv://elbordo_user:TU_PASSWORD@cluster0.gvyox3x.mongodb.net/elbordo?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=elbordo_jwt_secret_clave_muy_segura_2024
```

### Paso 3 — Instalar dependencias del backend

```bash
npm install
```

### Paso 4 — Crear usuarios iniciales en la base de datos

```bash
node src/seed.js
```

Deberías ver:
```
Conectado a MongoDB Atlas
✅ Usuario creado: admin@admin.com (admin)
✅ Usuario creado: cliente@cliente.com (client)
🎉 Seed completado!
```

### Paso 5 — Iniciar el backend

```bash
npm run dev
```

Deberías ver:
```
Conectado a MongoDB Atlas
Servidor corriendo en puerto 5000
```

### Paso 6 — Instalar dependencias del frontend

En la terminal del frontend:

```bash
npm install
```

### Paso 7 — Iniciar el frontend

```bash
npm start
```

Se abre automáticamente en `http://localhost:3000`

Si no se abre solo, escribí manualmente en el navegador: `http://localhost:3000`

---

## 🔗 Endpoints disponibles

### Autenticación

| Método | Ruta | Descripción | Auth |
|--------|------|-------------|------|
| POST | `/api/users/login` | Iniciar sesión | ❌ |

### Usuarios — `/api/users`

| Método | Ruta | Descripción | Auth |
|--------|------|-------------|------|
| GET | `/api/users` | Obtener todos los usuarios | Admin |
| GET | `/api/users/:id` | Obtener usuario por ID | Admin |
| POST | `/api/users` | Crear usuario | ❌ |
| PUT | `/api/users/:id` | Actualizar usuario | Token |
| DELETE | `/api/users/:id` | Eliminar usuario | Admin |

### Productos — `/api/products`

| Método | Ruta | Descripción | Auth |
|--------|------|-------------|------|
| GET | `/api/products` | Obtener todos los productos | ❌ |
| GET | `/api/products/:id` | Obtener producto por ID | ❌ |
| POST | `/api/products` | Crear producto | Admin |
| PUT | `/api/products/:id` | Actualizar producto | Admin |
| DELETE | `/api/products/:id` | Eliminar producto | Admin |
| POST | `/api/products/:id/reviews` | Agregar reseña | Token |

### Órdenes — `/api/orders`

| Método | Ruta | Descripción | Auth |
|--------|------|-------------|------|
| GET | `/api/orders` | Obtener órdenes | Token |
| POST | `/api/orders` | Crear orden | Token |

---

## 📦 Funcionalidades del modelo de Producto

- **Imágenes múltiples** — imagen principal + hasta 5 adicionales
- **Stock** — control de inventario con alertas visuales
- **Precio original** — precio tachado para mostrar descuentos
- **Destacados** — secciones "Nuevo ingreso" y "Oferta" (máx. 5 por sección)
- **Reseñas** — sistema de calificación de 1 a 5 estrellas por usuario

---

## 👥 Usuarios de prueba para corrección

```
ADMIN
  Email:    admin@admin.com
  Password: 1234
  Rol:      admin

CLIENTE
  Email:    cliente@cliente.com
  Password: 1234
  Rol:      client
```

---

## 👨‍💻 Desarrollado por

**Agustín Bazán** — Proyecto Integrador Final
Carrera: Desarrollo Web Full Stack — EIT
