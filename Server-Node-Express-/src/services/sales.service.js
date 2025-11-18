const {
  loadWorkbook,
  readSheet,
  writeSheet,
  XLSX,
} = require('./workbook.service');

const SALES_SHEET = 'Ventas';
const SALES_HEADERS = [
  'IdVenta',
  'IdEmpresa',
  'Nombre Cliente',
  'Apellido Cliente',
  'Importe',
  'Metodo Pago',
  'Fecha',
];

const MS_PER_DAY = 24 * 60 * 60 * 1000;
const EXCEL_EPOCH = Date.UTC(1899, 11, 30);

function normalizeId(value) {
  const parsed = Number.parseInt(value, 10);
  return Number.isNaN(parsed) ? null : parsed;
}

function normalizeAmount(value) {
  const parsed = Number.parseFloat(value);
  return Number.isNaN(parsed) ? null : parsed;
}

function excelSerialToISO(serial) {
  const numericSerial = Number(serial);
  if (Number.isNaN(numericSerial) || numericSerial <= 0) {
    return null;
  }
  const parsed = XLSX.SSF.parse_date_code(numericSerial);
  if (!parsed) {
    return null;
  }
  const year = parsed.y.toString().padStart(4, '0');
  const month = parsed.m.toString().padStart(2, '0');
  const day = parsed.d.toString().padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function isoToExcelSerial(value) {
  if (!value) {
    return null;
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return null;
  }
  const utc = Date.UTC(
    date.getUTCFullYear(),
    date.getUTCMonth(),
    date.getUTCDate(),
  );
  let serial = Math.floor((utc - EXCEL_EPOCH) / MS_PER_DAY);
  if (serial >= 60) {
    serial += 1;
  }
  return serial;
}

function toSale(row) {
  const idVenta = normalizeId(row.IdVenta);
  const idEmpresa = normalizeId(row.IdEmpresa);
  if (!idVenta) {
    return null;
  }

  const importe = normalizeAmount(row.Importe) ?? 0;
  const fechaDePago =
    excelSerialToISO(row.Fecha) ||
    (typeof row.Fecha === 'string' ? row.Fecha : null);

  return {
    idPago: idVenta,
    idVenta,
    idEmpresa,
    nombreCliente: String(row['Nombre Cliente'] ?? '').trim(),
    apellidoCliente: String(row['Apellido Cliente'] ?? '').trim(),
    importe,
    metodoDePago: String(row['Metodo Pago'] ?? '').trim(),
    fechaDePago,
  };
}

function toSheetRow(sale) {
  return {
    IdVenta: sale.idVenta,
    IdEmpresa: sale.idEmpresa ?? '',
    'Nombre Cliente': sale.nombreCliente ?? '',
    'Apellido Cliente': sale.apellidoCliente ?? '',
    Importe: sale.importe ?? '',
    'Metodo Pago': sale.metodoDePago ?? '',
    Fecha: sale.fechaExcelSerial ?? '',
  };
}

function readSales() {
  const workbook = loadWorkbook();
  const rows = readSheet(workbook, SALES_SHEET);
  const sales = rows.map(toSale).filter(Boolean);
  return { workbook, sales };
}

function saveSales(workbook, sales) {
  const rows = sales.map((sale) =>
    toSheetRow({
      ...sale,
      fechaExcelSerial:
        sale.fechaExcelSerial ?? isoToExcelSerial(sale.fechaDePago),
    }),
  );
  writeSheet(workbook, SALES_SHEET, rows, SALES_HEADERS);
}

function listSales() {
  const { sales } = readSales();
  return sales.sort((a, b) => a.idVenta - b.idVenta);
}

function createSale(payload) {
  const { workbook, sales } = readSales();
  const idEmpresa = normalizeId(payload.idEmpresa);
  if (!idEmpresa) {
    throw new Error('El idEmpresa es obligatorio.');
  }
  const nombreCliente = String(payload.nombreCliente ?? '').trim();
  if (!nombreCliente) {
    throw new Error('El nombre del cliente es obligatorio.');
  }
  const importe = normalizeAmount(payload.importe);
  if (importe === null) {
    throw new Error('El importe es obligatorio y debe ser numerico.');
  }

  const fechaISO =
    payload.fechaDePago ||
    new Date().toISOString().slice(0, 10);
  const fechaExcelSerial = isoToExcelSerial(fechaISO);
  if (fechaExcelSerial === null) {
    throw new Error('La fecha enviada no es valida.');
  }

  const maxId = sales.reduce((acc, sale) => Math.max(acc, sale.idVenta), 0);
  const newSale = {
    idPago: maxId + 1,
    idVenta: maxId + 1,
    idEmpresa,
    nombreCliente,
    apellidoCliente: String(payload.apellidoCliente ?? '').trim(),
    importe,
    metodoDePago: String(payload.metodoDePago ?? '').trim(),
    fechaDePago: fechaISO,
    fechaExcelSerial,
  };

  sales.push(newSale);
  sales.sort((a, b) => a.idVenta - b.idVenta);

  saveSales(workbook, sales);
  return newSale;
}

module.exports = {
  listSales,
  createSale,
};
