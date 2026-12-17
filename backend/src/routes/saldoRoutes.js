const { Router } = require('express');
const controller = require('../controllers/saldoController');

const router = Router();

router.get('/', controller.obter);

module.exports = router;