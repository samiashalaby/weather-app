const forecast = require("./services/weatherService")
const geocode = require("./services/geoService")

const prompt = require("prompt-sync")()
const country = prompt(" Enter  the name of a country  ")

geocode(country, (error, Data) => {
   
    if (error) {
        console.log(" ERROR : ", error)
    }
    else
      forecast(Data.latitude, Data.longitude, (error, temperature) => {
       
        if (error) {
            console.log(" ERROR : ", error)
        }
        else{
        console.log("     WEATHER INFORMATION   ")
        console.log(" Latitude   : " + Data.latitude)
        console.log(" Longitude  : " + Data.longitude)
        console.log(" Temperature: " + temperature + "°C")
    }
       
    });
});