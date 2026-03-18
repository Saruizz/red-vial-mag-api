require('dotenv-safe').config({ allowEmptyValues: false });
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const morgan = require('morgan');

const { sequelize } = require('./models');
const auditMiddleware = require('./middlewares/auditMiddleware');
const logger = require('./utils/logger');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(helmet());

// Secure CORS to accept only requests from the frontend app
const corsOptions = {
  origin: process.env.FRONTEND_URL || 'http://localhost:4200', // Update this based on your env
  optionsSuccessStatus: 200, // some legacy browsers (IE11, various SmartTVs) choke on 204
};
app.use(cors(corsOptions));

app.use(express.json());
// Morgan will now log via winston streams
app.use(morgan('combined', { stream: { write: (message) => logger.info(message.trim()) } }));

// Rate Limits
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 200,
  message: 'Demasiadas solicitudes recibidas. Intente más tarde.',
});
app.use(limiter);

// Autenticación global y auditoría
app.use(auditMiddleware);

// Rutas
app.get('/api/health', (req, res) => {
  res.json({ success: true, component: 'Red Vial Magdalena Backend', status: 'OK' });
});

// End of routing -> Inject central error handler
app.use(errorHandler);

// Levantar App y Sincronizar Base de Datos
const PORT = process.env.PORT || 3000;

sequelize
  .authenticate()
  .then(() => {
    logger.info('🔗 Conexión a la BD establecida correctamente.');
    app.listen(PORT, () => {
      logger.info(`🚀 Backend inicializado. Escuchando en puerto: ${PORT}`);
    });
  })
  .catch((e) => {
    logger.error(`❌ Error gravísimo de BD: No se pudo conectar a PostgreSQL. ${e.message}`, e);
  });
