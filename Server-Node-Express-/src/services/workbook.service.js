const fs = require('fs');
const XLSX = require('xlsx');
const { workbookPath } = require('../config');

function ensureWorkbookExists() {
  if (!fs.existsSync(workbookPath)) {
    throw new Error(`No se encontró el archivo de datos en: ${workbookPath}`);
  }
}

function loadWorkbook() {
  ensureWorkbookExists();
  return XLSX.readFile(workbookPath, {
    cellDates: false,
    cellNF: false,
    cellText: false,
  });
}

function readSheet(workbook, sheetName) {
  const sheet = workbook.Sheets[sheetName];
  if (!sheet) {
    throw new Error(`La hoja "${sheetName}" no existe en el Excel de pagos.`);
  }
  return XLSX.utils.sheet_to_json(sheet, {
    defval: '',
    raw: false,
  });
}

function writeSheet(workbook, sheetName, rows, headers) {
  const worksheet = XLSX.utils.json_to_sheet(rows, {
    header: headers,
    skipHeader: false,
  });

  workbook.Sheets[sheetName] = worksheet;
  if (!workbook.SheetNames.includes(sheetName)) {
    workbook.SheetNames.push(sheetName);
  }

  XLSX.writeFile(workbook, workbookPath);
}

module.exports = {
  XLSX,
  loadWorkbook,
  readSheet,
  writeSheet,
};
