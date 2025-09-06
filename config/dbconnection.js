const mongoose = require("mongoose");

const dbconnection = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/bookings", {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("✅ MongoDB Connected Successfully");
    } catch (err) {
        console.error("❌ MongoDB Connection Failed:", err);
        process.exit(1);
    }
};

module.exports = dbconnection;
