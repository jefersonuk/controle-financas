let transacoes = JSON.parse(localStorage.getItem("transacoes")) || [];

function atualizarDashboard() {
  let saldo = 0, receitas = 0, despesas = 0;
  document.getElementById("lista-transacoes").innerHTML = "";

  transacoes.forEach((t, i) => {
    const valor = parseFloat(t.valor);
    saldo += t.tipo === "receita" ? valor : -valor;
    if (t.tipo === "receita") receitas += valor;
    else despesas += valor;

    const li = document.createElement("li");
    li.textContent = `${t.data} - ${t.desc} - R$${valor.toFixed(2)} (${t.tipo})`;
    document.getElementById("lista-transacoes").appendChild(li);
  });

  document.getElementById("saldo").textContent = `R$ ${saldo.toFixed(2)}`;
  document.getElementById("receitas").textContent = `R$ ${receitas.toFixed(2)}`;
  document.getElementById("despesas").textContent = `R$ ${despesas.toFixed(2)}`;

  localStorage.setItem("transacoes", JSON.stringify(transacoes));
  renderGraficos(receitas, despesas);
}

function adicionarTransacao() {
  const desc = document.getElementById("desc").value;
  const valor = document.getElementById("valor").value;
  const tipo = document.getElementById("tipo").value;
  const data = document.getElementById("data").value;

  if (!desc || !valor || !data) {
    alert("Preencha todos os campos!");
    return;
  }

  transacoes.push({ desc, valor, tipo, data });
  atualizarDashboard();
  limparFormulario();
}

function limparFormulario() {
  document.getElementById("desc").value = "";
  document.getElementById("valor").value = "";
  document.getElementById("data").value = "";
}

function renderGraficos(receitas, despesas) {
  const pizzaCtx = document.getElementById("graficoPizza").getContext("2d");
  const linhaCtx = document.getElementById("graficoLinha").getContext("2d");

  if (window.pizzaChart) window.pizzaChart.destroy();
  if (window.linhaChart) window.linhaChart.destroy();

  window.pizzaChart = new Chart(pizzaCtx, {
    type: 'pie',
    data: {
      labels: ['Receitas', 'Despesas'],
      datasets: [{
        data: [receitas, despesas],
        backgroundColor: ['#10b981', '#ef4444']
      }]
    }
  });

  const datas = transacoes.map(t => t.data);
  const valores = transacoes.map(t => t.tipo === 'receita' ? +t.valor : -t.valor);

  window.linhaChart = new Chart(linhaCtx, {
    type: 'line',
    data: {
      labels: datas,
      datasets: [{
        label: 'Fluxo Diário',
        data: valores,
        borderColor: '#3b82f6',
        tension: 0.3,
        fill: false
      }]
    }
  });
}

atualizarDashboard();
