const express = require('express');
const router = express.Router();
const {getalldepartment ,getalldepartmentByid , adddepartment, Updateddepartment, deletedId } = require('../controll/department_card');
const { protect, authorize } = require('../middleware/auth-middleware');

router.get('/get',getalldepartment );
router.get('/get/:id',getalldepartmentByid )
router.post('/add', protect, authorize('admin'), adddepartment)
router.put('/update/:id', protect, authorize('admin'), Updateddepartment)
router.delete('/delete/:id', protect, authorize('admin'), deletedId)
module.exports = router;
