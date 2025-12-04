const express = require("express");
const router = express.Router();
const { Sensor_soil } = require("../models");

router.get("/", async (req, res) => {
    const sensorData = await Sensor_soil.findAll();
    res.json(sensorData);
});

router.post("/", async(req, res) => {
    const { moisture } = req.body;
    await Sensor_soil.create({ moisture });
    res.send("Sensor data added");
});

module.exports = router;