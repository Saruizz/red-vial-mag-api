const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const LogAuditoria = sequelize.define(
  'LogAuditoria',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    usuario_id: {
      type: DataTypes.INTEGER,
      allowNull: true, // Null = acción del sistema o usuario anónimo
    },
    accion: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    entidad: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    entidad_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    detalles_json: {
      type: DataTypes.JSONB,
      allowNull: false,
    },
    fecha: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: 'logs_auditoria',
    timestamps: false,
  }
);

module.exports = LogAuditoria;
