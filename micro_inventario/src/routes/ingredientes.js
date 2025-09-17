const express = require('express');
const router = express.Router();
const IngredientesController = require('../controllers/ingredientesController');
const { validateIngrediente, validateId } = require('../middleware/validation');

router.get('/', IngredientesController.getAll);
router.get('/:id', validateId, IngredientesController.getById);
router.post('/', validateIngrediente, IngredientesController.create);
router.put('/:id', validateId, validateIngrediente, IngredientesController.update);
router.delete('/:id', validateId, IngredientesController.delete);

module.exports = router;