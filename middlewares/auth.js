const jwt = require('jsonwebtoken')

// Middleware para verificar el token JWT en rutas protegidas
const verificarToken = (req, res, next) => {
    const encabezado = req.headers.authorization

    // Valida que exista el encabezado Authorization con formato "Bearer <token>"
    if (!encabezado || !encabezado.startsWith('Bearer ')) {
        return res.status(401).json({
            mensaje: 'Acceso denegado: falta el token de autenticación'
        })
    }

    const token = encabezado.split(' ')[1]

    if (!token) {
        return res.status(401).json({
            mensaje: 'Acceso denegado: formato de token inválido'
        })
    }

    try {
        // Verifica la firma y expiración del token usando la clave del archivo .env
        const decodificado = jwt.verify(token, process.env.JWT_SECRET)
        req.usuario = decodificado
        next()
    } catch (error) {
        return res.status(401).json({
            mensaje: 'Token inválido o expirado'
        })
    }
}

module.exports = verificarToken