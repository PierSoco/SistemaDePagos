const companyService = require('../services/companies.service');

function getCompanies(_req, res, next) {
  try {
    const companies = companyService.getAllCompanies();
    res.json(companies);
  } catch (error) {
    next(error);
  }
}

function getActiveCompanies(_req, res, next) {
  try {
    const companies = companyService.getActiveCompanies();
    res.json(companies);
  } catch (error) {
    next(error);
  }
}

function createCompany(req, res, next) {
  try {
    const company = companyService.createCompany(req.body ?? {});
    res.status(201).json(company);
  } catch (error) {
    next(error);
  }
}

function updateCompany(req, res, next) {
  try {
    const id = Number.parseInt(req.params.id, 10);
    if (Number.isNaN(id)) {
      return res.status(400).json({ message: 'El id enviado no es valido.' });
    }
    const updated = companyService.updateCompany(id, req.body ?? {});
    if (!updated) {
      return res.status(404).json({ message: 'Empresa no encontrada.' });
    }
    return res.json(updated);
  } catch (error) {
    return next(error);
  }
}

function deleteCompany(req, res, next) {
  try {
    const id = Number.parseInt(req.params.id, 10);
    if (Number.isNaN(id)) {
      return res.status(400).json({ message: 'El id enviado no es valido.' });
    }
    const deleted = companyService.deleteCompany(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Empresa no encontrada.' });
    }
    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getCompanies,
  getActiveCompanies,
  createCompany,
  updateCompany,
  deleteCompany,
};
