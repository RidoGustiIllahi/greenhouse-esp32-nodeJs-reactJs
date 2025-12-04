const express = require("express");
const router = express.Router();
const { Sensor_dht } = require("../models");

router.get("/", async (req, res) => {
    const sensorData = await Sensor_dht.findAll();
    res.json(sensorData);
});

router.post("/", async(req, res) => {
    const { temperature, humidity } = req.body;
    await Sensor_dht.create({ temperature, humidity });
    res.send("Sensor data added");
});

module.exports = router;