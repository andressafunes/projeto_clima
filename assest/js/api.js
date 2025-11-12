/**
 * @file api.js
 * @description Fornece funções para buscar e exibir dados meteorológicos usando a API Open-Meteo.
 * Inclui manipulação de interface, tratamento de erros e aplicação de temas dinâmicos.
 * @version 1.0.0
 */

// URLs base das APIs da Open-Meteo
const GEOCODING_API_BASE_URL = 'https://geocoding-api.open-meteo.com/v1/search?name=';
const WEATHER_API_BASE_URL = 'https://api.open-meteo.com/v1/forecast';

// Seleção de elementos 
const body = typeof document !== 'undefined' ? document.body : null;
const telaBusca = typeof document !== 'undefined' ? document.getElementById('tela-busca') : null;
const telaResultado = typeof document !== 'undefined' ? document.getElementById('tela-resultado') : null;
const dadosClima = typeof document !== 'undefined' ? document.getElementById('dados-clima') : null;
const formClima = typeof document !== 'undefined' ? document.getElementById('form-clima') : null;
const inputCidade = typeof document !== 'undefined' ? document.getElementById('input-cidade') : null;
const botaoVoltar = typeof document !== 'undefined' ? document.getElementById('botao-voltar') : null;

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

/**
 * Formata uma data ISO para o formato completo em português do Brasil.
 * @param {string} isoDateString - Data em formato ISO (ex: "2025-11-12T15:00:00Z").
 * @returns {string} Data formatada no estilo "quarta-feira, 12 de novembro de 2025".
 * @example
 * const data = formatarDataCompleta("2025-11-12T15:00:00Z");
 * console.log(data); // "quarta-feira, 12 de novembro de 2025"
 */
function formatarDataCompleta(isoDateString) {
  const date = new Date(isoDateString);
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('pt-BR', options);
}

/**
 * Aplica o tema da página (dia/noite) com base na hora local obtida da data informada.
 * @param {string} isoDateString - Data/hora ISO usada para determinar o tema.
 * @throws {Error} Caso o elemento `body` não esteja disponível (em ambiente sem DOM).
 * @example
 * aplicarTema("2025-11-12T22:00:00Z"); // Aplica o tema noturno
 */
function aplicarTema(isoDateString) {
  if (!body) return; // evita erro nos testes
  const date = new Date(isoDateString);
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

/**
 * Exibe a tela de busca e limpa campos e mensagens de erro.
 * @returns {void}
 * @example
 * mostrarTelaBusca(); // Mostra a tela inicial de busca
 */
function mostrarTelaBusca() {
  if (!telaBusca || !telaResultado || !inputCidade) return;
  telaBusca.classList.remove('escondido');
  telaResultado.classList.add('escondido');
  inputCidade.value = '';

  const erroBox = document.getElementById('erro-box');
  if (erroBox) erroBox.remove();
}

/**
 * Exibe uma mensagem de erro personalizada na tela de busca.
 * @param {string} mensagem - Texto do erro a ser exibido.
 * @returns {void}
 * @example
 * exibirErro("Cidade não encontrada."); 
 */
function exibirErro(mensagem) {
  if (!telaBusca || !telaResultado) return;
  telaBusca.classList.remove('escondido');
  telaResultado.classList.add('escondido');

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

/**
 * Exibe as informações climáticas na tela de resultado.
 * @param {string} nomeCidade - Nome da cidade consultada.
 * @param {string} nomePais - Nome do país correspondente.
 * @param {Object} data - Objeto retornado pela API com dados meteorológicos.
 * @param {Object} data.current_weather - Dados atuais de temperatura, código de clima e hora.
 * @returns {void}
 * @example
 * exibirClima("São Paulo", "Brasil", { current_weather: { temperature: 25, weathercode: 2, time: "2025-11-12T12:00:00Z" } });
 */
function exibirClima(nomeCidade, nomePais, data) {
  if (!dadosClima || !telaBusca || !telaResultado) return;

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
  if (botaoVoltar) botaoVoltar.classList.remove('escondido');
}

// --- Função Principal ---

/**
 * Busca os dados de clima de uma cidade e exibe os resultados.
 * @async
 * @param {string} cityName - Nome da cidade a ser consultada.
 * @returns {Promise<void>} Uma Promise resolvida após a exibição dos dados ou erro.
 * @throws {Error} Quando ocorre falha de rede ou resposta inválida da API.
 * @example
 * await buscarDadosClima("Rio de Janeiro");
 */
async function buscarDadosClima(cityName) {
  try {
    const geoResponse = await fetch(`${GEOCODING_API_BASE_URL}${cityName}`);
    if (!geoResponse.ok) throw new Error("Falha ao buscar dados de geolocalização.");

    const geoData = await geoResponse.json();
    if (!geoData.results || geoData.results.length === 0) {
      exibirErro(`Cidade "${cityName}" não encontrada.`);
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    const weatherUrl = `${WEATHER_API_BASE_URL}?latitude=${latitude}&longitude=${longitude}&current_weather=true&temperature_unit=celsius&weathercode=true`;
    const weatherResponse = await fetch(weatherUrl);
    if (!weatherResponse.ok) throw new Error("Erro ao consultar a previsão do tempo.");

    const weatherData = await weatherResponse.json();
    if (!weatherData.current_weather) {
      exibirErro("Não foi possível obter dados de clima para essa cidade.");
      return;
    }

    exibirClima(name, country, weatherData);
  } catch (error) {
    console.error("Erro:", error);
    exibirErro("Falha de conexão ou erro inesperado. Tente novamente.");
  }
}

// --- Eventos (somente no navegador) ---
if (typeof document !== 'undefined' && formClima && botaoVoltar) {
  formClima.addEventListener('submit', (event) => {
    event.preventDefault();
    const cityName = inputCidade.value.trim();
    if (cityName) buscarDadosClima(cityName);
  });

  botaoVoltar.addEventListener('click', mostrarTelaBusca);
  mostrarTelaBusca();
}

// --- Exportação para testes ---
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { buscarDadosClima, exibirErro, exibirClima };
}
