const mongoose = require("mongoose");
const validator = require('validator')
const Schema = mongoose.Schema;

const CompanySchema = new Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    index: true
  },
  address: {
    type: String,
    required: true,
    trim: true,
  },
  phone: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    validate: {
        validator: (value) => /^09\d{8}$/.test(value),
        message: "Please enter a valid Syrian phone number",
      },
    index: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    validate: {
      validator: validator.isEmail,
      message: "Please Enter a valid Email"
    },
    index: true
  }
},{timestamps: true});

const Company = mongoose.model("Company", CompanySchema);
module.exports = Company;

