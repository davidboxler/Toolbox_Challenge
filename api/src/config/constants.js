require('dotenv').config()

module.exports = {
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV || 'development',

  EXTERNAL_API_URL: process.env.EXTERNAL_API_URL || 'https://echo-serv.tbxnet.com',
  API_KEY: process.env.API_KEY || 'aSuperSecretKey',

  REQUEST_TIMEOUT: parseInt(process.env.REQUEST_TIMEOUT) || 10000,
  MAX_RETRIES: parseInt(process.env.MAX_RETRIES) || 3,
  RETRY_DELAY: 1000,

  CSV_HEADERS: ['file', 'text', 'number', 'hex'],
  HEX_LENGTH: 32
}
