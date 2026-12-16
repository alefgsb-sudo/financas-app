require('dotenv').config();
const express = require('express');
const cors = require('cors');
const prisma = require('./prisma');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ mensagem: 'API de finanças pessoais funcionando!' });
});



app.get('/transacoes', async (req, res) => {
  try {
    const transacoes = await prisma.transacao.findMany({
      include: { categoria: true },
      orderBy: [{ data: 'desc' }, { id: 'desc' }],
    });

    res.json(
      transacoes.map((t) => ({
        id: t.id,
        descricao: t.descricao,
        valor: Number(t.valor),
        tipo: t.tipo,
        data: t.data,
        categoria: t.categoria ? t.categoria.nome : null,
      }))
    );
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: 'Erro ao buscar transações' });
  }
});

app.get('/saldo', async (req, res) => {
  try {
    const grupos = await prisma.transacao.groupBy({
      by: ['tipo'],
      _sum: { valor: true },
    });

    const somaDe = (tipo) =>
      Number(grupos.find((g) => g.tipo === tipo)?._sum.valor ?? 0);

    const receitas = somaDe('receita');
    const despesas = somaDe('despesa');

    res.json({ receitas, despesas, saldo: receitas - despesas });
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: 'Erro ao calcular saldo' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});