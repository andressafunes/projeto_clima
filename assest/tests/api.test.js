// Mock da função fetch do navegador.
global.fetch = jest.fn();

// Função para limpar os mocks e o DOM antes de cada teste
beforeEach(() => {
  fetch.mockClear();
  document.body.innerHTML = `
    <div id="tela-opcao"></div>
    <div id="tela-busca"></div>
    <div id="tela-comparar"></div>
    <div id="tela-resultado" class="escondido"></div>
    <div id="tela-comparacao-resultado"></div>
    <div id="dados-clima"></div>
    <div id="dados-comparacao"></div>
  `;
});

describe('Testes da Aplicação de Clima', () => {

  // Helper para carregar o módulo de forma isolada
  const loadApiModule = () => {
    let api;
    jest.isolateModules(() => {
      api = require('../js/api.js');
    });
    return api;
  };

  // ============================================
  // CENÁRIOS DE SUCESSO
  // ============================================
  describe('Cenários de Sucesso', () => {
    test('Nome de cidade válido retorna dados meteorológicos', async () => {
      const { buscarDadosClima, exibirClima } = loadApiModule();

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: [{ latitude: -23.5505, longitude: -46.6333, name: 'São Paulo', country: 'Brazil' }]
        }),
      });

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          current_weather: { temperature: 15, weathercode: 3, time: '2023-10-27T14:00' }
        }),
      });

      const { name, country, weatherData } = await buscarDadosClima('São Paulo');
      exibirClima(name, country, weatherData);

      expect(document.getElementById('tela-resultado').classList.contains('escondido')).toBe(false);
      expect(document.getElementById('dados-clima').innerHTML).toContain('15°C');
      expect(document.getElementById('dados-clima').innerHTML).toContain('São Paulo, Brasil');
    });
  });

  // ============================================
  // CENÁRIOS DE FALHA DO USUÁRIO
  // ============================================
  describe('Cenários de Falha do Usuário', () => {
    test('Nome de cidade inexistente lança erro', async () => {
      const { buscarDadosClima } = loadApiModule();

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ results: [] })
      });

      await expect(buscarDadosClima('CidadeInexistente123'))
        .rejects.toThrow('Cidade "CidadeInexistente123" não encontrada.');
    });

    test('Entrada vazia lança erro', async () => {
      const { buscarDadosClima } = loadApiModule();

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ results: [] })
      });

      await expect(buscarDadosClima(''))
        .rejects.toThrow('Cidade "" não encontrada.');
    });
  });

  // ============================================
  // CENÁRIOS DE FALHA DA API E DE REDE
  // ============================================
  describe('Cenários de Falha da API e de Rede', () => {
    
    test('Limite de requisições da API excedido lança erro', async () => {
      const { buscarDadosClima } = loadApiModule();

      fetch.mockResolvedValueOnce({
        ok: false,
        status: 429,
        statusText: 'Too Many Requests',
        json: async () => ({}) // evita erro ao chamar .json()
      });

      await expect(buscarDadosClima('São Paulo'))
        .rejects.toThrow();
    });

    test('Falha de rede lança erro', async () => {
      const { buscarDadosClima } = loadApiModule();

      fetch.mockRejectedValueOnce(new Error('Network timeout'));

      await expect(buscarDadosClima('São Paulo'))
        .rejects.toThrow('Network timeout');
    });

    test('Mudança inesperada no formato da resposta JSON retorna objeto sem current_weather', async () => {
      const { buscarDadosClima } = loadApiModule();

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: [{ latitude: -23.5505, longitude: -46.6333, name: 'São Paulo', country: 'Brazil' }]
        }),
      });

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          wrong_weather_key: { temperature: 15 }
        }),
      });

      const result = await buscarDadosClima('São Paulo');
      expect(result.weatherData).toHaveProperty('wrong_weather_key');
    });
  });
});
