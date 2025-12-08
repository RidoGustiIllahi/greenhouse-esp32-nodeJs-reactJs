import '../App.css';
import axios from 'axios';
import { useNavigate } from "react-router-dom";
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

function Dashboard() {

  const [sensorDhtData, setSensorDhtData] = useState([]);
  const [sensorLdrData, setSensorLdrData] = useState([]);
  const [sensorSoilData, setSensorSoilData] = useState([]);
  const [thresholdTemp, setThresholdTemp] = useState(null);
  const [thresholdLux, setThresholdLux] = useState(null);
  const [thresholdMoisture, setThresholdMoisture] = useState(null);

  const [stateLed, setStateLed] = useState(null);
  const [statePompa, setStatePompa] = useState(null);
  const [stateServo, setStateServo] = useState(null);

  const [ledOnSince, setLedOnSince] = useState(null);
  const [pompaOnSince, setPompaOnSince] = useState(null);
  const [servoOnSince, setServoOnSince] = useState(null);

  const [lastOnLed, setLastOnLed] = useState(null);
  const [lastOnPompa, setLastOnPompa] = useState(null);
  const [lastOnServo, setLastOnServo] = useState(null);

  const [systemMode, setSystemMode] = useState(null);

  const navigate = useNavigate();

  function formatDate(isoString) {
    if (!isoString) return "-";

    const date = new Date(isoString);

    const day = date.getDate();
    const monthNames = [
      "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
      "Jul", "Agu", "Sep", "Okt", "Nov", "Des"
    ];
    const month = monthNames[date.getMonth()];
    const year = date.getFullYear();

    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");

    return `${day} ${month} ${year}, ${hours}:${minutes}`;
  };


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

  const fetchThresholdTemp = () => {
    axios.get(`http://localhost:3001/threshold_temperature?t=${Date.now()}`)
      .then(res => {
        const newestData = res.data[res.data.length - 1];
        setThresholdTemp(newestData?.value);
      })
      .catch(err => console.log("ERR TEMP:", err));
  };

  const fetchThresholdLux = () => {
    axios.get(`http://localhost:3001/threshold_lux?t=${Date.now()}`)
      .then(res => {
        const newestData = res.data[res.data.length - 1];
        setThresholdLux(newestData.value);
      })
      .catch(err => console.log("ERR LUX:", err));
  };

  const fetchThresholdMoisture = () => {
    axios.get(`http://localhost:3001/threshold_moisture?t=${Date.now()}`)
      .then(res => {
        const newestData = res.data[res.data.length - 1];
        setThresholdMoisture(newestData.value);
      })
      .catch(err => console.log("ERR MOISTURE:", err));
  };

  const fetchStateLed = () => {
    axios.get(`http://localhost:3001/state_led?t=${Date.now()}`)
      .then((response) => {
        const allData = response.data;

        const newestData = allData.at(-1);
        setStateLed(newestData.state);
        setLedOnSince(newestData.createdAt);

        const lastOn = allData.slice().reverse().find(d => d.state === "on");
        setLastOnLed(lastOn.createdAt);
      })
      .catch(err => console.log("ERR FETCH:", err));
  };

  const fetchStatePompa = () => {
    axios.get(`http://localhost:3001/state_pompa?t=${Date.now()}`)
      .then((response) => {
        const allData = response.data;

        const newestData = allData.at(-1);
        setStatePompa(newestData.state);
        setPompaOnSince(newestData.createdAt);

        const lastOn = allData.slice().reverse().find(d => d.state === "on");
        setLastOnPompa(lastOn.createdAt);
      })
      .catch(err => console.log("ERR FETCH:", err));
  };

  const fetchStateServo = () => {
    axios.get(`http://localhost:3001/state_servo?t=${Date.now()}`)
      .then((response) => {
        const allData = response.data;

        const newestData = allData.at(-1);
        setStateServo(newestData.state);
        setServoOnSince(newestData.createdAt);

        const lastOn = allData.slice().reverse().find(d => d.state === "on");
        setLastOnServo(lastOn.createdAt);
      })
      .catch(err => console.log("ERR FETCH:", err));
  };

  const fetchSystemMode = () => {
    axios.get(`http://localhost:3001/system_type?t=${Date.now()}`)
      .then((response) => {
        const newestData = response.data.at(-1);
        setSystemMode(newestData.state);
      })
      .catch(err => console.log("ERR FETCH:", err));
  };

  const submitTemp = () => {
    axios.post("http://localhost:3001/threshold_temperature", { value: inputTemp, changedBy: 1 })
      .then(() => setThresholdTemp(inputTemp))
      .catch(err => console.error(err));
  };

  const submitLux = () => {
    axios.post("http://localhost:3001/threshold_lux", { value: inputLux, changedBy: 1 })
      .then(() => setThresholdLux(inputLux))
      .catch(err => console.error(err));
  };

  const submitMoisture = () => {
    axios.post("http://localhost:3001/threshold_moisture", { value: inputMoisture, changedBy: 1 })
      .then(() => setThresholdMoisture(inputMoisture))
      .catch(err => console.error(err));
  };

  const [inputTemp, setInputTemp] = useState("");
  const [inputLux, setInputLux] = useState("");
  const [inputMoisture, setInputMoisture] = useState("");

  const isCheckedSystem = systemMode === 'auto';
  const labelTextSystem = systemMode === 'auto' ? 'Mode Otomatis (Auto)' : 'Mode Manual (Manual)';

  const isCheckedLed = stateLed === 'on';
  const labelTextLed = stateLed === 'on' ? 'Aktif' : 'Nonaktif';
  const isCheckedPompa = statePompa === 'on';
  const labelTextPompa = statePompa === 'on' ? 'Aktif' : 'Nonaktif';
  const isCheckedServo = stateServo === 'on';
  const labelTextServo = stateServo === 'on' ? 'Aktif' : 'Nonaktif';

  const handleToggleSystem = (event) => {
    const isChecked = event.target.checked;
    const newMode = isChecked ? 'auto' : 'manual';
    const currentTime = new Date().toISOString();

    setSystemMode(newMode);
    axios.post('http://localhost:3001/system_type', { state: newMode, changedBy: 1 })
      .then(res => {
        console.log("Mode berhasil diubah di server:", res.data);
      })
      .catch(err => {
        console.error("Gagal mengubah mode di server:", err);
      });
  };

  const handleToggleLed = (event) => {
    const isChecked = event.target.checked;
    const newMode = isChecked ? 'on' : 'off';
    const currentTime = new Date().toISOString();

    setStateLed(newMode);
    axios.post('http://localhost:3001/state_led', { state: newMode, changedBy: 1, createdAt: currentTime })
      .then(res => {
        console.log("Mode berhasil diubah di server:", res.data);
      })
      .catch(err => {
        console.error("Gagal mengubah mode di server:", err);
      });
  };

  const handleTogglePompa = (event) => {
    const isChecked = event.target.checked;
    const newMode = isChecked ? 'on' : 'off';
    const currentTime = new Date().toISOString();

    setStatePompa(newMode);
    axios.post('http://localhost:3001/state_pompa', { state: newMode, changedBy: 1, createdAt: currentTime })
      .then(res => {
        console.log("Mode berhasil diubah di server:", res.data);
      })
      .catch(err => {
        console.error("Gagal mengubah mode di server:", err);
      });
  };

  const handleToggleServo = (event) => {
    const isChecked = event.target.checked;
    const newMode = isChecked ? 'on' : 'off';
    const currentTime = new Date().toISOString();

    setStateServo(newMode);
    axios.post('http://localhost:3001/state_servo', { state: newMode, changedBy: 1, createdAt: currentTime })
      .then(res => {
        console.log("Mode berhasil diubah di server:", res.data);
      })
      .catch(err => {
        console.error("Gagal mengubah mode di server:", err);
      });
  };

  useEffect(() => {
    fetchDhtData();
    fetchLdrData();
    fetchSoilData();
    fetchThresholdTemp();
    fetchThresholdLux();
    fetchThresholdMoisture();
    fetchStateLed();
    fetchStatePompa();
    fetchStateServo();
    fetchSystemMode();

    const interval = setInterval(() => {
      fetchDhtData();
      fetchLdrData();
      fetchSoilData();
      fetchThresholdTemp();
      fetchThresholdLux();
      fetchThresholdMoisture();
      fetchStateLed();
      fetchStatePompa();
      fetchStateServo();
      fetchSystemMode();

    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const tempChartData = {
    labels: sensorDhtData.map(d => d.createdAt.substring(11, 16)),
    datasets: [
      {
        label: "Temperature (°C)",
        data: sensorDhtData.map(d => d.temperature),
        borderColor: "red",
        borderWidth: 2,
        tension: 0.4
      }
    ]
  };

  const humidityChartData = {
    labels: sensorDhtData.map(d => d.createdAt.substring(11, 16)),
    datasets: [
      {
        label: "Humidity (%)",
        data: sensorDhtData.map(d => d.humidity),
        borderColor: "blue",
        borderWidth: 2,
        tension: 0.4
      }
    ]
  };

  const ldrChartData = {
    labels: sensorLdrData.map(d => d.createdAt.substring(11, 16)),
    datasets: [
      {
        label: "LDR Value",
        data: sensorLdrData.map(d => d.lux),
        borderColor: "green",
        borderWidth: 2,
        tension: 0.4
      }
    ]
  };

  const soilChartData = {
    labels: sensorSoilData.map(d => d.createdAt.substring(11, 16)),
    datasets: [
      {
        label: "Soil Moisture",
        data: sensorSoilData.map(d => d.moisture),
        borderColor: "brown",
        borderWidth: 2,
        tension: 0.4
      }
    ]
  };

  return (
    <div className="Home">
      <h2>Dashboard</h2>

      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "40px",
        marginTop: "20px",
        flexWrap: "wrap"
      }}>
        <div style={{ width: "45%", minWidth: "300px" }}>
          <h3 style={{ textAlign: "center" }}>Temperature Over Time</h3>
          <Line
            data={tempChartData}
            options={{
              onClick: () => navigate("/sensor_dht")
            }} />
        </div>

        <div style={{ width: "45%", minWidth: "300px" }}>
          <h3 style={{ textAlign: "center" }}>Humidity Over Time</h3>
          <Line
            data={humidityChartData}
            options={{
              onClick: () => navigate("/sensor_dht")
            }} />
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
          <Line
            data={ldrChartData}
            options={{
              onClick: () => navigate("/sensor_ldr")
            }} />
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
          <Line
            data={soilChartData}
            options={{
              onClick: () => navigate("/sensor_soil")
            }} />
        </div>
      </div>

      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "30px",
        marginTop: "50px",
        flexWrap: "wrap"
      }}>
        <div style={{
          width: "250px",
          padding: "20px",
          borderRadius: "12px",
          background: "white",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          textAlign: "center"
        }}>
          <label className="switch">
            <input
              type="checkbox"
              checked={isCheckedSystem}
              onChange={handleToggleSystem}
              disabled={!systemMode}
            />
            <span className="slider round"></span>
          </label>
          <p>Status Saat Ini: {labelTextSystem}</p>
        </div>
      </div>

      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "30px",
        marginTop: "50px",
        flexWrap: "wrap"
      }}>

        <div style={{
          width: "250px",
          padding: "20px",
          borderRadius: "12px",
          background: "white",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          textAlign: "center"
        }}>
          <h3>Temperature Threshold</h3>
          <p style={{ fontSize: "22px", fontWeight: "bold" }}>
            {thresholdTemp ?? "loading..."} °C
          </p>

          <input
            type="number"
            placeholder="Input new threshold"
            disabled={isCheckedSystem}
            value={inputTemp}
            onChange={(e) => setInputTemp(e.target.value)}
          />

          <button
            onClick={submitTemp}
            disabled={isCheckedSystem}
          >
            Submit
          </button>
        </div>

        <div style={{
          width: "250px",
          padding: "20px",
          borderRadius: "12px",
          background: "white",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          textAlign: "center"
        }}>
          <h3>LDR / Lux Threshold</h3>
          <p style={{ fontSize: "22px", fontWeight: "bold" }}>
            {thresholdLux ?? "loading..."} lux
          </p>

          <input
            type="number"
            placeholder="Input new threshold"
            disabled={isCheckedSystem}
            value={inputLux}
            onChange={(e) => setInputLux(e.target.value)}
          />

          <button
            onClick={submitLux}
            disabled={isCheckedSystem}
          >
            Submit
          </button>
        </div>

        <div style={{
          width: "250px",
          padding: "20px",
          borderRadius: "12px",
          background: "white",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          textAlign: "center"
        }}>
          <h3>Moisture Threshold</h3>
          <p style={{ fontSize: "22px", fontWeight: "bold" }}>
            {thresholdMoisture ?? "loading..."} %
          </p>

          <input
            type="number"
            placeholder="Input new threshold"
            disabled={isCheckedSystem}
            value={inputMoisture}
            onChange={(e) => setInputMoisture(e.target.value)}
          />

          <button
            onClick={submitMoisture}
            disabled={isCheckedSystem}
          >
            Submit
          </button>
        </div>

      </div>

      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "30px",
        marginTop: "50px",
        flexWrap: "wrap"
      }}>

        <div
          style={{
            width: "250px",
            padding: "20px",
            borderRadius: "12px",
            background: "white",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            textAlign: "center",
          }}
        >
          <h3>LED State</h3>

          <p
            style={{
              fontSize: "20px",
              fontWeight: "bold",
              color: stateLed === "on" ? "green" : "red",
            }}
          >
            {stateLed === "on" ? "MENYALA" : "MATI"}
          </p>

          {stateLed === "off" ? (
            <p style={{ marginTop: "10px", fontSize: "14px" }}>
              Terakhir menyala: <br />
              <strong>{formatDate(lastOnLed)}</strong>
            </p>
          ) : (
            <p style={{ marginTop: "10px", fontSize: "14px" }}>
              Telah menyala sejak: <br />
              <strong>{formatDate(ledOnSince)}</strong>
            </p>
          )}

          <label className="switch">
            <input
              type="checkbox"
              checked={isCheckedLed}
              onChange={handleToggleLed}
              disabled={!systemMode}
            />
            <span className="slider round"></span>
          </label>
        </div>

        <div
          style={{
            width: "250px",
            padding: "20px",
            borderRadius: "12px",
            background: "white",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            textAlign: "center",
          }}
        >
          <h3>Servo State</h3>

          <p
            style={{
              fontSize: "20px",
              fontWeight: "bold",
              color: stateServo === "on" ? "green" : "red",
            }}
          >
            {stateServo === "on" ? "MENYALA" : "MATI"}
          </p>

          {stateServo === "off" ? (
            <p style={{ marginTop: "10px", fontSize: "14px" }}>
              Terakhir menyala: <br />
              <strong>{formatDate(lastOnServo)}</strong>
            </p>
          ) : (
            <p style={{ marginTop: "10px", fontSize: "14px" }}>
              Telah menyala sejak: <br />
              <strong>{formatDate(servoOnSince)}</strong>
            </p>
          )}

          <label className="switch">
            <input
              type="checkbox"
              checked={isCheckedServo}
              onChange={handleToggleServo}
              disabled={!systemMode}
            />
            <span className="slider round"></span>
          </label>
        </div>

        <div
          style={{
            width: "250px",
            padding: "20px",
            borderRadius: "12px",
            background: "white",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            textAlign: "center",
          }}
        >
          <h3>Pompa State</h3>

          <p
            style={{
              fontSize: "20px",
              fontWeight: "bold",
              color: statePompa === "on" ? "green" : "red",
            }}
          >
            {statePompa === "on" ? "MENYALA" : "MATI"}
          </p>

          {statePompa === "off" ? (
            <p style={{ marginTop: "10px", fontSize: "14px" }}>
              Terakhir menyala: <br />
              <strong>{formatDate(lastOnPompa)}</strong>
            </p>
          ) : (
            <p style={{ marginTop: "10px", fontSize: "14px" }}>
              Telah menyala sejak: <br />
              <strong>{formatDate(pompaOnSince)}</strong>
            </p>
          )}

          <label className="switch">
            <input
              type="checkbox"
              checked={isCheckedPompa}
              onChange={handleTogglePompa}
              disabled={!systemMode}
            />
            <span className="slider round"></span>
          </label>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;