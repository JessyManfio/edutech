const tbody = document.getElementById('tbody');
const busca = document.getElementById('busca');

async function carregar() {
  const data = await fetch('/api/beneficiarios').then(r => r.json());
  render(data);
}

function render(rows) {
  const q = (busca.value || '').toLowerCase();
  const filtrados = rows.filter(b => b.nome.toLowerCase().includes(q));
  tbody.innerHTML = filtrados.map(b => `
    <tr>
      <td>${b.nome}</td>
      <td>${b.projeto || '-'}</td>
      <td>${b.status || '-'}</td>
      <td class="text-end">
        <button class="btn btn-sm btn-primary me-1" data-edit="${b.id}">Editar</button>
        <button class="btn btn-sm btn-danger" data-del="${b.id}">Excluir</button>
      </td>
    </tr>`).join('');
}

tbody.addEventListener('click', async (e) => {
  const delId = e.target.getAttribute('data-del');
  const editId = e.target.getAttribute('data-edit');
  if (delId) {
    if (confirm('Excluir este registro?')) {
      const r = await fetch(`/api/beneficiarios/${delId}`, { method: 'DELETE' });
      if (r.ok) carregar();
    }
  } else if (editId) {
    const novoNome = prompt('Novo nome:');
    if (novoNome) {
      const r = await fetch(`/api/beneficiarios/${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome: novoNome })
      });
      if (r.ok) carregar();
    }
  }
});

busca.addEventListener('input', carregar);
carregar();
