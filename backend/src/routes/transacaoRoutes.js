const { Router } = require('express');
const controller = require('../controllers/transacaoController');
const { validarId, validarTransacao } = require('../validators/transacaoValidator');
const { validarMes } = require('../validators/mesValidator');

const router = Router();

router.get('/', controller.listar);
router.post('/', validarTransacao, controller.criar);
router.put('/:id', validarId, validarTransacao, controller.atualizar);
router.delete('/:id', validarId, controller.remover);
router.get('/', validarMes, controller.listar);
module.exports = router;