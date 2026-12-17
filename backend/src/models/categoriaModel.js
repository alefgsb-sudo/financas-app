const prisma = require('../db');

module.exports = {
  listar() {
    return prisma.categoria.findMany({ orderBy: { nome: 'asc' } });
  },
};