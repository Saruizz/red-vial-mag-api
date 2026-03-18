const jwt = require('jsonwebtoken');
const { Usuario } = require('../models');

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.header('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No se detectó un token de autenticación válido.' });
    }

    const token = authHeader.replace('Bearer ', '');
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secretKeyMagdalenaDev');

    // Verificar correspondencia de usuario
    const usuario = await Usuario.findByPk(decoded.id);
    if (!usuario) {
      return res.status(401).json({ message: 'El usuario autenticado no existe en la BD.' });
    }

    // RNF-05: Validación Single Session Invalidation
    if (usuario.token_sesion !== token) {
      return res.status(401).json({
        message:
          'Sesión caducada. Se ha detectado un inicio de sesión desde otro dispositivo u otra sesión interactiva.',
      });
    }

    req.user = usuario;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res
        .status(401)
        .json({ message: 'El token ha expirado. Por favor, vuelva a iniciar sesión.' });
    }
    return res
      .status(401)
      .json({ message: 'No autorizado / Token Inválido', error: error.message });
  }
};

module.exports = authMiddleware;
