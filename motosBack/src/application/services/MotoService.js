const motoRepository = require('../../infrastructure/MotoRepository');
const MotoDTO = require('../DTOS/MotoDTO');

class MotoService {
  
  async getMotos(placaFilter) {
    const motos = await motoRepository.getAll(placaFilter);
    return motos.map(moto => new MotoDTO(moto));
  }

  async getMotoById(id) {
    const moto = await motoRepository.getById(id);
    if (!moto) {
      throw new Error('Moto no encontrada'); 
    }
    return new MotoDTO(moto);
  }

  async createMoto(motoData) {
    const motoExistente = await motoRepository.getByPlaca(motoData.placa);
    
    if (motoExistente) {
      throw new Error(`La placa ${motoData.placa} ya se encuentra registrada.`);
    }

    const nuevaMoto = await motoRepository.create(motoData);
    
    return new MotoDTO(nuevaMoto);
  }
}

module.exports = new MotoService();
