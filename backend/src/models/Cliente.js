const { DataTypes } = require('sequelize');
const sequelize = require('../config/base_datos');
const Usuario = require('./Usuario');

const Cliente = sequelize.define('Cliente', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING(191),
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,
    },
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  company: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: 'active',
  }
}, {
  timestamps: true,
  paranoid: true,
});

// Relaciones
Usuario.hasMany(Cliente, { foreignKey: 'usuarioId', as: 'clientes' });
Cliente.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'usuario' });

module.exports = Cliente;
