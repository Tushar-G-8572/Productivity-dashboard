import axios from 'axios'

let api_key = import.meta.env.VITE_WEATHER_API_KEY
let city = prompt('Enter city') || import.meta.env.VITE_WEATHER_CITY;

export const getWeather = async ()=>{
    try{
       const responce = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`);
        return responce.data
    }catch(error){
        console.log(error)
    }
}

export const getMotivationApi = async ()=>{
    try{
        const responce = await axios.get("https://motivational-spark-api.vercel.app/api/quotes/random");
        return responce.data;
    }catch(error){
        console.log(error)
    }
}