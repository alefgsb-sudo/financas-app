const jwt = require('jsonwebtoken');

module.exports = function autenticar(req, res, next) {
  const cabecalho = req.headers.authorization ?? '';
  const [tipo, token] = cabecalho.split(' ');

  if (tipo !== 'Bearer' || !token) {
    return res.status(401).json({ erro: 'Token não informado' });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.usuarioId = Number(payload.sub);
    next();
  } catch {
    res.status(401).json({ erro: 'Token inválido ou expirado' });
  }
};