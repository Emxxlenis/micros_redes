const express = require('express');
const router = express.Router();
const RecetasController = require('../controllers/recetasController');
const { validateReceta, validateId } = require('../middleware/validation');

router.get('/', RecetasController.getAll);
router.get('/:id', validateId, RecetasController.getById);
router.get('/:id/costo', validateId, RecetasController.getCosto);
router.post('/', validateReceta, RecetasController.create);
router.put('/:id', validateId, validateReceta, RecetasController.update);
router.delete('/:id', validateId, RecetasController.delete);

module.exports = router;