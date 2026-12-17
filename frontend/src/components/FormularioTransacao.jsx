import { useState } from 'react';

const hoje = () => new Date().toLocaleDateString('en-CA');

const estadoInicial = {
  descricao: '',
  valor: '',
  tipo: 'despesa',
  data: hoje(),
  categoriaId: '',
};

export default function FormularioTransacao({ categorias, onAdicionar }) {
  const [form, setForm] = useState(estadoInicial);

  function atualizar(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  function enviar(e) {
    e.preventDefault();

    const valor = Number(form.valor);
    if (!form.descricao.trim() || !(valor > 0)) return;

    onAdicionar({
      descricao: form.descricao.trim(),
      valor,
      tipo: form.tipo,
      data: form.data,
      categoriaId: form.categoriaId ? Number(form.categoriaId) : null,
    });

    setForm({ ...estadoInicial, data: hoje() });
  }

  return (
    <form className="formulario" onSubmit={enviar}>
      <input
        name="descricao"
        placeholder="Descrição"
        value={form.descricao}
        onChange={atualizar}
        required
      />
      <input
        name="valor"
        type="number"
        step="0.01"
        min="0.01"
        placeholder="Valor"
        value={form.valor}
        onChange={atualizar}
        required
      />
      <select name="tipo" value={form.tipo} onChange={atualizar}>
        <option value="despesa">Despesa</option>
        <option value="receita">Receita</option>
      </select>
      <input name="data" type="date" value={form.data} onChange={atualizar} required />
      <select name="categoriaId" value={form.categoriaId} onChange={atualizar}>
        <option value="">Sem categoria</option>
        {categorias.map((c) => (
          <option key={c.id} value={c.id}>
            {c.nome}
          </option>
        ))}
      </select>
      <button type="submit">Adicionar</button>
    </form>
  );
}