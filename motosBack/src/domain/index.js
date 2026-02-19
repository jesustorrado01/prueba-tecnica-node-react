const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    logging: false
  }
);

const Cliente = require('./Cliente')(sequelize);
const Moto = require('./Moto')(sequelize);
const WorkOrder = require('./WorkOrder')(sequelize);
const OrdenItems = require('./OrdenItems')(sequelize);

Cliente.hasMany(Moto, { foreignKey: 'clienteId', as: 'motos' });
Moto.belongsTo(Cliente, { foreignKey: 'clienteId', as: 'cliente' });

Moto.hasMany(WorkOrder, { foreignKey: 'motoId', as: 'workOrders' });
WorkOrder.belongsTo(Moto, { foreignKey: 'motoId', as: 'moto' });

WorkOrder.hasMany(OrdenItems, { foreignKey: 'workOrderId', as: 'items' });
OrdenItems.belongsTo(WorkOrder, { foreignKey: 'workOrderId', as: 'workOrder' });

module.exports = {
  sequelize,
  Cliente,
  Moto,
  WorkOrder,
  OrdenItems
};
