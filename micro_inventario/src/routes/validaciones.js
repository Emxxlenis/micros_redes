const express = require('express');
const router = express.Router();
const ValidacionesController = require('../controllers/validacionesController');
const { validateVerificarStock, validatePrepararReceta } = require('../middleware/validation');

router.get('/recetas-disponibles', ValidacionesController.getRecetasDisponibles);
router.post('/stock-suficiente', validateVerificarStock, ValidacionesController.verificarStockSuficiente);
router.post('/preparar-receta', validatePrepararReceta, ValidacionesController.prepararReceta);
router.get('/alertas-stock', ValidacionesController.getAlertasStock);

module.exports = router;