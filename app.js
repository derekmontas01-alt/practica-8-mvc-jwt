require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const productoRoutes = require('./routes/productoRoutes')
const authRoutes = require('./routes/authRoutes')

const app = express()
const PORT = process.env.PORT || 3000

// Middleware para interpretar cuerpos JSON
app.use(express.json())

// Montaje de rutas de la API
app.use('/productos', productoRoutes)
app.use('/auth', authRoutes)

// Conexión a MongoDB Atlas y arranque del servidor
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conectado a MongoDB correctamente')
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`)
        })
    })
    .catch((error) => {
        console.error('Error al conectar a MongoDB:', error.message)
    })