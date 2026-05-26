// ====================================
// 1. BOAS-VINDAS PERSONALIZADA
// ====================================
const greetBtn = document.getElementById('greetBtn');
const userNameInput = document.getElementById('userName');
const dynamicGreeting = document.getElementById('dynamicGreeting');

function updateGreeting() {
  let nome = userNameInput.value.trim();
  if (nome === "") {
    dynamicGreeting.innerHTML = "💧 Digite seu nome para uma mensagem personalizada!";
  } else {
    dynamicGreeting.innerHTML = `Olá, ${nome}! 🌊 Você está ajudando a conservar a água no campo.`;
  }
}

greetBtn.addEventListener('click', updateGreeting);

// ====================================
// 2. SIMULADOR DE UMIDADE DO SOLO
// ====================================
let umidadeAtual = 45; // percentual

const umidadeBar = document.getElementById('umidadeBar');
const umidadeValor = document.getElementById('umidadeValor');
const alertaIrrigacao = document.getElementById('alertaIrrigacao');

function atualizarDisplayUmidade() {
  umidadeBar.style.width = umidadeAtual + '%';
  umidadeValor.textContent = umidadeAtual;
  
  // Atualizar alerta baseado na umidade
  if (umidadeAtual < 30) {
    alertaIrrigacao.innerHTML = '🚨 ALERTA: Solo muito seco! Necessita irrigação urgente!';
    alertaIrrigacao.className = 'alerta-box alerta-critico';
  } else if (umidadeAtual < 50) {
    alertaIrrigacao.innerHTML = '⚠️ ATENÇÃO: Umidade moderada. Considere irrigação em breve.';
    alertaIrrigacao.className = 'alerta-box alerta-atencao';
  } else if (umidadeAtual > 80) {
    alertaIrrigacao.innerHTML = '✅ Solo bem úmido. Não é necessário irrigar no momento.';
    alertaIrrigacao.className = 'alerta-box alerta-bom';
  } else {
    alertaIrrigacao.innerHTML = '🌱 Umidade ideal! Planta saudável e economia de água.';
    alertaIrrigacao.className = 'alerta-box alerta-bom';
  }
}

// Simular chuva
document.getElementById('simularChuvaBtn').addEventListener('click', () => {
  let novaUmidade = umidadeAtual + 15;
  umidadeAtual = Math.min(novaUmidade, 100);
  atualizarDisplayUmidade();
});

// Simular secagem
document.getElementById('simularSecagemBtn').addEventListener('click', () => {
  let novaUmidade = umidadeAtual - 10;
  umidadeAtual = Math.max(novaUmidade, 0);
  atualizarDisplayUmidade();
});

// Irrigação automática inteligente
document.getElementById('irrigacaoAutomaticaBtn').addEventListener('click', () => {
  if (umidadeAtual < 50) {
    let novaUmidade = umidadeAtual + 25;
    umidadeAtual = Math.min(novaUmidade, 85);
    atualizarDisplayUmidade();
    alert('💧 Irrigação automática ativada! Água aplicada de forma precisa. Economia de ' + (umidadeAtual < 30 ? '70%' : '50%') + ' comparado à irrigação tradicional.');
  } else {
    alert('🌱 Solo já está com umidade adequada. Irrigação desnecessária = economia de água!');
  }
});

// Inicializar display
atualizarDisplayUmidade();

// ====================================
// 3. CALCULADORA DE ECONOMIA DE ÁGUA
// ====================================
const calcEconomiaBtn = document.getElementById('calcEconomiaBtn');
const areaInput = document.getElementById('area');
const tradicionalInput = document.getElementById('tradicional');
const inteligenteInput = document.getElementById('inteligente');
const resultArea = document.getElementById('resultArea');

function calcularEconomia() {
  let area = parseFloat(areaInput.value);
  let tradicional = parseFloat(tradicionalInput.value);
  let inteligente = parseFloat(inteligenteInput.value);
  
  if (isNaN(area) || area <= 0) {
    resultArea.innerHTML = "⚠️ Por favor, insira uma área válida (maior que 0).";
    return;
  }
  if (isNaN(tradicional) || tradicional <= 0 || isNaN(inteligente) || inteligente < 0) {
    resultArea.innerHTML = "⚠️ Insira valores válidos de consumo.";
    return;
  }
  
  let consumoDiarioTradicional = tradicional * area;
  let consumoDiarioInteligente = inteligente * area;
  let economiaDiaria = consumoDiarioTradicional - consumoDiarioInteligente;
  let economiaPercentual = ((economiaDiaria / consumoDiarioTradicional) * 100).toFixed(1);
  let economiaMensal = economiaDiaria * 30;
  let economiaAnual = economiaDiaria * 365;
  
  // Formatar números
  function formatarLitros(valor) {
    if (valor >= 1000000) {
      return (valor / 1000000).toFixed(2) + ' milhões';
    } else if (valor >= 1000) {
      return (valor / 1000).toFixed(2) + ' mil';
    }
    return valor.toFixed(0);
  }
  
  resultArea.innerHTML = `
    <strong>📊 Resultado da Análise Hídrica:</strong><br><br>
    💧 Consumo tradicional diário: ${formatarLitros(consumoDiarioTradicional)} litros<br>
    💡 Consumo com sensores diário: ${formatarLitros(consumoDiarioInteligente)} litros<br>
    🎯 <strong>Economia diária: ${formatarLitros(economiaDiaria)} litros (${economiaPercentual}%)</strong><br>
    📅 Economia mensal: ${formatarLitros(economiaMensal)} litros<br>
    🌍 Economia anual: ${formatarLitros(economiaAnual)} litros<br><br>
    <small>🔎 Isso equivale a encher ${Math.floor(economiaAnual / 200)} piscinas olímpicas por ano!</small>
  `;
}

calcEconomiaBtn.addEventListener('click', calcularEconomia);

// ====================================
// 4. DICAS DE CONSERVAÇÃO DE ÁGUA
// ====================================
const tipDisplay = document.getElementById('tipDisplay');
const newTipBtn = document.getElementById('newTipBtn');

const dicas = [
  "💧 Sensores de umidade podem reduzir o consumo de água em até 60% na irrigação.",
  "🌱 Irrigação por gotejamento economiza até 70% de água comparado à aspersão.",
  "📡 Monitoramento em tempo real evita desperdício por falhas no sistema.",
  "🌾 Cobertura morta (palha) no solo reduz evaporação em até 35%.",
  "☀️ Irrigue no início da manhã ou à noite para evitar perda por evaporação.",
  "💦 Capture água da chuva para complementar a irrigação em períodos secos.",
  "📱 Use apps de previsão do tempo para evitar irrigação antes de chuvas.",
  "🌿 Plantas nativas adaptadas requerem menos água que espécies exóticas."
];

function mostrarDicaAleatoria() {
  const indice = Math.floor(Math.random() * dicas.length);
  tipDisplay.innerHTML = `💙 ${dicas[indice]}`;
}

newTipBtn.addEventListener('click', mostrarDicaAleatoria);

// ====================================
// 5. MODO ESCURO
// ====================================
const darkModeBtn = document.getElementById('darkModeToggle');
let darkMode = false;

function aplicarModoEscuro() {
  document.body.classList.toggle('dark', darkMode);
  darkModeBtn.textContent = darkMode ? "☀️ Modo Claro" : "🌙 Modo Escuro";
  localStorage.setItem('agrinho-darkmode', darkMode);
}

darkModeBtn.addEventListener('click', () => {
  darkMode = !darkMode;
  aplicarModoEscuro();
});

const savedMode = localStorage.getItem('agrinho-darkmode');
if (savedMode === 'true') {
  darkMode = true;
  aplicarModoEscuro();
}

// ====================================
// 6. INICIALIZAÇÃO
// ====================================
mostrarDicaAleatoria();

userNameInput.addEventListener('keyup', function() {
  if (userNameInput.value.trim() !== "") {
    dynamicGreeting.style.fontWeight = "bold";
  } else {
    dynamicGreeting.style.fontWeight = "normal";
  }
});

// Calcular economia inicial
calcularEconomia();

console.log("✅ Projeto Agrinho 2026 - Conservação de Água carregado com sucesso!");