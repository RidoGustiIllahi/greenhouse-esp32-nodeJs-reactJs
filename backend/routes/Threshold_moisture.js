const express = require("express");
const router = express.Router();
const { Threshold_moisture } = require("../models");

router.get("/", async (req, res) => {
    const thresholdMoisture = await Threshold_moisture.findAll();
    res.json(thresholdMoisture);
});

router.post("/", async(req, res) => {
    const { value, changedBy } = req.body;
    await Threshold_moisture.create({ value, changedBy });
    res.send("Threshold moisture added");
});

module.exports = router;