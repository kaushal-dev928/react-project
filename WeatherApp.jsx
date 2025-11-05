import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";


export default function WeatherApp() {
    const [WeatherInfo, setWeatherInfo] = useState({
        city: "Saoli",
        feelsLike: 23.26,
        humidity: 87,
        temp: 22.67,
        tempMax: 22.67,
        tempmin: 22.67,
        weather: "broken clouds"
    });

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    };

    return (
        <div style={{textAlign: "center" }}>
            <h2>Weather App by Delta</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={WeatherInfo}/>
        </div>
    );
}