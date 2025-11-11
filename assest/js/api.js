// URLs base das APIs da Open-Meteo
const GEOCODING_API_BASE_URL = 'https://geocoding-api.open-meteo.com/v1/search?name=';
const WEATHER_API_BASE_URL = 'https://api.open-meteo.com/v1/forecast';

// Seleção de elementos (IDs e Classes em Português)
const telaBusca = document.getElementById('tela-busca');
const telaResultado = document.getElementById('tela-resultado');
const dadosClima = document.getElementById('dados-clima');
const mensagemCarregamento = document.getElementById('mensagem-carregamento');
const formClima = document.getElementById('form-clima');
const inputCidade = document.getElementById('input-cidade');
const botaoVoltar = document.getElementById('botao-voltar');

// Função para exibir a tela de busca e esconder o resultado
function mostrarTelaBusca() {
    telaBusca.classList.remove('escondido');
    telaResultado.classList.add('escondido');
    inputCidade.value = ''; // Limpa o input
    mensagemCarregamento.innerHTML = ''; // Limpa mensagens de erro/loading
}

// Função para exibir a tela de resultado
function mostrarTelaResultado() {
    telaBusca.classList.add('escondido');
    telaResultado.classList.remove('escondido');
    mensagemCarregamento.innerHTML = '';
}

// Função para formatar e exibir o resultado
function exibirClima(nomeCidade, nomePais, data) {
    const temperature = Math.round(data.current_weather.temperature);
    
    dadosClima.innerHTML = `
        <div class="temp-display">
            ${temperature}°C
        </div>

        <p class="city-name-display">
            ${nomeCidade}, ${nomePais}
        </p>
    `;

    mostrarTelaResultado();
}


async function buscarDadosClima(cityName) {
        
    try {
        const geoResponse = await fetch(`${GEOCODING_API_BASE_URL}${cityName}`);
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            mensagemCarregamento.innerHTML = `<p style="color:red;">❌ Cidade "${cityName}" não encontrada.</p>`;
            return;
        }

        const { latitude, longitude, name, country } = geoData.results[0];
        
        const weatherUrl = `${WEATHER_API_BASE_URL}?latitude=${latitude}&longitude=${longitude}&current_weather=true&temperature_unit=celsius`;
        
        const weatherResponse = await fetch(weatherUrl);
        const weatherData = await weatherResponse.json();

        exibirClima(name, country, weatherData);

    } catch (error) {
        console.error('Erro ao buscar dados do clima:', error);
        mensagemCarregamento.innerHTML = '<p style="color:red;">⚠️ Ocorreu um erro na comunicação. Tente novamente.</p>';
    }
}

// --- Event Listeners ---

// 1. Envio do Formulário (Busca)
formClima.addEventListener('submit', (event) => {
    event.preventDefault();
    const cityName = inputCidade.value.trim();
    if (cityName) {
        buscarDadosClima(cityName);
    }
});

// 2. Clique do Botão de Voltar (Home)
botaoVoltar.addEventListener('click', mostrarTelaBusca);

// Inicializa a tela na visão de busca
mostrarTelaBusca();