const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const cors = require("cors");
const mongoSanitize = require("express-mongo-sanitize");
const hpp = require("hpp");
const limiter = require("./config/rateLimiter");
const cookieParser = require('cookie-parser');

const app = express();

// routes paths
const busRouter = require("./routes/bus.router");
const companyRouter = require("./routes/company.router");
const tripRouter = require("./routes/trip.router");
const userRouter = require("./routes/user.router");

//Middlewares - security
app.use(helmet());
//app.use(cors({ origin: "*", credentials: true }));
app.use(cors());
app.use(require('./middlewares/sanitize.middleware'));
app.use(mongoSanitize());
app.use(hpp());

// rate limiting
app.use(limiter);

// Middlewares - Core
app.use(express.json());
app.use(cookieParser());
app.use(require("./middlewares/errorHandler"));

//Routes
app.use("/api/buses", busRouter);
app.use("/api/companies", companyRouter);
app.use("/api/trips", tripRouter);
app.use("/api/users", userRouter);

//Test Route
app.get("/", (req, res) => {
  res.send("Welcome To The Bus Booking API");
});
app.use((req, res, next) => {
  res.status(404).json({ message: "Route not found" });
});

module.exports = app;
