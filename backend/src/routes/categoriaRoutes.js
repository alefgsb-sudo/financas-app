const { Router } = require('express');
const controller = require('../controllers/categoriaController');

const router = Router();

router.get('/', controller.listar);

module.exports = router;