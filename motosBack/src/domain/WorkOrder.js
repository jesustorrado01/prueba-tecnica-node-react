const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const WorkOrder = sequelize.define('WorkOrder', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    motoId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    entryDate: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    faultDescription: {
      type: DataTypes.STRING(300),
      allowNull: false
    },
    status: {
      type: DataTypes.TINYINT,
      allowNull: false
    },
    total: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    tableName: 'workorder',
    timestamps: false
  });

  return WorkOrder;
};
