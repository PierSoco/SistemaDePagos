require('dotenv').config();
const app = require('./app');
const { port, workbookPath } = require('./config');

app.listen(port, () => {
  console.log(`Servidor de pagos listo en http://localhost:${port}`);
  console.log(`Utilizando el archivo Excel: ${workbookPath}`);
});
