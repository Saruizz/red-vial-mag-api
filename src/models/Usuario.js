const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Municipio = require('./Municipio');

const Usuario = sequelize.define(
  'Usuario',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    municipio_id: {
      type: DataTypes.INTEGER,
      references: {
        model: Municipio,
        key: 'id',
      },
    },
    email: {
      type: DataTypes.STRING(100),
      unique: true,
      allowNull: false,
    },
    password_hash: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    token_sesion: {
      type: DataTypes.TEXT,
    },
  },
  {
    tableName: 'usuarios',
    timestamps: false,
  }
);

Usuario.belongsTo(Municipio, { foreignKey: 'municipio_id', as: 'municipio' });
Municipio.hasMany(Usuario, { foreignKey: 'municipio_id', as: 'usuarios' });

module.exports = Usuario;
