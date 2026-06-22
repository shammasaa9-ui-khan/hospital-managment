const express = require('express');
const router = express.Router();
const { getallhospital, getallhospitalByid, addDelatils, UpdatedHosId, deletedId } = require('../controll/doctor_control');
const { protect, authorize } = require('../middleware/auth-middleware');

router.get('/get', getallhospital);
router.get('/get/:id', getallhospitalByid)
router.post('/add', protect, authorize('admin'), addDelatils)
router.put('/update/:id', protect, authorize('admin'), UpdatedHosId)
router.delete('/delete/:id', protect, authorize('admin'), deletedId)
module.exports = router;
