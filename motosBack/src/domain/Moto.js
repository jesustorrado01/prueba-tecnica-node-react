const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Moto = sequelize.define('Moto', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    placa: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true 
    },
    brand: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    model: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    cylinder: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    clienteId: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    tableName: 'moto',
    timestamps: false
  });

  return Moto;
};
