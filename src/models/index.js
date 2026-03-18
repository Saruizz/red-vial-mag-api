const sequelize = require('../config/database');
const Municipio = require('./Municipio');
const Usuario = require('./Usuario');
const Reporte = require('./Reporte');
const LogAuditoria = require('./LogAuditoria');

// Association setups
// Note: Some associations are defined in individual files like Usuario.js
// Export everything together here

module.exports = {
  sequelize,
  Municipio,
  Usuario,
  Reporte,
  LogAuditoria,
};
