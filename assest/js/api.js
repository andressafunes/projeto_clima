/**
 * @file api.js
 * @description Gerencia a busca e comparação de dados meteorológicos usando a API Open-Meteo.
 * Inclui manipulação de interface, tratamento de erros e aplicação de temas dinâmicos.
 * @version 2.4.0 (Revisado)
 */

// ------------------------------
// Tema automático
// ------------------------------
/**
 * aplicarTemaAutomatico
 * @function
 * @returns {void}
 */
function aplicarTemaAutomatico() {
    const hora = new Date().getHours();
    document.body.classList.remove("dia", "noite");
    document.body.classList.add(hora >= 6 && hora < 18 ? "dia" : "noite");
}
window.addEventListener("load", aplicarTemaAutomatico);

// ------------------------------
// URLs base
// ------------------------------
const GEOCODING_API_BASE_URL = "https://geocoding-api.open-meteo.com/v1/search?name=";
const WEATHER_API_BASE_URL = "https://api.open-meteo.com/v1/forecast";

// ------------------------------
// Elementos da interface
// ------------------------------
const body = document.body;

const telas = {
    opcao: document.getElementById("tela-opcao"),
    busca: document.getElementById("tela-busca"),
    comparar: document.getElementById("tela-comparar"),
    resultado: document.getElementById("tela-resultado"),
    comparacaoResultado: document.getElementById("tela-comparacao-resultado")
};

const dadosClima = document.getElementById("dados-clima");
const dadosComparacao = document.getElementById("dados-comparacao");

const formClima = document.getElementById("form-clima");
const formComparar = document.getElementById("form-comparar");

const inputCidade = document.getElementById("input-cidade");
const inputCidade1 = document.getElementById("input-cidade1");
const inputCidade2 = document.getElementById("input-cidade2");

// Botões
const botaoConsultar = document.getElementById("botao-consultar");
const botaoComparar = document.getElementById("botao-comparar");
const botaoVoltarBusca = document.getElementById("btn-voltar-busca");
const botaoVoltarResultado = document.getElementById("btn-voltar-resultado");
const botaoVoltarComparar = document.getElementById("btn-voltar-comparar");
const botaoVoltarComparacaoResultado = document.getElementById("btn-voltar-comparacao-resultado");

// ------------------------------
// Mapeamento de códigos WMO
// ------------------------------
const WMO_MAP = {
    0: { desc: "Limpo", icon: "wi-day-sunny" },
    1: { desc: "Claro", icon: "wi-day-cloudy-high" },
    2: { desc: "Parc. Nublado", icon: "wi-day-cloudy" },
    3: { desc: "Nublado", icon: "wi-cloudy" },
    45: { desc: "Nevoeiro", icon: "wi-fog" },
    51: { desc: "Garoa", icon: "wi-sprinkle" },
    61: { desc: "Chuva Leve", icon: "wi-showers" },
    63: { desc: "Chuva", icon: "wi-rain" },
    65: { desc: "Chuva Forte", icon: "wi-storm-showers" },
    80: { desc: "Panc. Leves", icon: "wi-showers" },
    81: { desc: "Panc. Mod.", icon: "wi-rain" },
    82: { desc: "Panc. Fortes", icon: "wi-thunderstorm" },
    95: { desc: "Trovoada", icon: "wi-thunderstorm" },
    96: { desc: "Trov. Granizo", icon: "wi-storm-showers" },
    99: { desc: "Tempestade", icon: "wi-thunderstorm" }
};

// --- Dicionário simples de tradução dos países ---
const paisesPT = {
  "Brazil": "Brasil",
  "United States": "Estados Unidos",
  "United Kingdom": "Reino Unido",
  "Argentina": "Argentina",
  "France": "França",
  "Spain": "Espanha",
  "Italy": "Itália",
  "Portugal": "Portugal",
  "Germany": "Alemanha",
  "Mexico": "México",
  "Canada": "Canadá",
  "Japan": "Japão",
  "China": "China"
};

// ------------------------------
// Funções auxiliares
// ------------------------------
/**
 * formatarDataCompleta
 * @function
 * @param {any} isoDateString - parâmetro
 * @returns {void}
 */
function formatarDataCompleta(isoDateString) {
    const date = new Date(isoDateString);
    return date.toLocaleDateString("pt-BR", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

/**
 * alternarTelas
 * @function
 * @param {any} mostrar - parâmetro
 * @returns {void}
 */
function alternarTelas(mostrar) {
 Object.values(telas).forEach(t => {
    if (t) t.classList.add("escondido");
  });
  if (telas[mostrar]) telas[mostrar].classList.remove("escondido");
}

/**
 * criarErro
 * @function
 * @param {any} msg - parâmetro
 * @param {any} destino - parâmetro
 * @returns {void}
 */
function criarErro(msg, destino) {
    removerErro();
    const box = document.createElement("div");
    box.className = "erro-box";
    box.textContent = msg;
    destino.appendChild(box);
}

/**
 * removerErro
 * @function
 * @returns {void}
 */
function removerErro() {
    const old = document.querySelector(".erro-box");
    if (old) old.remove();
}

// Função que traduz país
/**
 * traduzirPais
 * @function
 * @param {any} nomePais - parâmetro
 * @returns {void}
 */
function traduzirPais(nomePais) {
  return paisesPT[nomePais] || nomePais; // fallback se não existir
}

// ------------------------------
// Exibir previsão individual
// ------------------------------
/**
 * exibirClima
 * @function
 * @param {any} nomeCidade - parâmetro
 * @param {any} nomePais - parâmetro
 * @param {any} weatherData - parâmetro
 * @returns {void}
 */
function exibirClima(nomeCidade, nomePais, weatherData) {
    const temp = Math.round(weatherData.current_weather.temperature);
    const code = weatherData.current_weather.weathercode;
    const time = weatherData.current_weather.time;

    const clima = WMO_MAP[code] || { desc: "Indisponível", icon: "wi-na" };
    const dataFmt = formatarDataCompleta(time);

    const paisTraduzido = traduzirPais(nomePais);

    dadosClima.innerHTML = `
        <div class="temp-display temp-display--lg">
            <i class="wi ${clima.icon} wi--xl"></i>
            <p>${temp}°C</p>
        </div>

        <div class="city-name-display">
            <p class="cidade">${nomeCidade}, ${paisTraduzido}</p>

        </div>
        <div class="clima-info">
            <i class="wi ${clima.icon} wi--md"></i>
            ${clima.desc}
            <p class="data-hora-display">${dataFmt}</p>
        </div>

        
    `;

    alternarTelas("resultado");
}


// ------------------------------
// Exibir comparação
// ------------------------------
/**
 * exibirComparacao
 * @function
 * @param {any} nome1 - parâmetro
 * @param {any} pais1 - parâmetro
 * @param {any} dados1 - parâmetro
 * @param {any} nome2 - parâmetro
 * @param {any} pais2 - parâmetro
 * @param {any} dados2 - parâmetro
 * @returns {void}
 */
function exibirComparacao(nome1, pais1, dados1, nome2, pais2, dados2) {
    dadosComparacao.innerHTML = `
        <h2>Comparação de Climas</h2>

        <div class="tabela-header">
            <div>Cidade</div>
            <div>Clima</div>
            <div>Temperatura</div>
            <div>Umidade</div>
            <div>Vento</div>
        </div>
    `;

/**
 * makeCard
 * @function
 * @param {any} nome - parâmetro
 * @param {any} pais - parâmetro
 * @param {any} dados - parâmetro
 * @returns {void}
 */
    function makeCard(nome, pais, dados) {
        const temp = Math.round(dados.current_weather.temperature);
        const code = dados.current_weather.weathercode;
        const clima = WMO_MAP[code] || { desc: "Indisponível", icon: "wi-na" };

        const paisTraduzido = traduzirPais(pais);
        const hour = new Date(dados.current_weather.time).getHours();
        const umidade = dados.hourly?.relative_humidity_2m?.[hour] ?? "--";
        const vento = Math.round(dados.current_weather.windspeed);

        return `
            <div class="comparacao-card">

                <div class="city-name-display">
                    <p class="cidade">${nome}</p>
                    <p class="pais">${paisTraduzido}</p>
                </div>

                <div class="clima-texto">
                    <i class="wi ${clima.icon} wi--sm"></i>
                    <p>${clima.desc}</p>
                </div>
                <div class="temperatura-valor">
                    <div class="temp-display temp-display--mini">
                        <p>${temp}°</p>
                    </div>
                </div>

                <div class="umidade-valor">
                    <p>${umidade}%</p>
                </div>

                <div class="vento-valor">
                    <p>${vento} km/h</p>
                </div>

            </div>
        `;
    }

    dadosComparacao.innerHTML += makeCard(nome1, pais1, dados1);
    dadosComparacao.innerHTML += makeCard(nome2, pais2, dados2);

    alternarTelas("comparacaoResultado");
}


// ------------------------------
// Funções principais
// ------------------------------
/**
 * buscarDadosClima
 * @async
 * @function
 * @param {string} cityName - nome da cidade
 * @returns {Promise<any>} - dados meteorológicos
 */
async function buscarDadosClima(cityName) {
    const geoResponse = await fetch(`${GEOCODING_API_BASE_URL}${cityName}`);
    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0)
        throw new Error(`Cidade "${cityName}" não encontrada.`);

    const { latitude, longitude, name, country } = geoData.results[0];

    const weatherResponse = await fetch(
        `${WEATHER_API_BASE_URL}?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=relative_humidity_2m`
    );

    const weatherData = await weatherResponse.json();
    return { name, country, weatherData };
}

/**
 * compararCidades
 * @async
 * @function
 * @param {string} c1 - nome da cidade
 * @param {string} c2 - nome da cidade
 * @returns {Promise<any>} - dados meteorológicos
 */
async function compararCidades(c1, c2) {
    try {
        const [a, b] = await Promise.all([
            buscarDadosClima(c1),
            buscarDadosClima(c2)
        ]);

        exibirComparacao(
            a.name, a.country, a.weatherData,
            b.name, b.country, b.weatherData
        
        );
    } catch (err) {
        console.error(err);
        criarErro("Erro ao comparar cidades. Verifique os nomes.", telas.comparar);
    }
}

// ------------------------------
// Eventos
// ------------------------------
if (botaoConsultar) botaoConsultar.addEventListener("click", () => alternarTelas("busca"));
if (botaoComparar) botaoComparar.addEventListener("click", () => alternarTelas("comparar"));

if (formClima)
    formClima.addEventListener("submit", async e => {
        e.preventDefault();

        removerErro();

        const nome = inputCidade.value.trim();
        if (!nome) return criarErro("Digite uma cidade!", telas.busca);

        try {
            const { name, country, weatherData } = await buscarDadosClima(nome);
            exibirClima(name, country, weatherData);
        } catch {
            criarErro("Erro ao buscar cidade. Tente novamente.", telas.busca);
        }
    });

if (formComparar)
    formComparar.addEventListener("submit", e => {
        e.preventDefault();
        removerErro();

        const c1 = inputCidade1.value.trim();
        const c2 = inputCidade2.value.trim();
        if (!c1 || !c2)
            return criarErro("Preencha as duas cidades!", telas.comparar);

        compararCidades(c1, c2);
    });

// Botões voltar
if (botaoVoltarBusca) botaoVoltarBusca.addEventListener("click", () => alternarTelas("opcao"));
if (botaoVoltarResultado) botaoVoltarResultado.addEventListener("click", () => alternarTelas("opcao"));
if (botaoVoltarComparar) botaoVoltarComparar.addEventListener("click", () => alternarTelas("opcao"));
if (botaoVoltarComparacaoResultado) botaoVoltarComparacaoResultado.addEventListener("click", () => alternarTelas("opcao"));

// ------------------------------
// Tela inicial
// ------------------------------
alternarTelas("opcao");

// Exportação p/ testes
if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        buscarDadosClima,
        compararCidades,
        exibirClima,
        exibirComparacao
    };
}