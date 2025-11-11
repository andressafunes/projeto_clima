// URLs base das APIs da Open-Meteo
const GEOCODING_API_BASE_URL = 'https://geocoding-api.open-meteo.com/v1/search?name=';
const WEATHER_API_BASE_URL = 'https://api.open-meteo.com/v1/forecast';

// Seleção de elementos 
const body = document.body;
const telaBusca = document.getElementById('tela-busca');
const telaResultado = document.getElementById('tela-resultado');
const dadosClima = document.getElementById('dados-clima');
const formClima = document.getElementById('form-clima');
const inputCidade = document.getElementById('input-cidade');
const botaoVoltar = document.getElementById('botao-voltar');

// Mapeamento dos códigos WMO (Open-Meteo)
const WMO_MAP = {
  0: { desc: "Céu Limpo", icon: "wi-day-sunny" },
  1: { desc: "Principalmente Limpo", icon: "wi-day-cloudy-high" },
  2: { desc: "Parcialmente Nublado", icon: "wi-day-cloudy" },
  3: { desc: "Nublado", icon: "wi-cloudy" },
  45: { desc: "Nevoeiro", icon: "wi-fog" },
  51: { desc: "Garoa Leve", icon: "wi-sprinkle" },
  61: { desc: "Chuva Leve", icon: "wi-showers" },
  63: { desc: "Chuva Moderada", icon: "wi-rain" },
  65: { desc: "Chuva Forte", icon: "wi-storm-showers" },
  80: { desc: "Pancadas de Chuva Leve", icon: "wi-showers" },
  81: { desc: "Pancadas de Chuva Moderada", icon: "wi-rain" },
  82: { desc: "Pancadas de Chuva Violenta", icon: "wi-thunderstorm" },
  95: { desc: "Trovoada Leve ou Moderada", icon: "wi-thunderstorm" },
  96: { desc: "Trovoada com Granizo Leve", icon: "wi-storm-showers" },
  99: { desc: "Trovoada com Granizo Forte", icon: "wi-storm-showers" },
};

// --- Funções Utilitárias ---

/** Formata data em português */
function formatarDataCompleta(isoDateString) {
  const date = new Date(isoDateString);
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('pt-BR', options);
}

/** Define tema dia/noite com base no horário local da cidade */
function aplicarTema(isoDateString) {
  const date = new Date(isoDateString);
  // Ajusta para o horário local
  const localDate = new Date(date.getTime() + date.getTimezoneOffset() * 60000 * -1);
  const hour = localDate.getHours();

  if (hour >= 18 || hour < 6) {
    body.classList.remove('dia');
    body.classList.add('noite');
  } else {
    body.classList.remove('noite');
    body.classList.add('dia');
  }
}

// --- Funções de Interface ---

function mostrarTelaBusca() {
  telaBusca.classList.remove('escondido');
  telaResultado.classList.add('escondido');
  inputCidade.value = '';

  // Remove caixa de erro, se existir
  const erroBox = document.getElementById('erro-box');
  if (erroBox) erroBox.remove();
}

/** Exibe mensagem de erro na interface (sem alert) */
function exibirErro(mensagem) {
  telaBusca.classList.remove('escondido');
  telaResultado.classList.add('escondido');

  // Remove erro antigo
  const erroExistente = document.getElementById('erro-box');
  if (erroExistente) erroExistente.remove();

  const erroBox = document.createElement('div');
  erroBox.id = 'erro-box';
  erroBox.textContent = mensagem;
  erroBox.style.background = '#f8d7da';
  erroBox.style.color = '#721c24';
  erroBox.style.padding = '10px';
  erroBox.style.borderRadius = '6px';
  erroBox.style.marginTop = '10px';
  erroBox.style.fontWeight = '500';
  telaBusca.appendChild(erroBox);
}

/** Exibe os dados climáticos na tela */
function exibirClima(nomeCidade, nomePais, data) {
  const temperature = Math.round(data.current_weather.temperature);
  const weatherCode = data.current_weather.weathercode;
  const time = data.current_weather.time;

  const climaInfo = WMO_MAP[weatherCode] || { desc: "Indisponível", icon: "wi-na" };
  aplicarTema(time);

  const dataCompletaFormatada = formatarDataCompleta(time);

  dadosClima.innerHTML = `
    <div class="temp-display">
      <i class="wi ${climaInfo.icon} icone-clima"></i> ${temperature}°C
    </div>
    <p class="city-name-display">${nomeCidade}, ${nomePais}</p>
    <div class="clima-info"><span class="descricao-clima">${climaInfo.desc}</span></div>
    <p class="data-hora-display">${dataCompletaFormatada}</p>
  `;

  telaBusca.classList.add('escondido');
  telaResultado.classList.remove('escondido');
  botaoVoltar.classList.remove('escondido');
}

// --- Função Principal de Busca ---

async function buscarDadosClima(cityName) {
  try {
    // 1. Busca as coordenadas
    const geoResponse = await fetch(`${GEOCODING_API_BASE_URL}${cityName}`);
    if (!geoResponse.ok) throw new Error("Falha ao buscar dados de geolocalização.");

    const geoData = await geoResponse.json();
    if (!geoData.results || geoData.results.length === 0) {
      exibirErro(`Cidade "${cityName}" não encontrada.`);
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // 2. Busca o clima atual
    const weatherUrl = `${WEATHER_API_BASE_URL}?latitude=${latitude}&longitude=${longitude}&current_weather=true&temperature_unit=celsius&weathercode=true`;
    const weatherResponse = await fetch(weatherUrl);
    if (!weatherResponse.ok) throw new Error("Erro ao consultar a previsão do tempo.");

    const weatherData = await weatherResponse.json();
    if (!weatherData.current_weather) {
      exibirErro("Não foi possível obter dados de clima para essa cidade.");
      return;
    }

    // 3. Exibe resultado
    exibirClima(name, country, weatherData);

  } catch (error) {
    console.error("Erro:", error);
    exibirErro("Falha de conexão ou erro inesperado. Tente novamente.");
  }
}

// --- Eventos ---
formClima.addEventListener('submit', (event) => {
  event.preventDefault();
  const cityName = inputCidade.value.trim();
  if (cityName) buscarDadosClima(cityName);
});

botaoVoltar.addEventListener('click', mostrarTelaBusca);

// Inicializa
mostrarTelaBusca();
