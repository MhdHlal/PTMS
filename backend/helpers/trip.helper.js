const Trip = require("../models/Trip");

const createTrip = (data) => {
  return Trip.create(data);
};

const getAllTrips = (filters = {}) => {
  return Trip.find(filters);
};

const getTripById = (id) => {
  return Trip.findById(id);
};

const updateTrip = (id, updateData) => {
  return Trip.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });
};
const deleteTrip = (id) => {
  return Trip.findByIdAndDelete(id);
};

const isBusAvailable = async (busId, departureTime, arrivalTime, tripId = null) => {
  const query = {
    bus: busId,
    departureTime: { $lt: new Date(arrivalTime) },
    arrivalTime: { $gt: new Date(departureTime) },
  };
  if (tripId) {
    query._id = { $ne: tripId };
  }
  const conflictingTrip = await Trip.findOne(query);
  return !conflictingTrip;
};

const validateStatusTransition = (currentStatus, newStatus) => {
  const allowedTransitions = {
    Scheduled: ["Ongoing", "Cancelled"],
    Ongoing: ["Completed", "Cancelled"],
    Completed: [],
    Cancelled: [],
  };
  return allowedTransitions[currentStatus]?.includes(newStatus);
};
module.exports = {
  createTrip,
  getAllTrips,
  getTripById,
  updateTrip,
  deleteTrip,
  isBusAvailable,
  validateStatusTransition,
};
