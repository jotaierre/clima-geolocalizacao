/**
 * @file script.js
 * @description Lógica Premium para o Clima Agora - UI/UX Optimized.
 * @author UI/UX & Front-end Specialist
 */

const API_KEY = 'd3a2c3aa65de26f000161ef89c52fba0'; 
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// DOM Elements
const weatherForm = document.getElementById('weather-form');
const cityInput = document.getElementById('city-input');
const geoBtn = document.getElementById('geo-btn');
const weatherResult = document.getElementById('weather-result');
const historyBody = document.getElementById('history-body');

// Modal Elements
const modalOverlay = document.getElementById('modal-overlay');
const modalMessage = document.getElementById('modal-message');
const modalCloseBtn = document.getElementById('modal-close-btn');

/**
 * Inicialização
 */
document.addEventListener('DOMContentLoaded', () => {
    renderHistory();
    autoGeolocation();
});

/**
 * Sistema de Modal Customizado
 * @param {string} message - Mensagem a ser exibida
 */
function showModal(message) {
    modalMessage.textContent = message;
    modalOverlay.classList.remove('hidden');
}

function closeModal() {
    modalOverlay.classList.add('hidden');
    cityInput.focus(); // Retorna o foco para o campo de busca
}

modalCloseBtn.addEventListener('click', closeModal);

// Fecha modal ao clicar fora dele
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
});

/**
 * Validação e Busca Manual
 */
weatherForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const city = cityInput.value.trim();

    if (!city) {
        showModal('Por favor, digite o nome de uma cidade para pesquisar.');
        return;
    }

    await fetchWeather({ q: city });
    cityInput.value = ''; 
});

/**
 * Geolocalização
 */
async function autoGeolocation() {
    if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;
                await fetchWeather({ lat: latitude, lon: longitude });
            },
            () => console.warn('Geolocalização inicial negada.')
        );
    }
}

geoBtn.addEventListener('click', () => {
    if ("geolocation" in navigator) {
        geoBtn.classList.add('loading');
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;
                await fetchWeather({ lat: latitude, lon: longitude });
                geoBtn.classList.remove('loading');
            },
            (error) => {
                showModal('Não foi possível obter sua localização: ' + error.message);
                geoBtn.classList.remove('loading');
            }
        );
    }
});

/**
 * Core de Busca e Renderização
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
            throw new Error('Erro ao buscar dados. Tente novamente mais tarde.');
        }

        const data = await response.json();
        const info = {
            id: Date.now(),
            name: data.name,
            country: data.sys.country,
            temp: Math.round(data.main.temp),
            feelsLike: Math.round(data.main.feels_like),
            description: data.weather[0].description,
            humidity: data.main.humidity,
            wind: data.wind.speed,
            icon: data.weather[0].icon,
            condition: data.weather[0].main,
            date: new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })
        };

        updateUI(info);
        saveHistory(info);

    } catch (error) {
        showModal(error.message);
    }
}

function updateUI(info) {
    weatherResult.classList.remove('hidden');
    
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

function updateTheme(info) {
    let theme = 'bg-default';
    const condition = info.condition.toLowerCase();

    if (info.temp > 28) theme = 'bg-hot';
    else if (condition.includes('clear')) theme = 'bg-clear';
    else if (condition.includes('cloud')) theme = 'bg-clouds';
    else if (condition.includes('rain') || condition.includes('drizzle')) theme = 'bg-rain';

    document.body.className = theme;
}

/**
 * Persistência e Histórico
 */
function saveHistory(info) {
    const history = JSON.parse(localStorage.getItem('weatherHistory')) || [];
    if (history.length > 0 && history[0].name === info.name) return;
    
    history.unshift(info);
    localStorage.setItem('weatherHistory', JSON.stringify(history.slice(0, 5)));
    renderHistory();
}

function renderHistory() {
    const history = JSON.parse(localStorage.getItem('weatherHistory')) || [];
    historyBody.innerHTML = '';

    history.forEach((item, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${item.name}</strong></td>
            <td>${item.temp}°</td>
            <td style="opacity: 0.6">${item.date}</td>
            <td style="text-align: right">
                <button class="btn-delete-ios" onclick="deleteItem(${index})">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </td>
        `;
        historyBody.appendChild(row);
    });
}

window.deleteItem = (index) => {
    const history = JSON.parse(localStorage.getItem('weatherHistory')) || [];
    history.splice(index, 1);
    localStorage.setItem('weatherHistory', JSON.stringify(history));
    renderHistory();
};
