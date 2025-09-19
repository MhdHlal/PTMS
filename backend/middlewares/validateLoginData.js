const validator = require("validator");

const validateLoginData = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !validator.isEmail(email)) {
    return res.status(400).json({ message: "Invalid or missing email" });
  }

  if (!password || typeof password !== "string" || password.length < 8) {
    return res.status(400).json({ message: "Invalid or missing password" });
  }

  next();
};

module.exports = validateLoginData;
