async function getWeather(){

    const city =
    document.getElementById("cityInput").value;

    const apiKey = "YOUR_API_KEY";

    const apiUrl =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response =
    await fetch(apiUrl);

    const data =
    await response.json();

    document.getElementById("temp")
    .innerHTML =
    `${Math.round(data.main.temp)}°C`;

    document.getElementById("city")
    .innerHTML =
    data.name;

    document.getElementById("condition")
    .innerHTML =
    data.weather[0].main;

    document.getElementById("humidity")
    .innerHTML =
    `${data.main.humidity}%`;

    document.getElementById("wind")
    .innerHTML =
    `${data.wind.speed} km/h`;

    const icon =
    data.weather[0].icon;

    document.getElementById("weatherIcon")
    .src =
`https://openweathermap.org/img/wn/${icon}@2x.png`;

}

/* Live Time */

function updateTime(){

    const now = new Date();

    const time =
    now.toLocaleTimeString([],{
        hour: '2-digit',
        minute: '2-digit'
    });

    const date =
    now.toLocaleDateString([],{
        weekday: 'long',
        month: 'short',
        day: 'numeric'
    });

    document.getElementById("time")
    .innerHTML = time;

    document.getElementById("date")
    .innerHTML = date;
}

setInterval(updateTime, 1000);

updateTime();

/* Greeting */

const hour = new Date().getHours();

let greeting = "Welcome 👋";

if(hour < 12){

    greeting = "Good Morning ☀️";

}else if(hour < 18){

    greeting = "Good Afternoon 🌤️";

}else{

    greeting = "Good Evening 🌙";
}

document.getElementById("greeting")
.innerHTML = greeting;