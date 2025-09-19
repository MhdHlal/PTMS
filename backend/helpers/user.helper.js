const { User } = require("../models/User");

const createUser = (data) => {
  return User.create(data);
};

const getAllUsers = () => {
  return User.find().select("-password");
};

const getUserById = (id) => {
  return User.findById(id).select("-password");
};

const updateUser = (id, data) => {
  return User.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
    context: "query",
  }).select("-password");
};

const deleteUser = (id) => {
  return User.findByIdAndDelete(id);
};

const getUserByEmail = (email) => {
  return User.findOne({ email }).select("+password");
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getUserByEmail,
};
