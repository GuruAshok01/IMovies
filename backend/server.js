const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/imovies")
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((error) => console.log("MongoDB Error:", error.message));

// User schema
const User = mongoose.model(
  "User",
  new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String
  })
);

// Booking schema
const Booking = mongoose.model(
  "Booking",
  new mongoose.Schema({
    userEmail: String,
    movie: String,
    seats: [String],
    thretare:String,
    date:String,
    showTime:String,
    totalAmount: Number,
    bookingDate: { type: Date, default: Date.now }
  })
);

// Test route
app.get("/", (req, res) => {
  res.send("IMovies Backend is Running!");
});

// Register route
app.post("/api/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Email already registered" });
    }

    const hashedPassword = await require("bcryptjs").hash(password, 10);

    await User.create({
      name,
      email,
      password: hashedPassword
    });

    res.status(201).json({ message: "Registration successful" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Login route
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user || !(await require("bcryptjs").compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.json({ message: "Login successful", name: user.name });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// Create booking route
app.post("/api/bookings", async (req, res) => {
  try {
    const { userEmail, movie, seats,theatre,date,showTime, totalAmount } = req.body;

    if (!userEmail || !movie || !Array.isArray(seats) || seats.length === 0) {
      return res.status(400).json({ message: "Booking details are required" });
    }
// Check whether seats are already booked
const existingBookings = await Booking.find({
  movie: movie,
  seats: { $in: seats }
});

const alreadyBooked = existingBookings.flatMap(
  (booking) => booking.seats
);

const unavailableSeats = seats.filter(
  (seat) => alreadyBooked.includes(seat)
);

if (unavailableSeats.length > 0) {
  return res.status(409).json({
    message: "These seats are already booked: " +
      unavailableSeats.join(", ")
  });
}
  const booking = await Booking.create({
  userEmail,
  movie,
  seats,
  theatre,
  date,
  showTime,
  totalAmount
});

    res.status(201).json({
      message: "Booking successful",
      booking
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get bookings
app.get("/api/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ bookingDate: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// Cancel booking route
app.delete("/api/bookings/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { userEmail } = req.body;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid booking ID"
      });
    }

    if (!userEmail) {
      return res.status(400).json({
        message: "User email is required"
      });
    }
const booking = await Booking.findOneAndDelete({
  _id: id,
  userEmail: userEmail
});
    if (!booking) {
      return res.status(404).json({
        message: "Booking not found"
      });
    }

    res.json({
      message: "Booking cancelled successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});
// Start server
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`IMovies server running on http://localhost:${PORT}`);
});