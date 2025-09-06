const express = require("express");
const router = express.Router();
const Booking = require("../model/bookticket");

//  CREATE 
router.post("/create", async (req, res) => {
    try {
        const bookings = await Booking.insertMany(req.body); 
        res.status(201).json({ message: "Bookings created successfully", bookings });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// READ 
router.get("/pending", async (req, res) => {
    try {
        const pendingBookings = await Booking.find({ bookingStatus: "Not confirmed" });
        res.status(200).json(pendingBookings);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// UPDATE 
router.put("/update/:name", async (req, res) => {
    try {
        const updatedBooking = await Booking.updateMany(
            { name: req.params.name }, 
            { $set: { bookingStatus: req.body.bookingStatus } }
        );
        res.status(200).json({ message: "Booking(s) updated", updatedBooking });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

//DELETE 
router.delete("/delete-completed", async (req, res) => {
    try {
        const deleted = await Booking.deleteMany({ bookingStatus: "Completed" });
        res.status(200).json({ message: "Completed bookings deleted", deleted });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
