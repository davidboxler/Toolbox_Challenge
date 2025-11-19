import { useState, useEffect } from 'react'
import { filesAPI } from '../services/api'

export function FileFilter ({ selectedFile, onFileChange }) {
  const [files, setFiles] = useState([])

  useEffect(() => {
    async function loadFiles () {
      try {
        const filesList = await filesAPI.getFilesList()
        setFiles(filesList)
      } catch (error) {
        console.error('Failed to load files list:', error)
      }
    }
    loadFiles()
  }, [])

  return (
    <div className="mb-4">
      <label htmlFor="fileFilter" className="form-label">
        Filter by file:
      </label>
      <select
        id="fileFilter"
        className="form-select"
        value={selectedFile}
        onChange={(e) => onFileChange(e.target.value)}
      >
        <option value="">All Files</option>
        {files.map(file => (
          <option key={file} value={file}>
            {file}
          </option>
        ))}
      </select>
    </div>
  )
}
