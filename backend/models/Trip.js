const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const TripSchema = new Schema ({
    bus: {
        type: Schema.Types.ObjectId,
        ref: 'Bus',
        required: true
    },
    operatorCompany: {
        type: Schema.Types.ObjectId,
        ref: 'Company',
        required: true
    },
    departureCity: {
        type: String,
        required: true,
        trim: true
    },
    arrivalCity: {
        type: String,
        required: true,
        trim: true
    },
    departureTime: {
        type: Date,
        required: true
    },
    arrivalTime: {
        type: Date,
        required: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    availableSeats: {
        type: Number,
        required: true,
        min: 1
    },
    status: {
        type: String,
        enum: ["Scheduled", "Ongoing", "Completed", "Cancelled"],
        default: 'Scheduled'
    },
    notes: {
        type: String,
        trim: true
    }
},{timestamps: true});

const Trip = mongoose.model("Trip", TripSchema);

module.exports = Trip;