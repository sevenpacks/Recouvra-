// src/config/config.js

module.exports = {
  jwtSecret: process.env.JWT_SECRET || 'supersecretkey',
  jwtExpiresIn: '1h',
  mongoURI: process.env.MONGO_URI || 'mongodb://localhost:27017/recouvra',
};
