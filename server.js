const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// Import route logic (if needed)
// const barbers = require("./barbers");
// const bookings = require("./booking");
// const admin = require("./admin");

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Clip & Co backend running");
});

// Example Barbers API endpoint
app.get("/api/barbers", (req, res) => {
  res.json([
    {
      id: 1,
      name: "Olumide",
      experience: 10,
      specialty: "Fades & classic cuts",
      bio: "A calm, precise barber who focuses on detail.",
      schedule: [
        "Mon–Fri · 9am–6pm",
        "Sat · 9am–2pm"
      ]
    }
  ]);
});

// Start the server
app.listen(5000, () => console.log("Server running on port 5000"));