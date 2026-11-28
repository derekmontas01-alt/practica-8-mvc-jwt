const express = require('express')
const router = express.Router()
const verificarToken = require('../middlewares/auth')
const {
    obtenerProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} = require('../controllers/productoController')

// Rutas públicas de consulta
router.get('/', obtenerProductos)
router.get('/:id', obtenerProducto)

// Rutas protegidas que modifican datos (requieren token JWT válido)
router.post('/', verificarToken, crearProducto)
router.put('/:id', verificarToken, actualizarProducto)
router.delete('/:id', verificarToken, eliminarProducto)

module.exports = router