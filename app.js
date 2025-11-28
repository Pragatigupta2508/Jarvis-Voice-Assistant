const btn = document.querySelector('.talk');
const content = document.querySelector('.content');

function speak(text) {
    const text_speak = new SpeechSynthesisUtterance(text);

    text_speak.rate = 1;
    text_speak.volume = 1;
    text_speak.pitch = 1;

    window.speechSynthesis.speak(text_speak);
}

function wishMe() {
    var day = new Date();
    var hour = day.getHours();

    if (hour >= 0 && hour < 12) {
        speak("Good Morning Pragati...");
    } else if (hour >= 12 && hour < 17) {
        speak("Good Afternoon Pragati...");
    } else {
        speak("Good Evening Pragati...");
    }
}

window.addEventListener('load', () => {
    speak("Initializing JARVIS...");
    wishMe();
});

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

recognition.onresult = (event) => {
    const currentIndex = event.resultIndex;
    const transcript = event.results[currentIndex][0].transcript;
    content.textContent = transcript;
    takeCommand(transcript.toLowerCase());
};

btn.addEventListener('click', () => {
    content.textContent = "Listening...";
    recognition.start();
});

function takeCommand(message) {
    if (message.includes('hey') || message.includes('hello')) {
        speak("Hello Pragati, How May I Help You?");
    } else if (message.includes("open google")) {
        window.open("https://google.com", "_blank");
        speak("Opening Google...");
    } else if (message.includes("open youtube")) {
        window.open("https://youtube.com", "_blank");
        speak("Opening Youtube...");
    } else if (message.includes("open facebook")) {
        window.open("https://facebook.com", "_blank");
        speak("Opening Facebook...");
    } else if (message.includes('what is') || message.includes('who is') || message.includes('what are')) {
        window.open(`https://www.google.com/search?q=${message.replace(" ", "+")}`, "_blank");
        const finalText = "This is what I found on the internet regarding " + message;
        speak(finalText);
    } else if (message.includes('wikipedia')) {
        window.open(`https://en.wikipedia.org/wiki/${message.replace("wikipedia", "").trim()}`, "_blank");
        const finalText = "This is what I found on Wikipedia regarding " + message;
        speak(finalText);
    } else if (message.includes('time')) {
        const time = new Date().toLocaleString(undefined, { hour: "numeric", minute: "numeric" });
        const finalText = "The current time is " + time;
        speak(finalText);
    } else if (message.includes('date')) {
        const date = new Date().toLocaleString(undefined, { month: "short", day: "numeric" });
        const finalText = "Today's date is " + date;
        speak(finalText);
    } else if (message.includes('calculator')) {
        window.open('Calculator:///');
        const finalText = "Opening Calculator";
        speak(finalText);
    }  else if (message.includes("open spotify")) {
    speak("Opening Spotify App...");
    window.location.href = "spotify:";}
     else if (message.includes("weather")) {
    speak("Fetching latest weather for you...");
    getWeather();

} else if (message.includes("joke")) {
    speak("Here is a funny joke for you...");
    tellJoke();}
//     else if (message.includes("play")) {
//     let song = message.replace("play", "").trim();
//     speak(`Playing ${song}`);
//     window.open(`https://music.youtube.com/search?q=${song.replace(" ", "+")}`, "_blank");
// }
else if (message.includes("play music")) {
    speak("Playing music on Spotify");
    window.location.href = "spotify:playlist:37i9dQZF1DXcBWIGoYBM5M"; 
}




    else {
        window.open(`https://www.google.com/search?q=${message.replace(" ", "+")}`, "_blank");
        const finalText = "I found some information for " + message + " on Google";
        speak(finalText);
    }
}
// WEATHER FUNCTION
function getWeather() {
    const apiKey = "YOUR_API_KEY_HERE"; 
    const city = "Ghaziabad"; // or dynamic later
    
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
    .then(response => response.json())
    .then(data => {
        let temp = data.main.temp;
        let desc = data.weather[0].description;

        speak(`The weather in ${city} is ${desc} and ${temp} degree Celsius.`);
    })
    .catch(() => speak("Sorry, I couldn't fetch weather details right now."));
}
// JOKE FUNCTION
function tellJoke() {
    fetch("https://official-joke-api.appspot.com/random_joke")
    .then(res => res.json())
    .then(data => {
        speak(data.setup);
        setTimeout(() => speak(data.punchline), 1500);
    })
    .catch(() => speak("Sorry, I couldn't find a joke right now."));
}
