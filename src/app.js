const express = require("express");
const lotteryRoutes = require("./routes/lotteryRoutes");

const app = express();

app.use(express.json());
app.use("/api/lottery", lotteryRoutes);

module.exports = app;