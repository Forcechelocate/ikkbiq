// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const express = require('express');

const utilisationReportDownloadRoutes = require('./utilisation-report-download');
const utilisationReportUploadRoutes = require('./utilisation-report-upload');
const previousReportsRoutes = require('./previous-reports');
const recordCorrectionRoutes = require('./record-correction');

const router = express.Router();

router.use('/', utilisationReportDownloadRoutes);
router.use('/', utilisationReportUploadRoutes);
router.use('/', previousReportsRoutes);
router.use('/', recordCorrectionRoutes);

module.exports = router;
