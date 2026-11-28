const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Usuario = require('../models/Usuario')

// POST /auth/registro - Registrar un usuario nuevo con contraseña encriptada
const registrarUsuario = async (req, res) => {
    try {
        const { nombre, email, password } = req.body

        // Validar que los tres campos obligatorios existan y sean texto válido
        if (
            typeof nombre !== 'string' ||
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            !nombre.trim() ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                mensaje: 'Los campos nombre, email y password son obligatorios'
            })
        }

        const emailNormalizado = email.trim().toLowerCase()

        // Verificar si ya existe un usuario registrado con ese correo
        const usuarioExistente = await Usuario.findOne({ email: emailNormalizado })
        if (usuarioExistente) {
            return res.status(409).json({
                mensaje: 'Ya existe un usuario registrado con ese email'
            })
        }

        // Encriptar la contraseña antes de guardarla en MongoDB
        const passwordEncriptada = await bcrypt.hash(password, 10)

        const usuarioCreado = await Usuario.create({
            nombre: nombre.trim(),
            email: emailNormalizado,
            password: passwordEncriptada
        })

        // Devolver 201 con los datos del usuario sin incluir la contraseña
        res.status(201).json({
            mensaje: 'Usuario registrado',
            usuario: {
                _id: usuarioCreado._id,
                nombre: usuarioCreado.nombre,
                email: usuarioCreado.email
            }
        })
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                mensaje: 'Ya existe un usuario registrado con ese email'
            })
        }
        if (error.name === 'ValidationError') {
            return res.status(400).json({ mensaje: error.message })
        }
        res.status(500).json({ mensaje: 'Error al registrar el usuario' })
    }
}

// POST /auth/login - Verificar credenciales y generar token JWT
const iniciarSesion = async (req, res) => {
    try {
        const { email, password } = req.body

        // Validar que lleguen email y password
        if (
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                mensaje: 'Los campos email y password son obligatorios'
            })
        }

        const emailNormalizado = email.trim().toLowerCase()
        const usuario = await Usuario.findOne({ email: emailNormalizado })

        // Responder 401 con el mismo mensaje si el correo no existe o la contraseña falla
        if (!usuario) {
            return res.status(401).json({ mensaje: 'Credenciales invalidas' })
        }

        const passwordCorrecta = await bcrypt.compare(password, usuario.password)
        if (!passwordCorrecta) {
            return res.status(401).json({ mensaje: 'Credenciales invalidas' })
        }

        // Firmar el token JWT con el id del usuario y expiración de 1 hora
        const token = jwt.sign(
            { id: usuario._id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        )

        // Responder 200 con el token y los datos del usuario sin contraseña
        res.status(200).json({
            mensaje: 'Login exitoso',
            token,
            usuario: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email
            }
        })
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al iniciar sesion' })
    }
}

module.exports = {
    registrarUsuario,
    iniciarSesion
}