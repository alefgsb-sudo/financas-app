const Transacao = require('../models/transacaoModel');
const View = require('../views/transacaoView');

exports.listar = async (req, res) => {
  try {
    const transacoes = await Transacao.listar(req.usuarioId, req.mes);
    res.json(View.formatarLista(transacoes));
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: 'Erro ao buscar transações' });
  }
};

exports.criar = async (req, res) => {
  try {
    const criada = await Transacao.criar(req.usuarioId, req.dados);
    res.status(201).json(View.formatar(criada));
  } catch (erro) {
    if (erro.code === 'P2003') {
      return res.status(400).json({ erro: 'Categoria não existe' });
    }
    console.error(erro);
    res.status(500).json({ erro: 'Erro ao criar transação' });
  }
};

exports.atualizar = async (req, res) => {
  try {
    const atualizada = await Transacao.atualizar(req.usuarioId, req.id, req.dados);
    res.json(View.formatar(atualizada));
  } catch (erro) {
    if (erro.code === 'P2025') {
      return res.status(404).json({ erro: 'Transação não encontrada' });
    }
    if (erro.code === 'P2003') {
      return res.status(400).json({ erro: 'Categoria não existe' });
    }
    console.error(erro);
    res.status(500).json({ erro: 'Erro ao atualizar transação' });
  }
};

exports.remover = async (req, res) => {
  try {
    await Transacao.remover(req.usuarioId, req.id);
    res.status(204).send();
  } catch (erro) {
    if (erro.code === 'P2025') {
      return res.status(404).json({ erro: 'Transação não encontrada' });
    }
    console.error(erro);
    res.status(500).json({ erro: 'Erro ao apagar transação' });
  }
};