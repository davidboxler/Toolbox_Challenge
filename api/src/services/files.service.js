const externalApiService = require('./externalApi.service')
const csvService = require('./csv.service')

async function getAllFilesData (fileName = null) {
  try {
    const filesList = await externalApiService.getFilesList()

    if (!filesList || filesList.length === 0) {
      console.log('No files available from external API')
      return []
    }

    const filesToProcess = fileName
      ? filesList.filter(f => f === fileName)
      : filesList

    if (fileName && filesToProcess.length === 0) {
      console.log(`File ${fileName} not found in available files`)
      return []
    }

    const downloadPromises = filesToProcess.map(async (file) => {
      const content = await externalApiService.downloadFile(file)

      if (!content) {
        return null
      }

      const lines = csvService.processCSV(content, file)

      return {
        file,
        lines
      }
    })

    const results = await Promise.all(downloadPromises)

    const validResults = results.filter(result =>
      result !== null && result.lines.length > 0
    )

    return validResults
  } catch (error) {
    console.error('Error in getAllFilesData:', error.message)
    throw error
  }
}

async function getFilesList () {
  return externalApiService.getFilesList()
}

module.exports = {
  getAllFilesData,
  getFilesList
}
