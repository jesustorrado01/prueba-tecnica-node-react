require('dotenv').config();
const express = require('express');
const cors = require('cors');

const { sequelize } = require('./src/domain');
const motoRoutes = require('./src/api/routes/motoRoutes');
const clienteRoutes = require('./src/api/routes/clienteRoutes');
const workOrderRoutes = require('./src/api/routes/workOrderRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/bikes', motoRoutes);
app.use('/api/clients', clienteRoutes);
app.use('/api/work-orders', workOrderRoutes);

const PORT = process.env.PORT || 3000;

sequelize.sync()
  .then(() => {
    console.log('Conexión a la base de datos establecida con éxito.');
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en el puerto ${PORT}`);
    });
  })
  .catch(err => {
    console.error('No se pudo conectar a la base de datos:', err);
  });