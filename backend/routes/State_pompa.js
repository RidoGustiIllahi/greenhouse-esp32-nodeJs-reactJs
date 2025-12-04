const express = require("express");
const router = express.Router();
const { State_pompa } = require("../models");

router.get("/", async (req, res) => {
    const stateData = await State_pompa.findAll();
    res.json(stateData);
});

router.post("/", async(req, res) => {
    const { state, changedBy } = req.body;
    await State_pompa.create({ state, changedBy });
    res.send("State data added");
});

module.exports = router;