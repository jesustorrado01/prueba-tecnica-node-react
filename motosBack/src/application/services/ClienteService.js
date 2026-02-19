const clienteRepository = require('../../infrastructure/ClienteRepository');
const ClienteDTO = require('../DTOs/ClienteDTO');

class ClienteService {
  async getClientes(searchQuery) {
    const clientes = await clienteRepository.getAll(searchQuery);
    return clientes.map(cliente => new ClienteDTO(cliente));
  }

  async getClienteById(id) {
    const cliente = await clienteRepository.getById(id);
    if (!cliente) {
      throw new Error('Cliente no encontrado');
    }
    return new ClienteDTO(cliente);
  }

  async createCliente(clienteData) {
    const nuevoCliente = await clienteRepository.create(clienteData);
    return new ClienteDTO(nuevoCliente);
  }
}

module.exports = new ClienteService();
