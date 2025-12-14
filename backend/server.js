// Express Server Entry Point
// Starts the backend API server on the specified port

const app = require('./app');

// Server configuration - use PORT from environment or default to 5000
const PORT = process.env.PORT || 5000;

// Start listening for incoming requests
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
