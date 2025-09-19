const validator = require("validator");

const validateCompany = (req, res, next) => {
  const { name, address, phone, email } = req.body;

  // validate name
  if (!name || typeof name !== "string" || !name.trim()) {
    return res
      .status(400)
      .json({ message: "The name is required and must be a non-empty string" });
  }

  // validate of address
  if (!address || typeof address !== "string" || !address.trim()) {
    return res
      .status(400)
      .json({
        message: "The address is required and must be a non-empty string"});
  }

  // validate phoneRegex
  const phoneRegex = /^09\d{8}$/;
  if (!phone || typeof phone !== 'string' || !phoneRegex.test(phone)) {
    return res.status(400).json({message: 'Phone number is not valid must be 09XXXXXXXX'});
  }

  // validate email
  if(!email || typeof email !== 'string' || !validator.isEmail(email)) {
    return res.status(400).json({message: 'E-mail is not valid'});
  }

  // if everything ok
  next();
};

module.exports = validateCompany;

