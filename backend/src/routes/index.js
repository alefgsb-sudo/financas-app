const { Router } = require('express');

const router = Router();

router.use('/transacoes', require('./transacaoRoutes'));
router.use('/categorias', require('./categoriaRoutes'));
router.use('/saldo', require('./saldoRoutes'));
router.use('/resumo', require('./resumoRoutes'));

module.exports = router;