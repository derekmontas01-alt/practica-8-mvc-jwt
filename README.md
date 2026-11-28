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
