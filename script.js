/**
 * @file script.js
 * @description Lógica premium para o site de clima com Geolocalização e Glassmorphism.
 * @author Senior Front-end Developer
 */

const API_KEY = 'd3a2c3aa65de26f000161ef89c52fba0'; // Nota: Em produção, use variáveis de ambiente.
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Seletores do DOM - Agrupados por contexto
const elements = {
    form: document.getElementById('weather-form'),
    cityInput: document.getElementById('city-input'),
    geoBtn: document.getElementById('geo-btn'),
    weatherResult: document.getElementById('weather-result'),
    historyBody: document.getElementById('history-body'),
    
    // Modais
    welcomeModal: document.getElementById('welcome-modal'),
    btnAllowGeo: document.getElementById('btn-allow-geo'),
    btnDenyGeo: document.getElementById('btn-deny-geo'),
    
    errorModal: document.getElementById('modal-overlay'),
    errorMessage: document.getElementById('modal-message'),
    errorCloseBtn: document.getElementById('modal-close-btn')
};

/**
 * Inicialização da Aplicação
 */
document.addEventListener('DOMContentLoaded', () => {
    renderHistory();
    checkFirstVisit();
    setupEventListeners();
});

/**
 * Configuração de Event Listeners
 */
function setupEventListeners() {
    // Busca Manual
    elements.form.addEventListener('submit', handleManualSearch);

    // Botão de Geolocalização Manual
    elements.geoBtn.addEventListener('click', () => handleGeolocation(true));

    // Ações do Modal de Boas-vindas
    elements.btnAllowGeo.addEventListener('click', () => {
        hideModal(elements.welcomeModal);
        handleGeolocation();
    });

    elements.btnDenyGeo.addEventListener('click', () => {
        hideModal(elements.welcomeModal);
        elements.cityInput.focus();
    });

    // Ações do Modal de Erro
    elements.errorCloseBtn.addEventListener('click', () => hideModal(elements.errorModal));
    elements.errorModal.addEventListener('click', (e) => {
        if (e.target === elements.errorModal) hideModal(elements.errorModal);
    });
}

/**
 * Gerenciamento de Visibilidade de Modais
 */
function showModal(modalElement, message = '') {
    if (message) elements.errorMessage.textContent = message;
    modalElement.classList.remove('hidden');
}

function hideModal(modalElement) {
    modalElement.classList.add('hidden');
    if (modalElement === elements.errorModal) elements.cityInput.focus();
}

/**
 * Lógica de Boas-vindas e Cache de Decisão
 */
function checkFirstVisit() {
    const hasDecided = localStorage.getItem('geoPermissionDecided');
    if (!hasDecided) {
        showModal(elements.welcomeModal);
    } else if (localStorage.getItem('geoPermissionGranted') === 'true') {
        handleGeolocation();
    }
}

/**
 * Busca Manual de Cidade
 */
async function handleManualSearch(e) {
    e.preventDefault();
    const city = elements.cityInput.value.trim();

    if (!city) {
        showModal(elements.errorModal, 'Por favor, digite o nome de uma cidade para pesquisar.');
        return;
    }

    await fetchWeather({ q: city });
    elements.cityInput.value = '';
}

/**
 * Sistema de Geolocalização
 * @param {boolean} isManual - Se foi disparado pelo clique no ícone
 */
async function handleGeolocation(isManual = false) {
    if (!("geolocation" in navigator)) {
        showModal(elements.errorModal, 'Seu navegador não suporta geolocalização.');
        return;
    }

    if (isManual) elements.geoBtn.classList.add('loading');

    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const { latitude, longitude } = position.coords;
            localStorage.setItem('geoPermissionDecided', 'true');
            localStorage.setItem('geoPermissionGranted', 'true');
            
            await fetchWeather({ lat: latitude, lon: longitude });
            if (isManual) elements.geoBtn.classList.remove('loading');
        },
        (error) => {
            localStorage.setItem('geoPermissionDecided', 'true');
            localStorage.setItem('geoPermissionGranted', 'false');
            
            if (isManual) {
                showModal(elements.errorModal, `Não foi possível obter sua localização: ${error.message}`);
                elements.geoBtn.classList.remove('loading');
            }
            console.warn('Geolocalização negada ou falhou:', error.message);
        },
        { timeout: 10000 }
    );
}

/**
 * Core de Requisição à API (OpenWeatherMap)
 * @param {Object} params - Parâmetros de busca (q ou lat/lon)
 */
async function fetchWeather(params) {
    const query = new URLSearchParams({
        ...params,
        appid: API_KEY,
        units: 'metric',
        lang: 'pt_br'
    });

    try {
        const response = await fetch(`${BASE_URL}?${query.toString()}`);

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('Cidade não encontrada. Verifique a ortografia e tente novamente.');
            }
            throw new Error('Erro ao conectar com o serviço de clima. Tente novamente.');
        }

        const data = await response.json();
        const weatherInfo = processWeatherData(data);
        
        updateUI(weatherInfo);
        saveHistory(weatherInfo);

    } catch (error) {
        showModal(elements.errorModal, error.message);
    }
}

/**
 * Processamento e Higienização de Dados
 */
function processWeatherData(data) {
    return {
        id: Date.now(),
        name: data.name,
        country: data.sys.country,
        temp: Math.round(data.main.temp),
        feelsLike: Math.round(data.main.feels_like),
        description: data.weather[0].description,
        humidity: data.main.humidity,
        wind: Math.round(data.wind.speed * 3.6), // Convertendo m/s para km/h
        icon: data.weather[0].icon,
        condition: data.weather[0].main,
        date: new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })
    };
}

/**
 * Atualização Dinâmica da Interface
 */
function updateUI(info) {
    elements.weatherResult.classList.remove('hidden');

    document.getElementById('res-city-name').textContent = info.name;
    document.getElementById('res-country').textContent = info.country;
    document.getElementById('res-temp').textContent = info.temp;
    document.getElementById('res-feels-like').textContent = `${info.feelsLike}°`;
    document.getElementById('res-description').textContent = info.description;
    document.getElementById('res-humidity').textContent = `${info.humidity}%`;
    document.getElementById('res-wind').textContent = `${info.wind} km/h`;

    const iconUrl = `https://openweathermap.org/img/wn/${info.icon}@4x.png`;
    document.getElementById('weather-icon').src = iconUrl;

    updateTheme(info);
}

/**
 * Gerenciamento de Temas Visuais baseados no Clima
 */
function updateTheme(info) {
    const condition = info.condition.toLowerCase();
    let theme = 'bg-default';

    if (info.temp > 28) {
        theme = 'bg-hot';
    } else if (condition.includes('clear')) {
        theme = 'bg-clear';
    } else if (condition.includes('cloud')) {
        theme = 'bg-clouds';
    } else if (condition.includes('rain') || condition.includes('drizzle') || condition.includes('thunderstorm')) {
        theme = 'bg-rain';
    }

    document.body.className = theme;
}

/**
 * Persistência e Histórico (LocalStorage)
 */
function saveHistory(info) {
    const history = JSON.parse(localStorage.getItem('weatherHistory')) || [];
    
    // Evita duplicatas consecutivas
    if (history.length > 0 && history[0].name === info.name) return;

    history.unshift(info);
    localStorage.setItem('weatherHistory', JSON.stringify(history.slice(0, 5)));
    renderHistory();
}

function renderHistory() {
    const history = JSON.parse(localStorage.getItem('weatherHistory')) || [];
    elements.historyBody.innerHTML = '';

    history.forEach((item, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${item.name}</strong></td>
            <td>${item.temp}°</td>
            <td style="opacity: 0.6">${item.date}</td>
            <td style="text-align: right">
                <button class="btn-delete-ios" onclick="deleteHistoryItem(${index})" aria-label="Remover">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </td>
        `;
        elements.historyBody.appendChild(row);
    });
}

/**
 * Exposição Global para Eventos Inline (necessário para o histórico dinâmico)
 */
window.deleteHistoryItem = (index) => {
    const history = JSON.parse(localStorage.getItem('weatherHistory')) || [];
    history.splice(index, 1);
    localStorage.setItem('weatherHistory', JSON.stringify(history));
    renderHistory();
};
