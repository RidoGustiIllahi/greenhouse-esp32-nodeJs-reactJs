const express = require("express");
const router = express.Router();
const { user } = require("../models");

router.get("/", async (req, res) => {
    const users = await user.findAll();
    res.json(users);
});

router.post("/", async(req, res) => {
    const { username, password, role } = req.body;
    await user.create({ username, password, role });
    res.send("user added");
});

module.exports = router;