const express = require('express');
const app = express();
const cors = require('cors');

const db = require('./models');

app.use(express.json());
app.use(cors());

// Routers
const Sensor_dhtRouter = require('./routes/Sensor_dht.js');
const Sensor_ldrRouter = require('./routes/Sensor_ldr');
const Sensor_soilRouter = require('./routes/Sensor_soil');
const State_ledRouter = require('./routes/State_led');
const State_pompaRouter = require('./routes/State_pompa');
const State_servoRouter = require('./routes/State_servo');
const System_typeRouter = require('./routes/System_type');
const Threshold_luxRouter = require('./routes/Threshold_lux');
const Threshold_moistureRouter = require('./routes/Threshold_moisture');
const Threshold_temperatureRouter = require('./routes/Threshold_temperature');
const UserRouter = require('./routes/User');

app.use("/sensor_dht", Sensor_dhtRouter);
app.use("/sensor_ldr", Sensor_ldrRouter);
app.use("/sensor_soil", Sensor_soilRouter);
app.use("/state_led", State_ledRouter);
app.use("/state_pompa", State_pompaRouter);
app.use("/state_servo", State_servoRouter);
app.use("/system_type", System_typeRouter);
app.use("/threshold_lux", Threshold_luxRouter);
app.use("/threshold_moisture", Threshold_moistureRouter);
app.use("/threshold_temperature", Threshold_temperatureRouter);
app.use("/user", UserRouter);


db.sequelize.sync().then(() => {
  app.listen(3001, () => {
    console.log('Server is running on port 3001');
  });
});