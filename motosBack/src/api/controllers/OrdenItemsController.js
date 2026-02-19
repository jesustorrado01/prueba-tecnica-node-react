const itemsService = require('../../application/services/OrdenItemsService');

class OrdenItemsController {
  async addItem(req, res) {
    try {
      const { id } = req.params;
      const itemData = req.body;
      const newItem = await itemsService.addItem(id, itemData);
      return res.status(201).json(newItem);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async deleteItem(req, res) {
    try {
      const { itemId } = req.params;
      const result = await itemsService.deleteItem(itemId);
      return res.status(200).json(result);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }
}

module.exports = new OrdenItemsController();
