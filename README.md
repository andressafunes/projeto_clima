# 🌦️ Previsão do Tempo

Aplicativo web simples e responsivo para exibir a previsão do tempo em
tempo real, utilizando a **API Open-Meteo**.\
Agora com a nova funcionalidade **Comparação de Clima
entre duas cidades**.\
Projetado para fins educativos, abordando integração com APIs externas,
manipulação de DOM e estilização dinâmica.

------------------------------------------------------------------------

## 📸 Demonstração

> O usuário escolhe entre pesquisar a previsão ou comparar entre duas cidades
![Exemplo de interface Tela Inicial](./assest/img/Inicial.png)
> O usuário digita o nome da cidade que deseja verificar a previcão
![Exemplo de interface Tela Busca](./assest/img/1Cidade.png)
> Tela do resultado da busca
![Exemplo de interface Tela Previsão](./assest/img/Previ1.png)
> O usuário optou por comparar, nesse caso deve fornecer o nome de ambas as cidades
![Exemplo de interface Tela Comparação](./assest/img/Compar.png)
> Tela do resultada da comparação
![Exemplo de interface Tela Inicial](./assest/img/Previ2.png)

------------------------------------------------------------------------

## 🧭 Funcionalidades

-   🔍 **Busca dinâmica por cidades** via *API de Geocoding da
    Open-Meteo*
-   🌡️ Exibição do clima atual (temperatura, condição e horário local)
-   🌗 Tema automático **dia/noite**
-   ❌ Tratamento de erros (cidade inválida, falha de conexão, dados
    incompletos)
-   📱 Interface amigável
-   🆕 **Comparação entre duas cidades**
    -   Exibe temperatura, clima, umidade e vento lado a lado
    -   Layout totalmente responsivo para cards comparativos

------------------------------------------------------------------------

## 🧩 Estrutura do Projeto

    PROJETO_CLIMA/
    ├── assest/
    │   ├── css/
    │   │   └── style.css
    │   ├── img/
    │   ├── js/
    │   │   └── api.js
    │   └── tests/
    |       └── api.test.js
    ├── index.html
    ├── package.json
    ├── .gitignore
    └── README.md

------------------------------------------------------------------------

## ⚙️ Como Executar Localmente

1.  **Clone o repositório**

    ``` bash
    git clone https://github.com/andressafunes/projeto_clima.git
    ```

2.  **Acesse o diretório**

    ``` bash
    cd PROJETO_CLIMA
    ```

3.  **Abra no navegador**

    -   clique no arquivo `index.html`, ou
    -   use a extensão **Live Server** no VS Code

> 💡 A API da Open-Meteo não requer chave! É totalmente gratuita.

------------------------------------------------------------------------

## 🧠 Tecnologias Utilizadas

------------------------------------------------------------------------
  Categoria            Tecnologia                Finalidade
-------------------- ------------------------- -------------------------
  **Frontend**         HTML5, CSS3, JavaScript   Construção da interface
                       ES6+                      

  **APIs**             Open-Meteo (geocoding +   Dados de clima e
                       weather)                  geolocalização

  **Ambiente**         Node.js, VS Code          Desenvolvimento

  **Versionamento**    Git / GitHub              Controle de versões

  **Documentação**     JSDoc                     Comentários e docstrings
  ------------------------------------------------------------------------

------------------------------------------------------------------------

## 🆕 Nova Funcionalidade -- Comparação Entre Duas Cidades

O usuário pode:

-   Digitar **duas cidades diferentes**
-   Visualizar um **card comparativo**
-   Ver informações como:
    -   Temperatura atual\
    -   Umidade\
    -   Velocidade do vento\
    -   Condição do céu\


### 🔧 Funções adicionadas no código:

------------------------------------------------------------------------
  Função                         Descrição
------------------------------ -----------------------------------------
  **escolher entre buscar        Busca a previsão completa da cidade
  previsão ou comparar)**        digitada

  **exibirBusca()**              Monta e exibe o card de previsão
 
  **compararClimas(cidadeA,      Busca e compara dados entre as duas
  cidadeB)**                     cidades

  **exibirComparacao()**         Monta e exibe o card comparativo

   ------------------------------------------------------------------------

------------------------------------------------------------------------

## 🧮 Diagrama de Fluxo (Mermaid)

``` mermaid
flowchart TD
    A[Usuário] --> B[Digita 1 ou 2 cidades]
    B -->|Buscar| C[buscarDadosClima()]
    C --> D[API Geocoding]
    D --> E[API Weather]
    E -->|1 cidade| F[exibirClima()]
    E -->|2 cidades| G[compararClimas()]
    G --> H[exibirComparacao()]
    C -->|Erro| I[exibirErro()]
```

------------------------------------------------------------------------

## 🧪 Testes

``` bash
npm install
npm test
```

------------------------------------------------------------------------

## 👩‍💻 Autora

**Andressa Funes**\
Desenvolvedora em formação --- apaixonada por tecnologia, lógica e
front-end.\
Projeto desenvolvido para estudo de APIs e interfaces dinâmicas.

------------------------------------------------------------------------

## 🪪 Licença

Uso livre para fins educacionais e experimentais.\
Permitido modificar e redistribuir citando a autora.

------------------------------------------------------------------------

### ⭐ Dica

Se este projeto te ajudou, deixe uma estrela ⭐ no repositório.\
Isso fortalece a comunidade e motiva novos desenvolvedores!
# 🌦️ Previsão do Tempo

