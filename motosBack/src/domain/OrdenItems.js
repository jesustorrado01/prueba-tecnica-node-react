const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const OrdenItems = sequelize.define('OrdenItems', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    workOrderId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    type: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        isIn: [['Mano de obra', 'Respuesto', 'MANO_OBRA', 'REPUESTO']]
      }
    },
    description: {
      type: DataTypes.STRING(300),
      allowNull: false
    },
    count: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1
      }
    },
    unitValue: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 0
      }
    }
  }, {
    tableName: 'ordenitems',
    timestamps: false
  });

  return OrdenItems;
};
