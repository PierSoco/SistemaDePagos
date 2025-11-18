const {
  loadWorkbook,
  readSheet,
  writeSheet,
} = require('./workbook.service');

const COMPANY_SHEET = 'Empresa';
const COMPANY_HEADERS = ['Id', 'Nombre', 'Vigente'];

function normalizeId(value) {
  const parsed = Number.parseInt(value, 10);
  return Number.isNaN(parsed) ? null : parsed;
}

function normalizeName(value) {
  return String(value ?? '').trim();
}

function normalizeVigente(value) {
  if (value === undefined || value === null) {
    return false;
  }
  const normalized = String(value).trim().toLowerCase();
  if (!normalized) {
    return false;
  }
  return ['x', '1', 'true', 'si', 's\u00ed', 'activo'].includes(normalized);
}

function toCompany(row) {
  const idEmpresa = normalizeId(row.Id);
  const nombre = normalizeName(row.Nombre);
  if (!idEmpresa || !nombre) {
    return null;
  }
  return {
    idEmpresa,
    nombre,
    vigente: normalizeVigente(row.Vigente),
  };
}

function toSheetRow(company) {
  return {
    Id: company.idEmpresa,
    Nombre: company.nombre,
    Vigente: company.vigente ? 'X' : '',
  };
}

function sortById(a, b) {
  return a.idEmpresa - b.idEmpresa;
}

function readCompanies() {
  const workbook = loadWorkbook();
  const rows = readSheet(workbook, COMPANY_SHEET);
  const companies = rows
    .map(toCompany)
    .filter(Boolean)
    .sort(sortById);
  return { workbook, companies };
}

function saveCompanies(workbook, companies) {
  const rows = companies.map(toSheetRow);
  writeSheet(workbook, COMPANY_SHEET, rows, COMPANY_HEADERS);
}

function getAllCompanies() {
  const { companies } = readCompanies();
  return companies;
}

function getActiveCompanies() {
  return getAllCompanies().filter((company) => company.vigente);
}

function createCompany(payload) {
  const { workbook, companies } = readCompanies();
  const maxId = companies.reduce((acc, company) => Math.max(acc, company.idEmpresa), 0);
  const nombre = normalizeName(payload.nombre);
  if (!nombre) {
    throw new Error('El nombre de la empresa es obligatorio.');
  }

  const newCompany = {
    idEmpresa: maxId + 1,
    nombre,
    vigente:
      payload.vigente === undefined
        ? true
        : normalizeVigente(payload.vigente),
  };

  companies.push(newCompany);
  companies.sort(sortById);

  saveCompanies(workbook, companies);
  return newCompany;
}

function updateCompany(id, payload) {
  const { workbook, companies } = readCompanies();
  const company = companies.find((item) => item.idEmpresa === id);
  if (!company) {
    return null;
  }

  if (payload.nombre !== undefined) {
    const nombre = normalizeName(payload.nombre);
    if (!nombre) {
      throw new Error('El nombre de la empresa no puede quedar vacio.');
    }
    company.nombre = nombre;
  }

  if (payload.vigente !== undefined) {
    company.vigente = normalizeVigente(payload.vigente);
  }

  saveCompanies(workbook, companies);
  return company;
}

function deleteCompany(id) {
  const { workbook, companies } = readCompanies();
  const index = companies.findIndex((item) => item.idEmpresa === id);
  if (index === -1) {
    return false;
  }

  companies.splice(index, 1);
  saveCompanies(workbook, companies);
  return true;
}

module.exports = {
  getAllCompanies,
  getActiveCompanies,
  createCompany,
  updateCompany,
  deleteCompany,
};
