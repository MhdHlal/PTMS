const {
  isBusAvailable,
  validateStatusTransition,
} = require("../helpers/trip.helper");
const Trip = require("../models/Trip");

const validateTripLogic = async (req, res, next) => {
  try {
    const { bus, departureTime, arrivalTime, status } = req.body;
    const tripId = req.params.id;

    if (bus && departureTime && arrivalTime) {
      const available = await isBusAvailable(bus, departureTime, arrivalTime, tripId);
      if (!available) {
        return res.status(400).json({
          message: "This bus is not available in the selected time range",
        });
      }
    }

    if (tripId && status) {
      const existingTrip = await Trip.findById(tripId);
      if (existingTrip && existingTrip.status !== status) {
        const valid = validateStatusTransition(existingTrip.status, status);
        if (!valid) {
          return res.status(400).json({
            message: `invalid status transition from ${existingTrip.status} to ${status}`,
          });
        }
      }
    }
    next();
  } catch (error) {
    next(error);
  }
};


module.exports = validateTripLogic;