// Mock da função fetch do navegador.
global.fetch = jest.fn();

// Função para limpar os mocks e o DOM antes de cada teste
beforeEach(() => {
  fetch.mockClear();
  document.body.innerHTML = '';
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
      document.body.innerHTML = `
        <div id="tela-busca"></div>
        <div id="tela-resultado" class="escondido"></div>
        <div id="dados-clima"></div>
      `;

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
          current_weather: { temperature: 15, weathercode: 3, time: '2023-10-27T14:00' }
        }),
      });

      await buscarDadosClima('São Paulo');

      expect(document.getElementById('tela-resultado').classList.contains('escondido')).toBe(false);
      expect(document.getElementById('dados-clima').innerHTML).toContain('15°C');
      expect(document.getElementById('dados-clima').innerHTML).toContain('São Paulo, Brazil');
    });
  });

  // ============================================
  // CENÁRIOS DE FALHA DO USUÁRIO
  // ============================================
  describe('Cenários de Falha do Usuário', () => {
    test('Nome de cidade inexistente exibe mensagem de erro', async () => {
      document.body.innerHTML = `<div id="tela-busca"></div><div id="tela-resultado" class="escondido"></div>`;
      
      const { buscarDadosClima } = loadApiModule();

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ results: [] })
      });

      await buscarDadosClima('CidadeInexistente123');

      const erroBox = document.getElementById('erro-box');
      expect(erroBox).not.toBeNull();
      expect(erroBox.textContent).toContain('Cidade "CidadeInexistente123" não encontrada.');
    });

    test('Entrada vazia exibe mensagem de erro', async () => {
      document.body.innerHTML = `<div id="tela-busca"></div><div id="tela-resultado" class="escondido"></div>`;
      
      const { buscarDadosClima } = loadApiModule();

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ results: [] })
      });

      await buscarDadosClima('');

      const erroBox = document.getElementById('erro-box');
      expect(erroBox).not.toBeNull();
      expect(erroBox.textContent).toContain('não encontrada');
    });
  });

  // ============================================
  // CENÁRIOS DE FALHA DA API E DE REDE
  // ============================================
  describe('Cenários de Falha da API e de Rede', () => {
    
    test('Limite de requisições da API excedido', async () => {
      document.body.innerHTML = `<div id="tela-busca"></div><div id="tela-resultado" class="escondido"></div>`;
      
      const { buscarDadosClima } = loadApiModule();

      fetch.mockResolvedValueOnce({
        ok: false,
        status: 429,
        statusText: 'Too Many Requests'
      });

      await buscarDadosClima('São Paulo');

      const erroBox = document.getElementById('erro-box');
      expect(erroBox).not.toBeNull();
      expect(erroBox.textContent).toContain('Falha de conexão ou erro inesperado. Tente novamente.');
    });

    test('Falha de rede (conexão lenta/instável)', async () => {
      document.body.innerHTML = `<div id="tela-busca"></div><div id="tela-resultado" class="escondido"></div>`;
      
      const { buscarDadosClima } = loadApiModule();

      fetch.mockRejectedValueOnce(new Error('Network timeout'));

      await buscarDadosClima('São Paulo');

      const erroBox = document.getElementById('erro-box');
      expect(erroBox).not.toBeNull();
      expect(erroBox.textContent).toContain('Falha de conexão ou erro inesperado. Tente novamente.');
    });

    test('Mudança inesperada no formato da resposta JSON', async () => {
      document.body.innerHTML = `<div id="tela-busca"></div><div id="tela-resultado" class="escondido"></div>`;
      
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

      await buscarDadosClima('São Paulo');

      const erroBox = document.getElementById('erro-box');
      expect(erroBox).not.toBeNull();
      expect(erroBox.textContent).toContain('Não foi possível obter dados de clima para essa cidade.');
    });
  });
});