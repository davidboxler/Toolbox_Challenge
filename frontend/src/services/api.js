const API_BASE_URL = process.env.NODE_ENV === 'production' ? '' : 'http://localhost:3000'

export const filesAPI = {
  async getFilesData (fileName = null) {
    try {
      const url = fileName
        ? `${API_BASE_URL}/files/data?fileName=${encodeURIComponent(fileName)}`
        : `${API_BASE_URL}/files/data`

      const response = await fetch(url)

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Error fetching files data:', error)
      throw error
    }
  },

  async getFilesList () {
    try {
      const response = await fetch(`${API_BASE_URL}/files/list`)

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      return data.files || []
    } catch (error) {
      console.error('Error fetching files list:', error)
      throw error
    }
  }
}
