const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const BusSchema = new Schema(
  {
    busNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    capacity: {
      type: Number,
      required: true,
      min: 1,
    },
    type: {
      type: String,
      required: true,
      enum: ['Normal', 'VIP', 'Mini']
    },
    operatorCompany: {
      type: Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },
    companyId: {
      type: Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },
    features: [
      {
        name: {
          type: String,
          required: true,
        },
        available: {
          type: Boolean,
          default: false,
        },
      },
    ],
  },
  {timestamps: true});


const Bus =  mongoose.model("Bus", BusSchema);
module.exports = Bus;
