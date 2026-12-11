const dotenv = require('dotenv');
dotenv.config();

const env = {
  PORT: process.env.PORT || 4000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/nespak',
  CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:3000',
};

if (!env.MONGODB_URI) {
  console.error('❌ MONGODB_URI is not defined in .env file');
  process.exit(1);
}

module.exports = { env };