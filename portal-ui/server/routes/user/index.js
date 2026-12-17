// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const express = require('express');

const userProfileRoutes = require('./profile');
const { validateToken } = require('../middleware');

const router = express.Router();

router.use('/user/{*path}', [validateToken]);
router.use('/user/', userProfileRoutes);

module.exports = router;
