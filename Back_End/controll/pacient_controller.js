const Patient = require('../Models/pacient');

exports.addPatient = async (req,res)=>{
  const patient = new Patient(req.body);
  await patient.save();
  res.json(patient);
};
