const express = require('express');
const controller = require('../controllers/companies.controller');

const router = express.Router();

router.get('/', controller.getCompanies);
router.get('/vigentes', controller.getActiveCompanies);
router.post('/', controller.createCompany);
router.patch('/:id', controller.updateCompany);
router.delete('/:id', controller.deleteCompany);

module.exports = router;
