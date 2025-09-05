const elTotal = document.getElementById('kpi-total');
const elSucesso = document.getElementById('kpi-sucesso');
const elTempo = document.getElementById('kpi-tempo');
const elErros = document.getElementById('kpi-erros');
const canvas = document.getElementById('grafico');
const ctx = canvas.getContext('2d');

async function carregarKPIs() {
  const data = await fetch('/api/beneficiarios').then(r => r.json());
  elTotal.textContent = data.length;

  const tempos = JSON.parse(localStorage.getItem('kpi_tempos') || '[]');
  const mediaTempo = tempos.length ? (tempos.reduce((a,b)=>a+b,0)/tempos.length) : 0;
  elTempo.textContent = mediaTempo.toFixed(1);

  // Simulações simples para exemplo
  const sucesso = 90 + Math.min(10, data.length); // >=90%
  const erros = Math.max(0, 100 - sucesso) / 2;   // <=5% aproximado
  elSucesso.textContent = sucesso.toFixed(0);
  elErros.textContent = erros.toFixed(1);

  // Gráfico simples (sem libs): barras por status
  const statusCounts = data.reduce((acc, b) => {
    acc[b.status] = (acc[b.status] || 0) + 1; return acc;
  }, {});
  desenharBarras(statusCounts);
}

function desenharBarras(counts) {
  const labels = Object.keys(counts);
  const values = Object.values(counts);
  const max = Math.max(1, ...values);
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0,0,w,h);
  const barW = w / (values.length || 1);
  values.forEach((v, i) => {
    const bh = (v / max) * (h - 30);
    ctx.fillRect(i*barW + 10, h - bh - 20, barW - 20, bh);
    ctx.fillText(labels[i] || '-', i*barW + 10, h - 5);
  });
}

carregarKPIs();
