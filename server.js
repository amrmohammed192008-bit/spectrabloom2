
const express = require('express');
const fs = require('fs');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('../frontend'));

const dataFile = './data.json';

if(!fs.existsSync(dataFile)) fs.writeFileSync(dataFile, JSON.stringify({boxes: []}));

app.get('/data', (req, res) => {
  const data = JSON.parse(fs.readFileSync(dataFile));
  res.json(data);
});

app.post('/data', (req, res) => {
  fs.writeFileSync(dataFile, JSON.stringify(req.body));
  res.json({status:'ok'});
});

app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
