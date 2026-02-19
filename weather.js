
const API_KEY = '70612c5e94a981ec4d5661fca40ef33b'; 
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';


const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const weatherDisplay = document.getElementById('weatherDisplay');
const dateTime = document.getElementById('dateTime');
const cityName = document.getElementById('cityName');
const weatherIcon = document.getElementById('weatherIcon');
const temperature = document.getElementById('temperature');
const weatherCondition = document.getElementById('weatherCondition');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const feelsLike = document.getElementById('feelsLike');


function formatDateTime() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return now.toLocaleDateString('en-US', options);
}


function showLoading() {
    loading.classList.remove('hidden');
    error.classList.add('hidden');
    weatherDisplay.classList.add('hidden');
}


function hideLoading() {
    loading.classList.add('hidden');
}


function showError(message = '❌ City not found. Please try again.') {
    error.innerHTML = `<p>${message}</p>`;
    error.classList.remove('hidden');
    weatherDisplay.classList.add('hidden');
    hideLoading();
}


function showWeather() {
    weatherDisplay.classList.remove('hidden');
    error.classList.add('hidden');
    hideLoading();
}


function changeBackground(condition) {
    const body = document.body;
    body.className = ''; 
    
    const weatherType = condition.toLowerCase();
    
    if (weatherType.includes('clear')) {
        body.classList.add('clear');
    } else if (weatherType.includes('cloud')) {
        body.classList.add('clouds');
    } else if (weatherType.includes('rain') || weatherType.includes('drizzle')) {
        body.classList.add('rain');
    } else if (weatherType.includes('snow')) {
        body.classList.add('snow');
    } else if (weatherType.includes('thunder')) {
        body.classList.add('thunderstorm');
    } else if (weatherType.includes('mist') || weatherType.includes('fog') || weatherType.includes('haze')) {
        body.classList.add('mist');
    }
}


async function fetchWeather(city) {
    try {
        showLoading();
        
        
        if (API_KEY === 'YOUR_API_KEY_HERE' || API_KEY.length < 20) {
            showError(`⚠️ Please get your FREE API key from:<br><a href="https://openweathermap.org/api" target="_blank" style="color: white; text-decoration: underline;">OpenWeatherMap.org</a><br>Then add it to script.js`);
            return;
        }
        
        
        const url = `${API_URL}?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;
        console.log('Fetching:', url); 
        
        const response = await fetch(url);
        
        console.log('Response status:', response.status); 
        
        
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            console.error('API Error:', errorData); 
            
            if (response.status === 404) {
                showError('❌ City not found. Try: London, Paris, Tokyo, New York');
            } else if (response.status === 401) {
                showError(`⚠️ Invalid API key!<br>Get your FREE key from:<br><a href="https://openweathermap.org/api" target="_blank" style="color: white; text-decoration: underline;">OpenWeatherMap.org</a>`);
            } else if (response.status === 429) {
                showError('⚠️ Too many requests. Please wait a moment and try again.');
            } else {
                showError(`❌ Error ${response.status}: ${errorData.message || 'Please try again'}`);
            }
            return;
        }
        
        const data = await response.json();
        console.log('Weather data:', data); 
        displayWeather(data);
        
    } catch (err) {
        console.error('Error fetching weather:', err);
        showError('❌ Network error. Please check your internet connection.');
    }
}

function displayWeather(data) {
    
    dateTime.textContent = formatDateTime();
  
    cityName.textContent = `${data.name}, ${data.sys.country}`;
    
 
    const iconCode = data.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    weatherIcon.alt = data.weather[0].description;
    

    temperature.textContent = `${Math.round(data.main.temp)}°C`;
    
    
    weatherCondition.textContent = data.weather[0].description;
    
  
    humidity.textContent = `${data.main.humidity}%`;
    
    const windSpeedKmh = Math.round(data.wind.speed * 3.6);
    windSpeed.textContent = `${windSpeedKmh} km/h`;
    
    
    feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
    

    changeBackground(data.weather[0].main);
    
    
    showWeather();
}


function searchWeather() {
    const city = cityInput.value.trim();
    
    if (!city) {
        alert('Please enter a city name');
        return;
    }
    
    fetchWeather(city);
}


searchBtn.addEventListener('click', searchWeather);

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchWeather();
    }
});

window.addEventListener('load', () => {

});