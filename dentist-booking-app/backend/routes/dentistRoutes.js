const express = require("express");
const router = express.Router();
const Dentist = require("../models/Dentist");
router.get("/", async (req, res) => {
  const dentists = await Dentist.find();
  res.json(dentists);
});

router.post("/", async (req, res) => {
  const dentist = new Dentist(req.body);
  await dentist.save();
  res.json(dentist);
});

module.exports = router;