const Appointment = require("../models/Appointment");

exports.createAppointment = async (req, res) => {
  try {
    const { dentistName, appointmentDate, timeSlot } = req.body;
    const exists = await Appointment.findOne({
      dentistName,
      appointmentDate,
      timeSlot,
    });

    if (exists) {
      return res.status(400).json({
        message: "This slot is already booked!",
      });
    }

    const newAppointment = new Appointment(req.body);
    await newAppointment.save();

    res.json({ message: "Appointment booked successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAppointments = async (req, res) => {
  const data = await Appointment.find();
  res.json(data);
};