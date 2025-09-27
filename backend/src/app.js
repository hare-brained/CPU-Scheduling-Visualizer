const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const { sequelize } = require('./models');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api', routes);

// health
app.get('/health', (req, res) => res.json({ ok: true }));

// sync DB
async function syncDb() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log('DB connected and synced');
  } catch (err) {
    console.error('DB sync error', err);
  }
}
syncDb();

module.exports = app;
