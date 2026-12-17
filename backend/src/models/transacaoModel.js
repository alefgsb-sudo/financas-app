const prisma = require('../db');

const include = { categoria: true };

function intervalo(mes) {
  const [ano, m] = mes.split('-').map(Number);
  return {
    gte: new Date(Date.UTC(ano, m - 1, 1)),
    lt: new Date(Date.UTC(ano, m, 1)),
  };
}

function filtro(usuarioId, mes) {
  return mes ? { usuarioId, data: intervalo(mes) } : { usuarioId };
}

module.exports = {
  listar(usuarioId, mes) {
    return prisma.transacao.findMany({
      where: filtro(usuarioId, mes),
      include,
      orderBy: [{ data: 'desc' }, { id: 'desc' }],
    });
  },

  criar(usuarioId, dados) {
    return prisma.transacao.create({ data: { ...dados, usuarioId }, include });
  },

  atualizar(usuarioId, id, dados) {
    return prisma.transacao.update({ where: { id, usuarioId }, data: dados, include });
  },

  remover(usuarioId, id) {
    return prisma.transacao.delete({ where: { id, usuarioId } });
  },

  somarPorTipo(usuarioId, mes) {
    return prisma.transacao.groupBy({
      by: ['tipo'],
      where: filtro(usuarioId, mes),
      _sum: { valor: true },
    });
  },

  somarPorCategoria(usuarioId, mes) {
    return prisma.transacao.groupBy({
      by: ['categoriaId', 'tipo'],
      where: filtro(usuarioId, mes),
      _sum: { valor: true },
    });
  },
};