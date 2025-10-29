const express = require("express");
const app = express();

app.use(express.json());

const port = 3000;
// In-memory data
let bookedEvents = [
  { id: 1, eventname: "Aerophilia", participantName: "Harsha", date: "2025-11-01" },
  { id: 2, eventname: "", participantName: "Sumukh", date: "2025-11-05" },
];

// CREATE - Register for an event
app.post("/api/bookings", (req, res) => {
  const { eventname, participantName, date } = req.body;

  if (!eventname || !participantName || !date) {
    return res.status(400).json({ message: "Please provide eventname, participantName, and date." });
  }

  const newBooking = {
    id: bookedEvents.length + 1,
    eventname,
    participantName,
    date,
  };

  bookedEvents.push(newBooking);
  res.status(201).json({ message: "Booking created successfully", booking: newBooking });
});

// READ - Get all bookings
app.get("/api/bookings", (req, res) => {
  res.json(bookedEvents);
});

//  READ - Get booking by ID
app.get("/api/bookings/:id", (req, res) => {
  const booking = bookedEvents.find((b) => b.id == req.params.id);
  if (booking) {
    res.json(booking);
  } else {
    res.status(404).json({ message: "Booking not found" });
  }
});

// UPDATE - Update participant details
app.put("/api/bookings/:id", (req, res) => {
  const { participantName } = req.body;
  const booking = bookedEvents.find((b) => b.id == req.params.id);

  if (!booking) {
    return res.status(404).json({ message: "Booking not found" });
  }

  if (!participantName) {
    return res.status(400).json({ message: "Please provide participantName to update." });
  }

  booking.participantName = participantName;
  res.json({ message: "Participant details updated successfully", booking });
});

//  DELETE - Cancel a booking
app.delete("/api/bookings/:id", (req, res) => {
  const index = bookedEvents.findIndex((b) => b.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Booking not found" });
  }

  const deletedBooking = bookedEvents.splice(index, 1);
  res.json({ message: "Booking cancelled successfully", deleted: deletedBooking[0] });
});

// server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
