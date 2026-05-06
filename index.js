/*
const express = require("express");
const cors = require("cors");


const app = express();
app.use(cors());
app.use(express.json());




app.listen(8080, () => {
  console.log("Server running on port 8080");
});
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server is working ");
});

// Test route
app.get("/a", (req, res) => {
  res.send("API is running 🚀");
});

// Sample API route
app.get("/api/users", (req, res) => {
  res.json([
    { id: 1, name: "John" },
    { id: 2, name: "Jane" }
  ]);
});
/*
// Use dynamic port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


*/
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

// Sample API route
app.get("/api/users", (req, res) => {
  res.json([
    { id: 1, name: "John" },
    { id: 2, name: "Jane" }
  ]);
});

// Use dynamic port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});