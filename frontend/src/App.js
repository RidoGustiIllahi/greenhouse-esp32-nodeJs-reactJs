import React from 'react'
import {  BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Navbar from './pages/components/Navbar';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import SensorDht from './pages/Sensor_dht';
import SensorLdr from './pages/Sensor_ldr';
import SensorSoil from './pages/Sensor_soil';
import StateLed from './pages/State_led';
import StatePompa from './pages/State_pompa';
import StateServo from './pages/State_servo';
import ThresholdTemperature from './pages/Threshold_temperature';
import ThresholdLux from './pages/Threshold_lux';
import ThresholdMoisture from './pages/Threshold_moisture';
import SystemType from './pages/System_type';
import User from './pages/User';

function App() {
  return (
    <div className='App'>
      <Router>
        <Navbar />
        
        <Routes>
          
          <Route path='/' exact element={<Dashboard />} />
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/sensor-dht' element={<SensorDht />} />
          <Route path='/sensor-ldr' element={<SensorLdr />} />
          <Route path='/sensor-soil' element={<SensorSoil />} />
          <Route path='/state-led' element={<StateLed />} />
          <Route path='/state-pompa' element={<StatePompa />} />
          <Route path='/state-servo' element={<StateServo />} />
          <Route path='/threshold-temperature' element={<ThresholdTemperature />} />
          <Route path='/threshold-lux' element={<ThresholdLux />} />
          <Route path='/threshold-moisture' element={<ThresholdMoisture />} />
          <Route path='/system-type' element={<SystemType />} />
          <Route path='/user' element={<User />} />

        </Routes>
      </Router>
    </div>
  )
}

export default App