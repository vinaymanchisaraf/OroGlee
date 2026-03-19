const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment");

router.post("/", async (req, res) => {
  const appointment = new Appointment(req.body);
  await appointment.save();
  res.json({ message: "Appointment booked successfully" });
});

router.get("/", async (req, res) => {
  const data = await Appointment.find();
  res.json(data);
});

module.exports = router;