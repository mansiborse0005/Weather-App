import { useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";


export default function WeatherApp () {
    const [weatherInfo , setWeatherInfo] = useState({
        city: "Wanderland",
        feelsLike: 32.82,
        humidity: 69,
        temp: 29.13,
        tempMax: 29.13,
        tempMin: 29.13,
        weather: "overcast clouds"
    });

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }

    return (
        <div style={{textAlign:"center"}}>
            <h2>Weather App by Miss Mansi Borse</h2>
            <SearchBox updateInfo={updateInfo} />
            <InfoBox info={weatherInfo} />
        </div>
    )
}