const express = require('express');
const fs = require('fs');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const DATA_FILE = "./data.json";

function readDB() {
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

function writeDB(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

app.get("/seats", (req, res) => {
  const db = readDB();
  res.json(db.seats);
});

app.post("/book", (req, res) => {
  const db = readDB();
  const seatId = req.body.seat;

  if (db.seats[seatId] === "BOOKED") {
    return res.json({ success: false, message: "Already booked!" });
  }

  db.seats[seatId] = "BOOKED";
  writeDB(db);

  res.json({ success: true, message: "Seat booked successfully!" });
});

app.listen(4000, () => console.log("Backend running on port 4000"));
