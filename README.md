# 🌤️ Weather Now - Clima e Geolocalização Automática.

**Instituição:** Fatec Itu - Gestão de Tecnologia da Informação (GTI)  
**Disciplina:** Programação para a Internet  
**Orientador:** Prof. Me. Ricardo Roberto Leme  
**Autores:** [Jair Cardoso do Nascimento](https://github.com/jotaierre) & Tiago Ferreira da Silva  

---

![Status](https://img.shields.io/badge/Status-Concluído-brightgreen)
![JS](https://img.shields.io/badge/JavaScript-ES6+-yellow)
![Deploy](https://img.shields.io/badge/GitHub-Pages-blue)

## 📝 Sobre o Projeto
O **Weather Now** é uma aplicação web funcional focada em automação e consumo de dados em tempo real. O projeto demonstra a integração entre a **Geolocation API** nativa do navegador e a API externa **OpenWeatherMap**, proporcionando uma experiência de "Zero-Click UI", onde o usuário recebe informações climáticas locais imediatamente ao acessar o site.

## 🚀 Funcionalidades Principais
* **📍 Geolocalização Automática:** Solicita permissão e detecta a posição do usuário no carregamento inicial (`window.onload`).
* **🌡️ Clima em Tempo Real:** Exibição de temperatura, umidade, velocidade do vento e descrição das condições meteorológicas.
* **🔍 Busca Manual com Validação:** Permite pesquisar outras cidades com tratamento de erros para campos vazios ou nomes inexistentes.
* **⚠️ Sistema de Popups:** Substituição de alertas nativos por modais customizados, garantindo uma interface mais profissional e coesa.
* **📱 Design Responsivo:** Layout centralizado e adaptável para Desktop e dispositivos móveis (Mobile-First).

## 🛠️ Tecnologias Utilizadas
| Ferramenta | Descrição |
| :--- | :--- |
| **HTML5** | Estruturação semântica da aplicação. |
| **CSS3** | Estilização moderna, Flexbox e Responsividade. |
| **JavaScript (ES6+)** | Lógica assíncrona, Fetch API e Geolocalização. |
| **OpenWeatherMap** | API provedora dos dados climáticos. |

## 🔧 Como Executar o Projeto

1.  **Clonagem do Repositório:**
    ```bash
    git clone [https://github.com/jotaierre/clima-geolocalizacao.git](https://github.com/jotaierre/clima-geolocalizacao.git)
    ```
2.  **Configuração da API:**
    * O projeto utiliza uma chave de API para acessar os dados. Certifique-se de que a variável `apiKey` no arquivo `script.js` contém uma chave válida do [OpenWeatherMap](https://openweathermap.org/).
3.  **Acesso Local:**
    * Basta abrir o arquivo `index.html` em qualquer navegador moderno.
    * **Nota:** É necessário autorizar o compartilhamento de localização no navegador para que a função automática funcione corretamente.

## 📁 Estrutura de Arquivos
```text
├── index.html   # Estrutura e Modais
├── style.css    # Estilização e Media Queries
├── script.js    # Lógica, API e Geolocalização
└── README.md    # Documentação (este arquivo)