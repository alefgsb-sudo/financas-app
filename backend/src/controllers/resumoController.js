const Transacao = require('../models/transacaoModel');
const Categoria = require('../models/categoriaModel');

function mesAtual() {
  return new Date().toISOString().slice(0, 7);
}

exports.mensal = async (req, res) => {
  try {
    const mes = req.mes ?? mesAtual();

    const [porTipo, porCategoria, categorias] = await Promise.all([
      Transacao.somarPorTipo(req.usuarioId, mes),
      Transacao.somarPorCategoria(req.usuarioId, mes),
      Categoria.listar(),
    ]);

    const somaDe = (tipo) =>
      Number(porTipo.find((g) => g.tipo === tipo)?._sum.valor ?? 0);

    const receitas = somaDe('receita');
    const despesas = somaDe('despesa');

    const nomes = new Map(categorias.map((c) => [c.id, c.nome]));

    const categoriasResumo = porCategoria
      .map((g) => ({
        categoria: nomes.get(g.categoriaId) ?? 'Sem categoria',
        tipo: g.tipo,
        total: Number(g._sum.valor ?? 0),
      }))
      .sort((a, b) => b.total - a.total);

    res.json({
      mes,
      receitas,
      despesas,
      saldo: receitas - despesas,
      porCategoria: categoriasResumo,
    });
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: 'Erro ao gerar resumo' });
  }
};