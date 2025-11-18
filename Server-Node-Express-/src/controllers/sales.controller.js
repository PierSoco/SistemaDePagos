const salesService = require('../services/sales.service');

function listSales(_req, res, next) {
  try {
    const sales = salesService.listSales();
    res.json(sales);
  } catch (error) {
    next(error);
  }
}

function createSale(req, res, next) {
  try {
    const sale = salesService.createSale(req.body ?? {});
    res.status(201).json(sale);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  listSales,
  createSale,
};
