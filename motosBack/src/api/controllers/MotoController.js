const motoService = require('../../application/services/MotoService');

class MotoController {
    async getMotos(req, res) {
        try {
            const { plate } = req.query;

            const motos = await motoService.getMotos(plate);
            return res.status(200).json(motos);

        } catch (err) {
            return res.status(500).json({ error: 'Error interno del servidor', message: error.message });
        }
    }

    async getMotoById(req, res) {
        try {
            const { id  } = req.params;

            const moto = await motoService.getMotoById(id);
            return res.status(200).json(moto);

        } catch (err) {
            if (error.message === 'Moto no encontrada') {
                return res.status(404).json({ error: error.message });
            }
            return res.status(500).json({ error: 'Error interno del servidor' });
        }
    }

async createMoto(req, res) {
    try {
      const motoData = req.body;
      const nuevaMoto = await motoService.createMoto(motoData);
      return res.status(201).json(nuevaMoto);

    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }
}

module.exports = new MotoController();
