const app = require('./app');
const db = require('./models');
const PORT = process.env.PORT || 3000;

(async () => {
  try {
    // sync db in development (or use migrations in production)
    await db.sequelize.sync(); // replace with migration in production
    app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
  } catch (err) {
    console.error('Unable to start server', err);
    process.exit(1);
  }
})();
