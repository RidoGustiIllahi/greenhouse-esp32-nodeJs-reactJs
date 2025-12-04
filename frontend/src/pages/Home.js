import '../App.css';
import axios from 'axios';
import { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
} from "chart.js";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend
);

function Home() {

    const [sensorDhtData, setSensorDhtData] = useState([]);
    const [sensorLdrData, setSensorLdrData] = useState([]);
    const [sensorSoilData, setSensorSoilData] = useState([]);

    const fetchDhtData = () => {
        axios.get(`http://localhost:3001/sensor_dht?t=${Date.now()}`)
            .then((response) => {
                const newestData = response.data.slice(-10);
                setSensorDhtData(newestData);
            })
            .catch(err => console.log("ERR FETCH:", err));
    };

    const fetchLdrData = () => {
        axios.get(`http://localhost:3001/sensor_ldr?t=${Date.now()}`)
            .then((response) => {
                const newestData = response.data.slice(-10);
                setSensorLdrData(newestData);
            })
            .catch(err => console.log("ERR LDR:", err));
    };

    const fetchSoilData = () => {
        axios.get(`http://localhost:3001/sensor_soil?t=${Date.now()}`)
            .then(res => {
                const newestData = res.data.slice(-10);
                setSensorSoilData(newestData);
            })
            .catch(err => console.log("ERR SOIL:", err));
    };

    useEffect(() => {
        fetchDhtData();
        fetchLdrData();
        fetchSoilData();

        const interval = setInterval(() => {
            fetchDhtData();
            fetchLdrData();
            fetchSoilData();
        }, 3000);

        return () => clearInterval(interval);
    }, []);


    const tempChartData = {
        labels: sensorDhtData.map(
            d => new Date(d.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        ),
        datasets: [
            {
                label: "Temperature (°C)",
                data: sensorDhtData.map(d => d.temperature),
                borderColor: "red",
                borderWidth: 2,
            }
        ]
    };

    const humidityChartData = {
        labels: sensorDhtData.map(
            d => new Date(d.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        ),
        datasets: [
            {
                label: "Humidity (%)",
                data: sensorDhtData.map(d => d.humidity),
                borderColor: "blue",
                borderWidth: 2,
            }
        ]
    };

    const ldrChartData = {
        labels: sensorLdrData.map(
            d => new Date(d.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        ),
        datasets: [
            {
                label: "LDR Value",
                data: sensorLdrData.map(d => d.lux),
                borderColor: "green",
                borderWidth: 2,
            }
        ]
    };
    const soilChartData = {
        labels: sensorSoilData.map(
            d => new Date(d.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        ),
        datasets: [
            {
                label: "Soil Moisture",
                data: sensorSoilData.map(d => d.moisture),
                borderColor: "brown",
                borderWidth: 2,
            }
        ]
    };

    return (
        <div className="Home">
            <h2>Dash</h2>

            <div style={{
                display: "flex",
                justifyContent: "center",
                gap: "40px",
                marginTop: "20px",
                flexWrap: "wrap"
            }}>
                <div style={{ width: "45%", minWidth: "300px" }}>
                    <h3 style={{ textAlign: "center" }}>Temperature Over Time</h3>
                    <Line data={tempChartData} />
                </div>

                <div style={{ width: "45%", minWidth: "300px" }}>
                    <h3 style={{ textAlign: "center" }}>Humidity Over Time</h3>
                    <Line data={humidityChartData} />
                </div>
            </div>

            <div style={{
                display: "flex",
                justifyContent: "center",
                gap: "40px",
                marginTop: "40px",
                flexWrap: "wrap"
            }}>
                <div style={{ width: "45%", minWidth: "300px" }}>
                    <h3 style={{ textAlign: "center" }}>LDR Sensor Over Time</h3>
                    <Line data={ldrChartData} />
                </div>
            </div>

            <div style={{
                display: "flex",
                justifyContent: "center",
                gap: "40px",
                marginTop: "40px",
                flexWrap: "wrap"
            }}>
                <div style={{ width: "45%", minWidth: "300px" }}>
                    <h3 style={{ textAlign: "center" }}>Soil Moisture Sensor Over Time</h3>
                    <Line data={soilChartData} />
                </div>
            </div>

        </div>
    );
}

export default Home;