const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
  },
  rollNo: {
    type: Number,
    required: true,
  },
  division: {
    type: String,
    required: true,
  },
  year: {
    type: Number,
    required: true,
  },
  email: {
    type: String,
    unique: true,
  },
});
const studentModel = mongoose.model("studentdbs", studentSchema);
module.exports = { studentModel };
