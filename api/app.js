const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const requestLogger = require('./src/middlewares/requestLogger')
const errorHandler = require('./src/middlewares/errorHandler')
const filesRoutes = require('./src/routes/files.routes')

const app = express()

app.use(helmet())

app.use(cors())

app.use(requestLogger)

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/files', filesRoutes)

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.use((req, res) => {
  res.status(404).json({
    error: {
      message: 'Route not found',
      status: 404
    }
  })
})

app.use(errorHandler)

module.exports = app
