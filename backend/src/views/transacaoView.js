function formatar(t) {
  return {
    id: t.id,
    descricao: t.descricao,
    valor: Number(t.valor),
    tipo: t.tipo,
    data: t.data.toISOString().slice(0, 10),
    categoria: t.categoria ? t.categoria.nome : null,
    categoriaId: t.categoriaId,
  };
}

function formatarLista(lista) {
  return lista.map(formatar);
}

module.exports = { formatar, formatarLista };