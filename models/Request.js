const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema(
  {
    requirements: {
      type: String,
      required: true,
    },

    budget: {
      type: Number,
      required: true,
    },

    deadline: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "Accepted",
        "In Progress",
        "Completed",
        "Delivered",
      ],
      default: "Pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Request", requestSchema);