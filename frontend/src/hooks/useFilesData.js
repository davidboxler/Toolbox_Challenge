import { useState, useEffect, useCallback } from 'react'
import { filesAPI } from '../services/api'

export function useFilesData () {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedFile, setSelectedFile] = useState('')

  const fetchData = useCallback(async (fileName = null) => {
    try {
      setLoading(true)
      setError(null)
      const filesData = await filesAPI.getFilesData(fileName)
      setData(filesData)
    } catch (err) {
      setError(err.message || 'Failed to fetch data')
      setData([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData(selectedFile || null)
  }, [selectedFile, fetchData])

  const handleFileFilter = useCallback((fileName) => {
    setSelectedFile(fileName)
  }, [])

  const reload = useCallback(() => {
    fetchData(selectedFile || null)
  }, [selectedFile, fetchData])

  return {
    data,
    loading,
    error,
    selectedFile,
    handleFileFilter,
    reload
  }
}
