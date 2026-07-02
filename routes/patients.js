const express = require('express');
const router = express.Router();
const Patient = require('../models/patient');

// Add a new patient
router.post('/add', async (req, res) => {
  try {
    const patient = new Patient(req.body);
    await patient.save();
    res.status(201).send('Patient added');
  } catch (err) {
    res.status(500).send(err);
  }
});

// Get all patients
router.get('/all', async (req, res) => {
  try {
    const patients = await Patient.find();
    res.json(patients);
  } catch (err) {
    res.status(500).send(err);
  }
});

// Get patient by PID
router.get('/find/pid/:pid', async (req, res) => {
  const patient = await Patient.findOne({ PID: req.params.pid });
  if (!patient) {
    return res.status(404).json({ message: 'Not found' });
  }
  res.json(patient);
});


// Get by first name
router.get('/find/first/:firstName', async (req, res) => {
  const patients = await Patient.find({ FirstName: req.params.firstName });
  res.json(patients);
});

// Get by last name
router.get('/find/last/:lastName', async (req, res) => {
  const patients = await Patient.find({ LastName: req.params.lastName });
  res.json(patients);
});

// Get by email
router.get('/find/email/:email', async (req, res) => {
  const patient = await Patient.findOne({ Email: req.params.email });
  res.json(patient);
});

// Get by city
router.get('/find/city/:city', async (req, res) => {
  const patients = await Patient.find({ NearCity: req.params.city });
  res.json(patients);
});

// Get by doctor
router.get('/find/doctor/:doctor', async (req, res) => {
  const patients = await Patient.find({ Doctor: req.params.doctor });
  res.json(patients);
});

// Get by guardian
router.get('/find/guardian/:guardian', async (req, res) => {
    const patients = await Patient.find({ Guardian: req.params.guardian });
    res.json(patients);
});

// Get by status
router.get('/find/status/:status', async (req, res) => {
    const patients = await Patient.find({ Status: req.params.status });
    res.json(patients);
});

// ✅ Corrected: Update patient by PID
router.put('/update/pid/:pid', async (req, res) => {
  try {
    const { pid } = req.params;
    const updatedData = req.body;

    const updatedPatient = await Patient.findOneAndUpdate(
      { PID: pid }, // Correct key: 'PID', not 'pid'
      updatedData,
      { new: true }
    );

    if (!updatedPatient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    res.json(updatedPatient);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ Update patient by FirstName
router.put('/update/firstname/:firstname', async (req, res) => {
  try {
    const { firstname } = req.params;
    const updatedData = req.body;

    const updatedPatient = await Patient.findOneAndUpdate(
      { FirstName: firstname }, // Match schema field: 'FirstName'
      updatedData,
      { new: true }
    );

    if (!updatedPatient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    res.json(updatedPatient);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
