const express = require("express");
const router = express.Router();
const { State_servo } = require("../models");

router.get("/", async (req, res) => {
    const stateData = await State_servo.findAll();
    res.json(stateData);
});

router.post("/", async(req, res) => {
    const { state, changedBy } = req.body;
    await State_servo.create({ state, changedBy });
    res.send("State data added");
});

module.exports = router;