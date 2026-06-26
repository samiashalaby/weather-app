const request = require("request");

const forecast = (latitude, longitude, callback) => {

     const url="http://api.weatherapi.com/v1/current.json?key=34780b9c1a0d412eb59110459261906&q=" + latitude + "," + longitude

     request({url , json: true }, (error, response) => {

        if (error) {
            callback(" Unable to connect to weather service.", undefined)
        } 
        else if (response.body.error) {
            callback( response.body.error.message, undefined)
        } 
        else {
            callback(undefined, response.body.current.temp_c)
        }
    })
}

module.exports = forecast;
