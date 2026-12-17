const Categoria = require('../models/categoriaModel');

exports.listar = async (req, res) => {
  try {
    const categorias = await Categoria.listar();
    res.json(categorias);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: 'Erro ao buscar categorias' });
  }
};