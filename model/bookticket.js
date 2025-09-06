const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
    name: { type: String, required: true },
    from: { type: String, required: true },
    destination: { type: String, required: true },
    bookedDate: { type: Date, required: true },
    bookingStatus: { 
        type: String, 
        enum: ["Confirmed", "Not confirmed", "Completed"], 
        default: "Not confirmed" 
    },
});

const Booking = mongoose.model("Booking", bookingSchema);

module.exports = Booking;