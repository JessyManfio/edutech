const form = document.getElementById('form');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  form.classList.add('was-validated');
  if (!form.checkValidity()) return;

  const payload = {
    nome: document.getElementById('nome').value.trim(),
    documento: document.getElementById('documento').value.trim(),
    contato: document.getElementById('contato').value.trim(),
    projeto: document.getElementById('projeto').value.trim(),
    status: document.getElementById('status').value
  };

  const inicio = performance.now();
  const resp = await fetch('/api/beneficiarios', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!resp.ok) {
    alert('Erro ao salvar.');
    return;
  }
  const fim = performance.now();
  // Armazena métricas simples no localStorage
  const tempos = JSON.parse(localStorage.getItem('kpi_tempos') || '[]');
  tempos.push((fim - inicio)/1000);
  localStorage.setItem('kpi_tempos', JSON.stringify(tempos));

  const toastEl = document.getElementById('toast');
  const toast = new bootstrap.Toast(toastEl);
  toast.show();
  form.reset();
  form.classList.remove('was-validated');
});
