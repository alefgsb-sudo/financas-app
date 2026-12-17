function validarMes(req, res, next) {
  const { mes } = req.query;

  if (mes === undefined) {
    return next();
  }

  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(mes)) {
    return res.status(400).json({ erro: 'mes inválido (use AAAA-MM, ex: 2026-12)' });
  }

  req.mes = mes;
  next();
}

module.exports = { validarMes };