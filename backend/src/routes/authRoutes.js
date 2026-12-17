const { Router } = require('express');
const controller = require('../controllers/authController');
const autenticar = require('../middlewares/autenticar');
const { validarCadastro, validarLogin } = require('../validators/authValidator');

const router = Router();

router.post('/cadastro', validarCadastro, controller.cadastrar);
router.post('/login', validarLogin, controller.entrar);
router.get('/eu', autenticar, controller.perfil);

module.exports = router;