const express = require("express");
const router = express.Router();
const { Sensor_ldr } = require("../models");

router.get("/", async (req, res) => {
    const sensorData = await Sensor_ldr.findAll();
    res.json(sensorData);
});

router.post("/", async(req, res) => {
    const { lux } = req.body;
    await Sensor_ldr.create({ lux });
    res.send("Sensor data added");
});

module.exports = router;