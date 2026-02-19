class ClienteDTO {
  constructor(cliente) {
    this.id = cliente.id;
    this.name = cliente.name;
    this.phone = cliente.phone;
    this.email = cliente.email || null;
  }
}

module.exports = ClienteDTO;
