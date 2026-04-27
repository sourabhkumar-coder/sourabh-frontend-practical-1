
const options = {
  method: 'GET',
  headers: {Authorization: 'Bearer zpka_57b29305e8714a8aa115c2ba7024daeb_245b4736'
  }
};
async function getWeatherDetails(locationKey) {
    const response = await fetch(`https://dataservice.accuweather.com/currentconditions/v1/${locationKey}`, options);
    const weatherConditions = await response.json();
    return weatherConditions[0]; 
}
async function getLocationDetails(cityName) {
    const response = await fetch(`https://dataservice.accuweather.com/locations/v1/cities/search?q=${cityName}`, options);
    const locationData = await response.json();
    return locationData[0];
}