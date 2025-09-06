const express = require("express");
const bodyParser = require("body-parser");
const dbconnection = require("./config/dbconnection");
const ticketRoutes = require("./routes/ticketroutes");

const app = express();
const PORT = 5000;

// Middleware
app.use(bodyParser.json());

// DB Connection
dbconnection();

// Routes
app.use("/api/bookings", ticketRoutes);

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
