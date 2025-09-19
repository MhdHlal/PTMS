const Company = require("../models/Company");

// create company
const createCompany = (data) => {
  return Company.create(data);
};

//  get all companies
const getAllCompanies = () => {
  return Company.find();
};

// get company by id
const getCompanyById = (id) => {
  return Company.findById(id);
};

// update company by id
const updateCompanyById = (id, data) => {
  return Company.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
};

// delete company by id
const deleteCompanyById = (id) => {
  return Company.findByIdAndDelete(id);
};

module.exports = {
  createCompany,
  getAllCompanies,
  getCompanyById,
  updateCompanyById,
  deleteCompanyById,
};
