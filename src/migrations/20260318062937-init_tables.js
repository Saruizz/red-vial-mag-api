'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('municipios', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      nombre: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      subregion: {
        type: Sequelize.STRING(50),
      },
    });

    await queryInterface.createTable('usuarios', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      municipio_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'municipios',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      email: {
        type: Sequelize.STRING(100),
        unique: true,
        allowNull: false,
      },
      password_hash: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      token_sesion: {
        type: Sequelize.TEXT,
      },
    });

    await queryInterface.createTable('reportes', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      radicado_unico: {
        type: Sequelize.STRING(25),
        unique: true,
        allowNull: false,
      },
      latitud: {
        type: Sequelize.DECIMAL(10, 8),
      },
      longitud: {
        type: Sequelize.DECIMAL(11, 8),
      },
      foto_url: {
        type: Sequelize.TEXT,
      },
      estado: {
        type: Sequelize.STRING(30),
        defaultValue: 'Pendiente',
      },
      auditoria_json: {
        type: Sequelize.JSONB,
        defaultValue: [],
      },
    });

    await queryInterface.createTable('logs_auditoria', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      usuario_id: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      accion: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      entidad: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      entidad_id: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      detalles_json: {
        type: Sequelize.JSONB,
        allowNull: false,
      },
      fecha: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('logs_auditoria');
    await queryInterface.dropTable('reportes');
    await queryInterface.dropTable('usuarios');
    await queryInterface.dropTable('municipios');
  },
};
