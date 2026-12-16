const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  await prisma.categoria.createMany({
    data: [
      { nome: 'Salário' },
      { nome: 'Alimentação' },
      { nome: 'Transporte' },
      { nome: 'Lazer' },
    ],
    skipDuplicates: true,
  });

  const salario = await prisma.categoria.findUnique({ where: { nome: 'Salário' } });
  const alimentacao = await prisma.categoria.findUnique({ where: { nome: 'Alimentação' } });

  await prisma.transacao.createMany({
    data: [
      { descricao: 'Salário', valor: 3000, tipo: 'receita', categoriaId: salario.id },
      { descricao: 'Mercado', valor: 250, tipo: 'despesa', categoriaId: alimentacao.id },
    ],
  });
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());