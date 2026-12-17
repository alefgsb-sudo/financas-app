const { Router } = require('express');
const controller = require('../controllers/resumoController');
const { validarMes } = require('../validators/mesValidator');

const router = Router();

router.get('/', validarMes, controller.mensal);

module.exports = router;