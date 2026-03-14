const express = require("express");
const router = express.Router();

const Event = require("../models/Event");
const Registration = require("../models/Registration");


// Create Event
router.post("/events", async (req, res) => {
  try {
    const event = new Event(req.body);
    await event.save();
    res.json(event);
  } catch (error) {
    res.status(500).json({ error: "Error creating event" });
  }
});


// Get All Events
router.get("/events", async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: "Error fetching events" });
  }
});


// Register for Event
router.post("/register", async (req, res) => {
  try {
    const registration = new Registration(req.body);
    await registration.save();
    res.json(registration);
  } catch (error) {
    res.status(500).json({ error: "Registration failed" });
  }
});


// Get All Registrations
router.get("/registrations", async (req, res) => {
  try {
    const registrations = await Registration.find().populate("eventId");
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ error: "Error fetching registrations" });
  }
});

module.exports = router;