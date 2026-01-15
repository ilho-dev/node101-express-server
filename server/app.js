// import files and packages up here
const express = require("express");
const morgan = require("morgan");
const path = require("path");


// create your express server below
const app = express();
const PORT = 3000;
// add your routes and middleware below
app.use(morgan("dev"));
app.use(express.static(path.join(__dirname, "public")))
const topSpotsData = require("./data.json");
// finally export the express application
app.get("/", (req, res) => {
  res.status(200).send("It's working");
});

app.get("/data", (req, res) => {
  res.status(200).json(topSpotsData);
});

module.exports = app;
