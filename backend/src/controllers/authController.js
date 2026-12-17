const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/usuarioModel');

function gerarToken(usuario) {
  return jwt.sign({ sub: String(usuario.id) }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
}

function publico(usuario) {
  return { id: usuario.id, nome: usuario.nome, email: usuario.email };
}

exports.cadastrar = async (req, res) => {
  try {
    const { nome, email, senha } = req.dados;
    const senhaHash = await bcrypt.hash(senha, 10);
    const usuario = await Usuario.criar({ nome, email, senhaHash });

    res.status(201).json({ token: gerarToken(usuario), usuario: publico(usuario) });
  } catch (erro) {
    if (erro.code === 'P2002') {
      return res.status(409).json({ erro: 'E-mail já cadastrado' });
    }
    console.error(erro);
    res.status(500).json({ erro: 'Erro ao cadastrar' });
  }
};

exports.entrar = async (req, res) => {
  try {
    const { email, senha } = req.dados;
    const usuario = await Usuario.buscarPorEmail(email);
    const senhaOk = usuario && (await bcrypt.compare(senha, usuario.senhaHash));

    if (!senhaOk) {
      return res.status(401).json({ erro: 'E-mail ou senha incorretos' });
    }

    res.json({ token: gerarToken(usuario), usuario: publico(usuario) });
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: 'Erro ao entrar' });
  }
};

exports.perfil = async (req, res) => {
  try {
    const usuario = await Usuario.buscarPorId(req.usuarioId);
    if (!usuario) return res.status(401).json({ erro: 'Usuário não existe mais' });
    res.json(publico(usuario));
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: 'Erro ao buscar perfil' });
  }
};