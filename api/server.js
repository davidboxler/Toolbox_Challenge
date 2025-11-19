const app = require('./app')
const { PORT, NODE_ENV } = require('./src/config/constants')

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} in ${NODE_ENV} mode`)
  console.log(`Health check: http://localhost:${PORT}/health`)
  console.log(`Files data: http://localhost:${PORT}/files/data`)
  console.log(`Files list: http://localhost:${PORT}/files/list`)
})

process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully...')
  server.close(() => {
    console.log('Server closed')
    process.exit(0)
  })
})

module.exports = server
