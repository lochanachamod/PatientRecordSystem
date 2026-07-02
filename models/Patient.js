const mongoose = require('mongoose');

const PatientSchema = new mongoose.Schema({
  PID: String,
  FirstName: String,
  LastName: String,
  Email: String,
  NearCity: String,
  Doctor: String,
  Guardian: String,
  MedicalConditions: [String],
  Medications: [String],
  Allergies: [String],
  Status: String,
  LastVisitDate: String
});

module.exports = mongoose.model('Patient', PatientSchema);