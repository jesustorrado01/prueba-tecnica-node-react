const clienteService = require('../../application/services/ClienteService');

class ClienteController {
  async getClientes(req, res) {
    try {
      const { search } = req.query; 
      const clientes = await clienteService.getClientes(search);
      return res.status(200).json(clientes);
    } catch (error) {
      return res.status(500).json({ error: 'Error interno del servidor', message: error.message });
    }
  }

  async getClienteById(req, res) {
    try {
      const { id } = req.params;
      const cliente = await clienteService.getClienteById(id);
      return res.status(200).json(cliente);
    } catch (error) {
      if (error.message === 'Cliente no encontrado') {
        return res.status(404).json({ error: error.message });
      }
      return res.status(500).json({ error: 'Error interno del servidor' });
    }
  }

  async createCliente(req, res) {
    try {
      const clienteData = req.body;
      const nuevoCliente = await clienteService.createCliente(clienteData);
      return res.status(201).json(nuevoCliente);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }
}

module.exports = new ClienteController();