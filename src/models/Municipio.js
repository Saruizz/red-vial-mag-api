const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Municipio = sequelize.define(
  'Municipio',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    subregion: {
      type: DataTypes.STRING(50),
    },
  },
  {
    tableName: 'municipios',
    timestamps: false,
  }
);

module.exports = Municipio;
