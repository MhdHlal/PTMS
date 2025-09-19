const validateTripData = (req, res, next) => {
  const {
    departureCity,
    arrivalCity,
    departureTime,
    arrivalTime,
    price,
    availableSeats,
    status,
  } = req.body;

  if (
    !departureCity ||
    typeof departureCity !== "string" ||
    !departureCity.trim()
  ) {
    return res.status(400).json({
      message: "departureCity is required and must be a non-empty string",
    });
  }

  if (!arrivalCity || typeof arrivalCity !== "string" || !arrivalCity.trim()) {
    return res.status(400).json({
      message: "arrivalCity is required and must be a non-empty string",
    });
  }

  if (!departureTime || isNaN(Date.parse(departureTime))) {
    return res
      .status(400)
      .json({ message: "departureTime is required and must be valid data" });
  }

  if (!arrivalTime || isNaN(Date.parse(arrivalTime))) {
    return res
      .status(400)
      .json({ message: "arrivalTime is required and must be valid data" });
  }

  if (new Date(arrivalTime) <= new Date(departureTime)) {
    return res
      .status(400)
      .json({ message: "arrivalTime must be after departureTime" });
  }

  if (price == null || typeof price !== "number" || price < 0) {
    return res
      .status(400)
      .json({ message: "price is required and must be a non-negative number" });
  }

  if (
    availableSeats == null ||
    typeof availableSeats !== "number" ||
    availableSeats < 1
    
  ) {
    return res
      .status(400)
      .json({
        message: "availableSeats is required and must be a non-negative number",
      });
  }

  const allowedStatuses = ["Scheduled", "Ongoing", "Completed", "Cancelled"];
  if (status && !allowedStatuses.includes(status)) {
    return res
      .status(400)
      .json({
        message: `status must be one of: ${allowedStatuses.join(", ")}`,
      });
  }

  next();
};

module.exports = { validateTripData };
