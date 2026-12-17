const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const categorias = ['Salário', 'Alimentação', 'Transporte', 'Lazer', 'Moradia', 'Saúde', 'Educação'];

async function main() {
  await prisma.categoria.createMany({
    data: categorias.map((nome) => ({ nome })),
    skipDuplicates: true,
  });
  console.log('Categorias criadas.');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());