const express = require('express');
const router = express.Router();

const { getallpara ,getallparaByid,addpara} = require('../controll/paragraph');

router.get('/get', getallpara);
router.get('/get/:id', getallparaByid);
router.post('/add', addpara);

module.exports = router;
