const path = require('path');

const rootDir = path.resolve(__dirname, '..', '..');
const defaultWorkbook = path.join(rootDir, 'RoblesPayments database.xlsx');

const config = {
  port: Number(process.env.PORT) || 3000,
  workbookPath: process.env.WORKBOOK_PATH
    ? path.resolve(process.env.WORKBOOK_PATH)
    : defaultWorkbook,
};

module.exports = config;
