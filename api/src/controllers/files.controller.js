const filesService = require('../services/files.service')

async function getFilesData (req, res, next) {
  try {
    const { fileName } = req.query
    const data = await filesService.getAllFilesData(fileName)

    res.json(data)
  } catch (error) {
    next(error)
  }
}

async function getFilesList (req, res, next) {
  try {
    const files = await filesService.getFilesList()

    res.json({ files })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  getFilesData,
  getFilesList
}
