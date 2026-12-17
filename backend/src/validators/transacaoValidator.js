function validarId(req, res, next) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ erro: 'id inválido' });
  }
  req.id = id;
  next();
}

function validarTransacao(req, res, next) {
  const { descricao, valor, tipo, data, categoriaId } = req.body;
  const erros = [];

  if (typeof descricao !== 'string' || !descricao.trim()) {
    erros.push('descricao é obrigatória');
  }

  const valorNum = Number(valor);
  if (!Number.isFinite(valorNum) || valorNum <= 0) {
    erros.push('valor deve ser um número maior que zero');
  }

  if (!['receita', 'despesa'].includes(tipo)) {
    erros.push("tipo deve ser 'receita' ou 'despesa'");
  }

  let dataObj = new Date();
  if (data) {
    dataObj = new Date(data);
    if (Number.isNaN(dataObj.getTime())) {
      erros.push('data inválida (use AAAA-MM-DD)');
    }
  }

  if (categoriaId != null && !Number.isInteger(categoriaId)) {
    erros.push('categoriaId deve ser um número inteiro');
  }

  if (erros.length) {
    return res.status(400).json({ erros });
  }

  req.dados = {
    descricao: descricao.trim(),
    valor: valorNum,
    tipo,
    data: dataObj,
    categoriaId: categoriaId ?? null,
  };
  next();
}

module.exports = { validarId, validarTransacao };