# 🌤️ Weather Now - Clima e Geolocalização Automática

![Versão](https://img.shields.io/badge/version-1.0.0-blue)
![Status](https://img.shields.io/badge/status-concluido-brightgreen)
![Linguagem](https://img.shields.io/badge/javascript-ES6+-yellow)

O **Weather Now** é uma aplicação web de alta fidelidade visual e funcional, desenvolvida como projeto prático para a disciplina de **Programação para a Internet**. O foco do projeto é a integração de APIs modernas do navegador com serviços de terceiros para fornecer dados meteorológicos precisos com uma experiência de usuário (UX) de nível premium.

---

## 🎯 Objetivo do Projeto

Desenvolver uma aplicação funcional que demonstre o domínio de tecnologias front-end "Vanilla" (HTML, CSS e JavaScript puro) para a disciplina de **Programação para a Internet** (Fatec Itu - GTI), focando em:
- 🌐 Integração assíncrona com APIs REST.
- 🏗️ Manipulação avançada do DOM.
- 📱 Experiência de usuário responsiva e acessível.
- 💾 Persistência de dados em cache local.

---

## 🚀 Funcionalidades Principais

- **📍 Geolocalização em Tempo Real**: Ao iniciar, o app detecta automaticamente a posição do usuário para exibir o clima local sem cliques extras.
- **🔍 Busca Preditiva com Validação**: Sistema de busca manual de cidades que valida campos vazios antes de processar a requisição.
- **🌡️ Dashboards de Dados**: Exibição centralizada de temperatura, sensação térmica, umidade e velocidade do vento.
- **🎨 UI Dinâmica (Theme Switching)**: O plano de fundo e as cores do card mudam automaticamente de acordo com as condições climáticas (Céu limpo, Chuva, Nuvens, Calor extremo).
- **📜 Histórico de Consultas**: Persistência das últimas 5 cidades pesquisadas utilizando `localStorage`, permitindo a exclusão individual de itens.
- **⚠️ Custom Modal System**: Substituição de alertas nativos do navegador por modais estilizados em *Glassmorphism* para melhor integração visual e gestão de foco.

---

## 🛠️ Tecnologias e Ferramentas

- **HTML5**: Estrutura semântica e acessível.
- **CSS3 (Modern UI)**:
  - **Glassmorphism**: Efeitos de desfoque e transparência.
  - **Flexbox & Grid**: Layouts resilientes e centralização absoluta.
  - **Responsive Design**: Estratégia Mobile-First (90% width no mobile, max 450px no desktop).
- **JavaScript (ES6+)**:
  - **Fetch API**: Consumo da API OpenWeatherMap.
  - **Geolocation API**: Identificação de coordenadas do usuário.
  - **Web Storage**: Gerenciamento de histórico local.
- **OpenWeatherMap**: Provedor de dados climáticos globais.

---

## 📐 Diretrizes de Design (UI/UX)

O projeto foi refatorado sob a ótica de um especialista em design para garantir:
1. **Hierarquia Visual**: Temperatura e ícones em destaque para leitura rápida.
2. **Respiro Visual**: Card centralizado com sombras suaves para profundidade.
3. **Feedback de Foco**: Após fechar um alerta de erro, o foco do teclado retorna automaticamente para o campo de busca, otimizando o fluxo de correção.

---

## 🔧 Como Executar

Siga os passos abaixo para rodar o projeto localmente:

### 1. Clonar o Repositório
```bash
git clone https://github.com/seu-usuario/weather-now.git
```

### 2. Configurar a Chave de API (Obrigatório) 🔑
> **IMPORTANTE:** Este projeto utiliza a API do OpenWeatherMap. Para que os dados climáticos carreguem, você **precisa** de uma chave de API válida.

1. Acesse o site [OpenWeatherMap](https://openweathermap.org/).
2. Crie uma conta gratuita e gere sua `API Key` na seção "My API Keys".
3. Abra o arquivo `script.js` no seu editor de código.
4. Localize a linha `const API_KEY = 'd3a2c3aa65de26f000161ef89c52fba0';` e certifique-se de que a chave está correta.

### 3. Abrir o Projeto
- Simplesmente abra o arquivo `index.html` diretamente em seu navegador favorito (Chrome, Edge, Firefox ou Safari).

---

## 📁 Estrutura de Pastas

```text
/
├── index.html      # Documento principal e estrutura de modais
├── style.css       # Estilização premium e media queries
├── script.js      # Inteligência do app (API, Geo e Persistência)
└── README.md       # Documentação técnica (este arquivo)
```

---

## 🎓 Créditos e Instituição

Projeto acadêmico desenvolvido por:
- **Autor**: [Seu Nome]
- **Disciplina**: Programação para a Internet
- **Instituição**: Fatec Itu - Gestão de Tecnologia da Informação (GTI)
- **Data**: Abril de 2026
