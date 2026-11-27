

//Get the HTML elements we'll need to work with
const cityInput = document.getElementById("cityInput");
const suggestions = document.getElementById("suggestions");
const output = document.getElementById("output");

//Every time user types , search for matching cities
cityInput.addEventListener("input", searchCities);

async function searchCities() {

    //Get what user types and remove any spaces before or after it
     const city = cityInput.value.trim();

     //If input is empty clear everything and stop
     if (city === "") {
        suggestions.innerHTML = "";
        output.innerHTML = "";
        return;
    }

    
//Build the API URL using user's input
const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=10`;

console.log(url);
//Send a request to the Geocoding API
const response = await fetch(url);
//Cpnvert the API response to a JS object
const data = await response.json();

console.log(data);

console.log(data.results);

//If the API can't find any matching cities tell the user
if (!data.results || data.results.length === 0) {
    output.textContent = "City not found";
    return;
}

//Store only unique cities
const uniqueResults = [];

console.log(data.results.length);

//Remove old suggestions before showing new ones 
suggestions.innerHTML = "";
output.innerHTML = "";

for (const result of data.results) {

    //Check for duplicate results
    const alreadyExists = uniqueResults.some(city =>
        city.latitude === result.latitude &&
        city.longitude === result.longitude
    );

    if (!alreadyExists) {
        uniqueResults.push(result);
    }
}

for (const result of uniqueResults) {

   
    console.log(result);
    //Create a new <div> for one suggestion
    const suggestion = document.createElement("div");
    //Show the city's name and country
    suggestion.textContent = `${result.name}, ${result.admin1 ??""}, ${result.country}`;
   //Add a CSS class so we can style it later 
    suggestion.classList.add("suggestion");
    //put the suggestion on the page
    suggestions.appendChild(suggestion);

    //Make suggestions clickable
    suggestion.addEventListener("click", () => {

        //Clear suggestions
        cityInput.value = `${result.name}, ${result.country}`;
        suggestions.innerHTML = "";

//Get the location for the city entered by the user 
console.log(result.latitude);
console.log(result.longitude);

getWeather(result.latitude,
     result.longitude, 
     result.name,
     result.admin1,
     result.country);
    });
}

console.log("Suggestions added");
}

const weatherDescription = {
     0: "☀️ Clear Sky",
    1: "🌤️ Mainly Clear",
    2: "⛅ Partly Cloudy",
    3: "☁️ Overcast",
    45: "🌫️ Fog",
    48: "🌫️ Depositing Fog",
    51: "🌦️ Light Drizzle",
    53: "🌦️ Moderate Drizzle",
    55: "🌦️ Dense Drizzle",
    61: "🌧️ Rain",
    63: "🌧️ Moderate Rain",
    65: "🌧️ Heavy Rain",
    71: "🌨️ Snow",
    73: "🌨️ Moderate Snow",
    75: "❄️ Heavy Snow",
    80: "🌦️ Rain Showers",
    81: "🌧️ Moderate Showers",
    82: "🌧️ Violent Rain Showers",
    95: "⛈️ Thunderstorm"
}

async function getWeather(latitude, longitude, cityName, admin1, country) {
    //Build the API URL based on the data of the user's input
    const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,weather_code`;
    //Get response from the API
    const response = await fetch(weatherURL);
    //Convert response to JS object
    const data = await response.json();

    console.log(data);
//Get the weather information for the location
    const temp = data.current.temperature_2m;
    const windSpeed = data.current.wind_speed_10m;
    const unit = data.current_units.temperature_2m;
    const weatherCode = data.current.weather_code;

    console.log(temp);
    console.log(windSpeed);
    console.log(unit);
    console.log(weatherCode);

    const weather = weatherDescription[weatherCode];
    //Dispay the weather information to the user 
    output.innerHTML = `
    <div class ="weather-card">

    <h2>${cityName}, ${admin1 ?? ""} ${country}</h2>
    
    <h3>${weather}</h3>
    
     <p>🌡 Temperature: ${temp}${unit}</p>

    <p>💨 Wind Speed: ${windSpeed} km/h </p>

    </div>
`;
    
}



   
