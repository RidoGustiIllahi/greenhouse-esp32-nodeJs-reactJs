const express = require("express");
const router = express.Router();
const { Threshold_lux } = require("../models");

router.get("/", async (req, res) => {
    const thresholdLux = await Threshold_lux.findAll();
    res.json(thresholdLux);
});

router.post("/", async(req, res) => {
    const { value, changedBy } = req.body;
    await Threshold_lux.create({ value, changedBy });
    res.send("Threshold lux added");
});

module.exports = router;