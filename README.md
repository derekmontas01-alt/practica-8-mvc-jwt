# Práctica 8 - Arquitectura MVC y autenticación con JWT

API REST de productos desarrollada con Node.js, Express, MongoDB (Mongoose), `bcryptjs` y `jsonwebtoken`, organizada bajo el patrón MVC con rutas protegidas mediante JWT.

## Estructura del proyecto

- `app.js`: configuración de Express, conexión a MongoDB y montaje de rutas.
- `models/`: esquemas `Producto.js` y `Usuario.js`.
- `controllers/`: lógica de negocio (`productoController.js` y `authController.js`).
- `routes/`: definición de endpoints (`productoRoutes.js` y `authRoutes.js`).
- `middlewares/`: validación de tokens JWT (`auth.js`).

## Cómo ejecutar

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Crear un archivo `.env` en la raíz con las variables:
   ```env
   PORT=3000
   MONGODB_URI=tu_cadena_de_conexion_mongodb
   JWT_SECRET=tu_clave_secreta_jwt
   ```
3. Iniciar el servidor:
   ```bash
   npm run dev
   ```

El servidor corre en `http://localhost:3000`.

## Endpoints

| Método | Ruta | Acceso | Descripción |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/registro` | Público | Registrar usuario con contraseña encriptada |
| `POST` | `/auth/login` | Público | Iniciar sesión y obtener token JWT |
| `GET` | `/productos` | Público | Listar todos los productos |
| `GET` | `/productos/:id` | Público | Obtener un producto por su `_id` |
| `POST` | `/productos` | Protegido (JWT) | Crear un nuevo producto |
| `PUT` | `/productos/:id` | Protegido (JWT) | Actualizar un producto existente |
| `DELETE` | `/productos/:id` | Protegido (JWT) | Eliminar un producto por su `_id` |
