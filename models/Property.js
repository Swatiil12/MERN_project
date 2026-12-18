const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    propertyName: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      required: true,
    },

    nearbyCollege: {
      type: String,
      required: true,
    },

    roomType: {
      type: String,
      required: true,
    },

    rent: {
      type: Number,
      required: true,
    },

    deposit: {
      type: Number,
      required: true,
    },

    roomsAvailable: {
      type: Number,
      required: true,
    },

    gender: {
      type: String,
      required: true,
    },

    description: {
      type: String,
    },

    wifi: {
      type: Boolean,
      default: false,
    },

    food: {
      type: Boolean,
      default: false,
    },

    parking: {
      type: Boolean,
      default: false,
    },

    laundry: {
      type: Boolean,
      default: false,
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Property", propertySchema);