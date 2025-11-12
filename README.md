# 🌦️ Previsão do Tempo

Aplicativo web simples e responsivo para exibir a previsão do tempo em tempo real, utilizando a **API Open-Meteo**.  
Desenvolvido para fins de estudo e prática de integração com APIs externas, manipulação de DOM e estilização dinâmica com JavaScript, HTML e CSS.

---

## 📸 Demonstração

> O usuário digita o nome da cidade e obtém informações sobre o clima atual (temperatura, condição do céu, data e hora local).

![Exemplo de interface](./assest/img/demo.png)

---

## 🧭 Funcionalidades

- Busca dinâmica por cidades usando a **API de Geocoding da Open-Meteo**.  
- Exibição do clima atual (temperatura, condição e horário).  
- Alternância automática entre **tema dia e noite**.  
- Tratamento de erros de conexão e busca inválida.  
- Interface amigável e responsiva.

---

## 🧩 Estrutura do Projeto

```
PROJETO_CLIMA/
├── assest/
│   ├── css/
│   │   └── style.css          # Estilos da interface
│   ├── img/                   # Imagens e ícones
│   ├── js/
│   │   └── api.js             # Lógica principal da aplicação
│   └── tests/                 # Testes automatizados (se aplicável)
├── index.html                 # Estrutura HTML principal
├── package.json               # Configurações do projeto (caso use npm)
├── .gitignore                 # Arquivos ignorados pelo Git
└── README.md                  # Documentação do projeto
```

---

## ⚙️ Como Executar Localmente

1. **Clone este repositório**
   ```bash
   git clone https://github.com/andressafunes/projeto_clima.git
   ```

2. **Abra o diretório**
   ```bash
   cd PROJETO_CLIMA
   ```

3. **Abra o arquivo `index.html` no navegador**
   - Basta clicar duas vezes no arquivo, ou
   - Rodar com uma extensão como *Live Server* no VSCode.

> 💡 Nenhuma chave de API é necessária — a Open-Meteo é pública e gratuita!

---

## 🧠 Ferramentas e Tecnologias Utilizadas

| Categoria | Ferramenta / Tecnologia | Finalidade |
|------------|------------------------|-------------|
| **Frontend** | HTML5, CSS3, JavaScript (ES6+) | Estrutura, estilo e interatividade |
| **API** | [Open-Meteo API](https://open-meteo.com/) | Fornece dados de clima e geolocalização |
| **Ambiente** | Node.js / VS Code | Desenvolvimento e testes locais |
| **Controle de Versão** | Git e GitHub | Versionamento e hospedagem |
| **Documentação** | JSDoc | Documentação automatizada do código JS |

---

## 🧮 Diagrama de Fluxo (Mermaid)

```mermaid
 flowchart TD
    A[Usuário] -->|Digita cidade| B[Formulário de busca]
    B -->|Envia| C[Função buscarDadosClima]
    C -->|Chama| D[API Geocoding - Open Meteo]
    D -->|Retorna latitude/longitude| E[API Weather Forecast]
    E -->|Retorna dados do clima| F[Função exibirClima]
    F -->|Atualiza| G[Tela de resultado]
    G -->|Exibe dados| H[Usuário satisfeito 😊]
    C -->|Erro de conexão| I[Função exibirErro]
```

---

## 📜 Estrutura Lógica do Código (Resumo)

| Função | Descrição |
|---------|------------|
| **formatarDataCompleta()** | Converte uma data ISO em formato legível (pt-BR). |
| **aplicarTema()** | Define tema dia/noite com base na hora local. |
| **mostrarTelaBusca()** | Exibe a tela inicial e limpa campos de erro. |
| **exibirErro()** | Mostra uma mensagem personalizada de erro. |
| **exibirClima()** | Renderiza as informações de clima na tela. |
| **buscarDadosClima()** | Função principal: faz requisições às APIs e coordena as demais funções. |

---

## 🧪 Testes

- Os testes podem ser incluídos na pasta `/assest/tests/`.
- É possível testar funções individuais exportadas de `api.js` com Jest :
  ```bash
  npm install
  npm test
  ```

---

## 💡 Exemplo de Uso

```javascript
// Exemplo direto no console
buscarDadosClima("São Paulo");
// Resultado exibido na tela: temperatura, condição e data.
```

---

## 👩‍💻 Autora

**Andressa Funes**  
Desenvolvedora em formação — apaixonada por tecnologia e aprendizado contínuo.  
📚 Projeto desenvolvido como prática de integração com APIs públicas e front-end dinâmico.

---

## 🪪 Licença

Este projeto é de uso livre para fins educacionais e experimentais.  
Você pode adaptá-lo e distribuí-lo citando a autora original.

---

### ⭐ Dica
Se gostou do projeto, **deixe uma estrela no GitHub** 🌟  
Isso ajuda outros desenvolvedores a encontrarem e aprenderem com ele também!
