const express = require("express");
const router = express.Router();
const { Threshold_temperature } = require("../models");

router.get("/", async (req, res) => {
    const thresholdTemperature = await Threshold_temperature.findAll();
    res.json(thresholdTemperature);
});

router.post("/", async(req, res) => {
    const { value, changedBy } = req.body;
    await Threshold_temperature.create({ value, changedBy });
    res.send("Threshold temperature added");
});

module.exports = router;