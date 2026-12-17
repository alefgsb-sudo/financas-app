const Transacao = require('../models/transacaoModel');

exports.obter = async (req, res) => {
  try {
    const grupos = await Transacao.somarPorTipo(req.usuarioId);

    const somaDe = (tipo) =>
      Number(grupos.find((g) => g.tipo === tipo)?._sum.valor ?? 0);

    const receitas = somaDe('receita');
    const despesas = somaDe('despesa');

    res.json({ receitas, despesas, saldo: receitas - despesas });
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: 'Erro ao calcular saldo' });
  }
};