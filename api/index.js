const app = require('../server/server');

module.exports = async (req, res) => {
  await app.initDb();
  return app(req, res);
};
