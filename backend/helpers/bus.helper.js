const Bus = require("../models/Bus");

// return bus without companies data
const findBusById = (id) => {
  return Bus.findById(id);
};

// return All buses without companies data
const findAllBuses = (filters = {}) => {
  return Bus.find(filters);
};

// return bus with operator company data
const findBusWithOperator = (id) => {
  return Bus.findById(id).populate("operatorCompany");
};

// return bus with operator and owner companies data
const findBusWithBothCompanies = (id) => {
  return Bus.findById(id).populate("operatorCompany").populate("companyId");
};

// create a new bus
const createBus = (busData) => {
  return Bus.create(busData);
};

// update bus by Id
const updateBus = (id, updateData) => {
  return Bus.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
};

// delete bus by Id
const deleteBus = (id) => {
  return Bus.findByIdAndDelete(id);
};

module.exports = {
  findBusById,
  findAllBuses,
  findBusWithOperator,
  findBusWithBothCompanies,
  createBus,
  updateBus,
  deleteBus,
};
