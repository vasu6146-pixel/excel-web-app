const express = require('express');
const xlsx = require('xlsx');

const app = express();

app.get('/', (req, res) => {
  const workbook = xlsx.readFile('data.xlsx');
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const data = xlsx.utils.sheet_to_json(sheet);

  let html = `
  <html>
  <head>
    <title>Excel Data</title>
    <meta http-equiv="refresh" content="5">
  </head>
  <body>

  <h2>Car Sales Data</h2>
  <table border="1">
  `;

  data.forEach(row => {
    html += "<tr>";
    Object.values(row).forEach(cell => {
      html += "<td>" + cell + "</td>";
    });
    html += "</tr>";
  });

  html += `
  </table>
  </body>
  </html>
  `;

  res.send(html);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
