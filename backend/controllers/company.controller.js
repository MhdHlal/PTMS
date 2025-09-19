const {
  createCompany,
  getAllCompanies,
  getCompanyById,
  updateCompanyById,
  deleteCompanyById,
} = require("../helpers/company.helper");

// create a new company
const createCompanyController = async (req, res) => {
  try {
    const companyData = req.body;
    const newCompany = await createCompany(companyData);
    res.status(201).json(newCompany);
  } catch (error) {
    console.error("Error creating company:", error);
    res
      .status(500)
      .json({ message: "Failed to create company.", error: error.message });
  }
};

// get all companies
const getAllCompaniesController = async (req, res) => {
  try {
    const companies = await getAllCompanies();
    res.status(200).json(companies);
  } catch (error) {
    console.error("Error fetching companies:", error);
    res
      .status(500)
      .json({ message: "Failed to fetch companies.", error: error.message });
  }
};

// get company by id
const getCompanyByIdController = async (req, res) => {
  try {
    const companyId = req.params.id;
    const company = await getCompanyById(companyId);
    if (!company) {
      return res.status(404).json({ message: "Company not found" });
    }
    res.status(200).json(company);
  } catch (error) {
    console.error("Error fetching company", error);
    res
      .status(500)
      .json({ message: "Failed to fetch company.", error: error.message });
  }
};

// update company by id
const updateCompanyByIdController = async (req, res) => {
  try {
    const companyId = req.params.id;
    const updateData = req.body;
    const updatedCompany = await updateCompanyById(companyId, updateData);
    if (!updatedCompany) {
      return res.status(404).json({ message: "Company not found" });
    }
    res.json(updatedCompany);
  } catch (error) {
    console.error("Error updating company:", error);
    res
      .status(500)
      .json({ message: "Failed to update company", error: error.message });
  }
};

// delete company by id
const deleteCompanyByIdController = async (req, res) => {
  try {
    const companyId = req.params.id;
    const deletedCompany = await deleteCompanyById(companyId);
    if (!deletedCompany) {
      return res.status(404).json({ message: "Company not found" });
    }
    res.status(200).json({ message: "Company deleted successfully." });
  } catch (error) {
    console.error("Error deleting company:", error);
    res
      .status(500)
      .json({ message: "Failed to delete company.", error: error.message });
  }
};

module.exports = {
    createCompanyController,
    getAllCompaniesController,
    getCompanyByIdController,
    updateCompanyByIdController,
    deleteCompanyByIdController
}