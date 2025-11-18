const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const companiesRouter = require('./routes/companies.routes');
const salesRouter = require('./routes/sales.routes');
const salesController = require('./controllers/sales.controller');
const errorHandler = require('./middleware/error-handler');

const app = express();

app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: false }));
app.use(morgan('dev'));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/empresas', companiesRouter);
app.use('/ventas', salesRouter);
app.post('/api/pagos', salesController.createSale);

app.use(errorHandler);

module.exports = app;
