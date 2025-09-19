const {
    createTrip,
    getAllTrips,
    getTripById,
    updateTrip,
    deleteTrip,
} = require("../helpers/trip.helper");


const createTripController = async (req, res, next) => {
  try {
    const trip = await createTrip(req.body);
    res.status(201).json(trip);
  } catch (error) {
    next(error);
  }
};

const getAllTripsController = async (req, res, next) => {
  try {
    const { departureCity, arrivalCity, status, operatorCompany, bus } = req.query;
    const filters = {};

    if (departureCity) filters.departureCity = departureCity;
    if (arrivalCity) filters.arrivalCity = arrivalCity;
    if (status) filters.status = status;
    if (operatorCompany) filters.operatorCompany = operatorCompany;
    if (bus) filters.bus = bus;

    const trips = await getAllTrips(filters);
    res.status(200).json(trips);
  } catch (error) {
    next(error);
  }
};


const getTripByIdController = async (req, res, next) => {
  try {
    const trip = await getTripById(req.params.id);
    if (!trip) {
      return res.status(404).json({ message: "Trip not found" });
    }
    res.status(200).json(trip);
  } catch (error) {
    next(error);
  }
};

const updateTripController = async (req, res, next) => {
  try {
    const trip = await updateTrip(req.params.id, req.body);
    if (!trip) {
      return res.status(404).json({ message: "Trip not found" });
    }
    res.status(200).json(trip);
  } catch (error) {
    next(error);
  }
};

const deleteTripController = async (req, res, next) => {
  try {
    const trip = await deleteTrip(req.params.id);
    if (!trip) {
      return res.status(404).json({ message: "Trip not found" });
    }
    res.status(200).json({ message: "Trip deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTripController,
  getAllTripsController,
  getTripByIdController,
  updateTripController,
  deleteTripController,
};