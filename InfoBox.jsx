import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';

export default function InfoBox({ info }) {
    const INIT_URL = "https://plus.unsplash.com/premium_photo-1711181595428-ed710df7c546?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGJyb2tlbiUyMGNsb3Vkc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=1000"

    const HOT_URL = "https://images.unsplash.com/photo-1447601932606-2b63e2e64331?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=679";
    const COLD_URL = "https://images.unsplash.com/photo-1668531387310-9c3c2f272d52?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170";
    const RAIN_URL = "https://images.unsplash.com/photo-1438449805896-28a666819a20?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170";

    return (
        <div className="InfoBox">
            <div className="cardContainer">
                <Card sx={{ maxWidth: 345 }}>
                   <CardMedia sx={{ height: 140 }} image={info.humidity > 80 ? RAIN_URL : info.temp > 15 ? HOT_URL: COLD_URL }title="green iguana"/>
                   <CardContent>
                     <Typography gutterBottom variant="h5" component="div">
                       {info.city} {info.humidity > 80 ? <ThunderstormIcon/>: info.temp > 15 ? <SunnyIcon/>: <AcUnitIcon/> }
                     </Typography>
                     <Typography variant="body2"  color= "text.secondary" component={"span"}>
                       <p>Tempearature = {info.temp}&deg;C</p>
                       <p>Humidity = {info.humidity}</p>
                       <p>Min Temp = {info.tempMin}&deg;C</p>
                       <p>Max Temp = {info.tempMax}&deg;C</p>
                       <p>
                        The Weather can be described as <i>{info.weather}</i> and feels like ={info.feelsLike}&deg;C
                      </p>
                     </Typography>
                   </CardContent>
                </Card>
            </div>
        </div>
    );
}