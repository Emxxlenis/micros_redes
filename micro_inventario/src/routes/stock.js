const express = require('express');
const router = express.Router();
const StockController = require('../controllers/stockController');
const { validateStock, validateMovimiento, validateId } = require('../middleware/validation');

router.get('/', StockController.getAll);
router.get('/ingrediente/:id', validateId, StockController.getByIngrediente);
router.get('/bajo-umbral', StockController.getBajoUmbral);
router.get('/movimientos', StockController.getMovimientos);
router.get('/resumen-movimientos', StockController.getResumenMovimientos);
router.post('/', validateStock, StockController.upsert);
router.post('/entrada', validateMovimiento, StockController.registrarEntrada);
router.post('/salida', validateMovimiento, StockController.registrarSalida);

module.exports = router;