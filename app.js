//const request = require('request')
const geocode = require('./utils/geocode')
const forecast = require('./utils/forecast')

//const url = 'https://api.apilayer.net/weatherstack/current?access_key=89b3051c82878f75edb204642857df74&query=37.8267,-122.4233'
//  const url = 'https://api.apilayer.net/weatherstack/current?access_key=89b3051c82878f75edb204642857df74&query=California&units=f' //Oklahoma%20City

//  request({ url: url, json: true }, (error, response) => {
//     if (error) {
//         console.log('Unable to connect to weather service!')
//     } else if (response.body.error) {
//         console.log('Unable to find location')
//     } else {
//         console.log(response.body.current.weather_descriptions[0] + ". It is currently " + response.body.current.temperature + " degress out.  It feels like " + response.body.current.feelslike + " degress out.")
//         console.log("There is a " + response.body.current.precip + "% chance of rain.")
//     }    

//     //console.log(response)
//     //const data = JSON.parse(response.body)
//     //console.log(data.current)
//     //console.log(response.body.current)
 
//  })

// Geocoding
//  const geocode = 'https://api.mapbox.com/geocoding/v5/mapbox.places/Oklahoma%20City.json?access_token=pk.eyJ1IjoiZmVsaXpwaWVzIiwiYSI6ImNteHFuaWxnZzBlemUyeXB4bjhyY2VuYnQifQ.GDsvGC85AAG5XTmxAea6tQ&limit=1'

//  request({ url: geocode, json: true }, (error, response) => {
//     if (error) {
//         console.log('Unable to connect to location services!')
//     } else if (response.body.features.length === 0) {
//         console.log('Unable to find location. Try another search.')
//     } else {    
//      const latitude = response.body.features[0].center[1]        
//      const longitude = response.body.features[0].center[0]        
//      console.log(latitude, longitude)
//     }
 
//  })

// console.log('Starting up')

// setTimeout(() => {
//     console.log('Two seconds!')
// }, 2000)

// setTimeout(() => {
//     console.log('Zero seconds!')
// }, 0)

// const listLocations = (locations) => {
//     locations.forEach((location) => {
//         console.log(location)
//     })
// }

// const myLocations = ['Philly','NYC']

// listLocations(myLocations)

// console.log('Finishing up')

//console.log(process.argv)

const address = process.argv[2]

if (!address) {
    console.log('Please provide an address')
} else {
    geocode(address, (error, { latitude, longitude, location } = {}) => {
        if (error) {
            return console.log(error)
        } 

        forecast(latitude, longitude, (error, forecastData) => {
            if (error) {
                return console.log(error)            
            }

            console.log(location)
            console.log(forecastData)
        }) 
    })
}
