const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validarCadastro(req, res, next) {
  const { nome, email, senha } = req.body ?? {};
  const erros = [];

  if (typeof nome !== 'string' || nome.trim().length < 2) {
    erros.push('nome deve ter ao menos 2 caracteres');
  }
  if (typeof email !== 'string' || !EMAIL.test(email.trim())) {
    erros.push('e-mail inválido');
  }
  if (typeof senha !== 'string' || senha.length < 8) {
    erros.push('senha deve ter ao menos 8 caracteres');
  } else if (senha.length > 72) {
    erros.push('senha deve ter no máximo 72 caracteres');
  }

  if (erros.length) return res.status(400).json({ erros });

  req.dados = {
    nome: nome.trim(),
    email: email.trim().toLowerCase(),
    senha,
  };
  next();
}

function validarLogin(req, res, next) {
  const { email, senha } = req.body ?? {};

  if (typeof email !== 'string' || typeof senha !== 'string' || !email || !senha) {
    return res.status(400).json({ erro: 'Informe e-mail e senha' });
  }

  req.dados = { email: email.trim().toLowerCase(), senha };
  next();
}

module.exports = { validarCadastro, validarLogin };