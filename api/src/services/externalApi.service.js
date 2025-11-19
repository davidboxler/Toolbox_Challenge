const httpClient = require('../utils/httpClient')

async function getFilesList () {
  try {
    const response = await httpClient.get('/v1/secret/files')
    return response.data.files || []
  } catch (error) {
    console.error('Error fetching files list:', error.message)
    throw new Error('Failed to fetch files list from external API')
  }
}

async function downloadFile (fileName) {
  try {
    const response = await httpClient.get(`/v1/secret/file/${fileName}`)
    return response.data
  } catch (error) {
    if (error.response && error.response.status === 404) {
      console.warn(`File not found: ${fileName}`)
    } else {
      console.error(`Error downloading file ${fileName}:`, error.message)
    }
    return null
  }
}

module.exports = {
  getFilesList,
  downloadFile
}
