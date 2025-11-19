import { useFilesData } from './hooks/useFilesData'
import { FilesTable } from './components/FilesTable'
import { FileFilter } from './components/FileFilter'
import 'bootstrap/dist/css/bootstrap.min.css'

export default function App () {
  const { data, loading, error, selectedFile, handleFileFilter, reload } = useFilesData()

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-12">
          <h1 className="mb-4 text-center">Toolbox Challenge</h1>

          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <FileFilter
                selectedFile={selectedFile}
                onFileChange={handleFileFilter}
              />

              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="card-title mb-0">Files Data</h5>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={reload}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Loading...
                    </>
                  ) : (
                    'Reload'
                  )}
                </button>
              </div>

              {error && (
                <div className="alert alert-danger" role="alert">
                  <strong>Error:</strong> {error}
                </div>
              )}

              {loading && !data.length ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p className="mt-3">Loading data...</p>
                </div>
              ) : (
                <FilesTable data={data} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
