const validator = require('validator');

const roles = ['Passenger', 'TransportCompany', 'TransportMinistry'];

const validateUserUpdateData = (req, res, next) => {
  const { fullName, email, phoneNumber, role } = req.body;
  const errors = [];

  if (fullName !== undefined) {
    if (typeof fullName !== 'string' || fullName.trim().length < 3 || fullName.trim().length > 100) {
      errors.push('Full name must be a string between 3 and 100 characters.');
    }
  }

  if (email !== undefined) {
    if (typeof email !== 'string' || !validator.isEmail(email)) {
      errors.push('Invalid email format.');
    }
  }

  if (phoneNumber !== undefined) {
    if (
      typeof phoneNumber !== 'string' ||
      !validator.isMobilePhone(phoneNumber, 'any', { strictMode: false })
    ) {
      errors.push('Invalid phone number.');
    }
  }

  if (role !== undefined) {
    if (typeof role !== 'string' || !roles.includes(role)) {
      errors.push(`Role must be one of: ${roles.join(', ')}.`);
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({ message: 'Validation error', errors });
  }

  if (Object.keys(req.body).length === 0) {
    return res.status(400).json({ message: 'At least one field must be provided for update.' });
  }

  next();
};

module.exports = validateUserUpdateData;
