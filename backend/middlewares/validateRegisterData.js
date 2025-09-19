const validator = require(' ');
const { roles } = require('../models/User');

const validateRegisterData = (req, res, next) => {
  const { fullName, email, password, phoneNumber, role } = req.body;

  if (!fullName || !email || !password || !phoneNumber) {
    return res.status(400).json({ message: 'All fields are required.' });
  }

  if (fullName.length < 3 || fullName.length > 100) {
    return res.status(400).json({ message: 'Full name must be between 3 and 100 characters.' });
  }

  if (!validator.isEmail(email)) {
    return res.status(400).json({ message: 'Invalid email format.' });
  }

  if (password.length < 8) {
    return res.status(400).json({ message: 'Password must be at least 8 characters.' });
  }

  if (!validator.isMobilePhone(phoneNumber, 'any', { strictMode: false })) {
    return res.status(400).json({ message: 'Invalid phone number.' });
  }

  if (role && !roles.includes(role)) {
    return res.status(400).json({ message: 'Invalid role.' });
  }

  next();
};

module.exports = validateRegisterData;
