const prisma = require('../db');

const include = { categoria: true };

function intervalo(mes) {
  const [ano, m] = mes.split('-').map(Number);
  return {
    gte: new Date(Date.UTC(ano, m - 1, 1)),
    lt: new Date(Date.UTC(ano, m, 1)),
  };
}

function filtroDoMes(mes) {
  return mes ? { data: intervalo(mes) } : {};
}

module.exports = {
  listar(mes) {
    return prisma.transacao.findMany({
      where: filtroDoMes(mes),
      include,
      orderBy: [{ data: 'desc' }, { id: 'desc' }],
    });
  },

  criar(dados) {
    return prisma.transacao.create({ data: dados, include });
  },

  atualizar(id, dados) {
    return prisma.transacao.update({ where: { id }, data: dados, include });
  },

  remover(id) {
    return prisma.transacao.delete({ where: { id } });
  },

  somarPorTipo(mes) {
    return prisma.transacao.groupBy({
      by: ['tipo'],
      where: filtroDoMes(mes),
      _sum: { valor: true },
    });
  },

  somarPorCategoria(mes) {
    return prisma.transacao.groupBy({
      by: ['categoriaId', 'tipo'],
      where: filtroDoMes(mes),
      _sum: { valor: true },
    });
  },
};