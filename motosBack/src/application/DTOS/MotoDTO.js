class MotoDTO {
  constructor(moto) {
    this.id = moto.id;
    this.placa = moto.placa;
    this.marca = moto.brand; 
    this.modelo = moto.model;
    this.cilindraje = moto.cylinder;
    this.clienteId = moto.clienteId;
    
    if (moto.cliente) {
      this.cliente = {
        id: moto.cliente.id,
        nombre: moto.cliente.name,
        telefono: moto.cliente.phone
      };
    }
  }
}

module.exports = MotoDTO;
