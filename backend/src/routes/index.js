const { Router } = require('express');
const autenticar = require('../middlewares/autenticar');

const router = Router();

router.use('/auth', require('./authRoutes'));


router.use(autenticar);

router.use('/transacoes', require('./transacaoRoutes'));
router.use('/categorias', require('./categoriaRoutes'));
router.use('/saldo', require('./saldoRoutes'));
router.use('/resumo', require('./resumoRoutes'));

module.exports = router;