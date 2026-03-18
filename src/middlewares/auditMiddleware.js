const { LogAuditoria } = require('../models');

/**
 * Middleware para registrar auditoría de eventos mutacionales en la API usando JSONB.
 */
const auditMiddleware = async (req, res, next) => {
  // Solo se auditan modificaciones de estado. Los GET se consideran lecturas y no obligatoriamente trazables.
  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
    // Interceptamos la finalización de la respuesta HTTP
    const originalSend = res.send;
    res.send = function (data) {
      res.send = originalSend; // restaurar funcionalidad

      // Si el request finalizó correctamente para el cliente
      if (res.statusCode >= 200 && res.statusCode < 300) {
        try {
          const pathSegments = req.originalUrl.split('?')[0].split('/');
          const modulo = pathSegments[2] || 'general'; // ej: /api/reportes/...

          // Genera el log en segundo plano para no bloquear el request cycle
          LogAuditoria.create({
            usuario_id: req.user ? req.user.id : null,
            accion: req.method,
            entidad: modulo,
            entidad_id: req.params.id ? parseInt(req.params.id) : null,
            detalles_json: req.body, // Payload guardado en JSONB
          }).catch((dbErr) => console.error('Error BD durante logs:', dbErr));
        } catch (error) {
          console.error('Excepción en Middleware de auditoría:', error);
        }
      }
      return res.send(data);
    };
  }
  next();
};

module.exports = auditMiddleware;
