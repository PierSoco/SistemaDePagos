const express = require('express');
const controller = require('../controllers/sales.controller');

const router = express.Router();

router.get('/', controller.listSales);
router.post('/', controller.createSale);

module.exports = router;
