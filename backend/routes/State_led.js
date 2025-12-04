const express = require("express");
const router = express.Router();
const { State_led } = require("../models");

router.get("/", async (req, res) => {
    const stateData = await State_led.findAll();
    res.json(stateData);
});

router.post("/", async(req, res) => {
    const { state, changedBy } = req.body;
    await State_led.create({ state, changedBy });
    res.send("State data added");
});

module.exports = router;