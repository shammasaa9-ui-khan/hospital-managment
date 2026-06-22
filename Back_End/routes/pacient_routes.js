const express = require('express');
const router = express.Router();
const {addPatient} = require('../controll/pacient_controller');

router.post('/add', addPatient);

module.exports = router;
