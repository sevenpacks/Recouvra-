// server.js

const app = require('./app');
const connectDB = require('./src/config/db');

const PORT = process.env.PORT || 3000;

// only connect when starting server
connectDB();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
