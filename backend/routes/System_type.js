const express = require("express");
const router = express.Router();
const { System_type } = require("../models");

router.get("/", async (req, res) => {
    const SystemType = await System_type.findAll();
    res.json(SystemType);
});

router.post("/", async(req, res) => {
    const { state, changedBy } = req.body;
    await System_type.create({ state, changedBy });
    res.send("system type changed");
});

module.exports = router;