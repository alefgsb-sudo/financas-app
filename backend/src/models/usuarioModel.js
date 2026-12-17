const prisma = require('../db');

module.exports = {
  buscarPorEmail(email) {
    return prisma.usuario.findUnique({ where: { email } });
  },

  buscarPorId(id) {
    return prisma.usuario.findUnique({ where: { id } });
  },

  criar({ nome, email, senhaHash }) {
    return prisma.usuario.create({ data: { nome, email, senhaHash } });
  },
};