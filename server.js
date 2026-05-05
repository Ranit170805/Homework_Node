/**
 * Server Entry Point
 * Starts the Express server on the specified port
 */
const app = require('./app');
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
