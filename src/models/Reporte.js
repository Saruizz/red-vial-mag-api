const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Reporte = sequelize.define(
  'Reporte',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    radicado_unico: {
      type: DataTypes.STRING(25),
      unique: true,
      allowNull: false,
    },
    latitud: {
      type: DataTypes.DECIMAL(10, 8),
    },
    longitud: {
      type: DataTypes.DECIMAL(11, 8),
    },
    foto_url: {
      type: DataTypes.TEXT,
    },
    estado: {
      type: DataTypes.STRING(30),
      defaultValue: 'Pendiente',
    },
    auditoria_json: {
      type: DataTypes.JSONB,
      defaultValue: [],
    },
  },
  {
    tableName: 'reportes',
    timestamps: false,
  }
);

module.exports = Reporte;
