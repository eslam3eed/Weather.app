const apikurl= 'https://api.openweathermap.org/data/2.5/weather?units=metric&q=';
const apikey ='7673eb4b1073d1b99ab3565a6542a6c1';                                    // one step               




const searchBox = document.querySelector(".search input")
const searchBtn = document.querySelector(".search button")                  // four steps
const weatherIcon = document.querySelector(".weatherIcon")


 async function cheekweather(city) {
    const respons= await fetch(apikurl + city +`&appid=${apikey}`);
    var data = await respons.json();                                         // two step
    console.log(data);



    if(respons.status == 404){
 
document.querySelector(".city").innerHTML = "city not found";           //seven
return;  
}


    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp)  + "°c";
    document.querySelector(".humiidity").innerHTML = data.main.humidity + "%";                     // three step
    document.querySelector(".wind").innerHTML = data.wind.speed + "km/s";                    

     if(data.weather[0].main == "Clouds"){
        weatherIcon.src = "./images/clouds.png";
     }else if(data.weather[0].main == "Clear"){
        weatherIcon.src = "./images/clear.png";
     }else if(data.weather[0].main == "Rain"){
        weatherIcon.src = "./images/rain.png";
     }else if(data.weather[0].main == "Drizzle"){                        // six
        weatherIcon.src = "./images/drizzle.png";
     }else if(data.weather[0].main == "Mist"){
        weatherIcon.src = "./images/mist.png";
     }
}



searchBtn.addEventListener("click", ()=>{
 cheekweather(searchBox.value);                               //five 
  
})

//  cheekweather(city);