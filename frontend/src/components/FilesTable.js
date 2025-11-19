export function FilesTable ({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="alert alert-info" role="alert">
        No files data available
      </div>
    )
  }

  const allLines = data.flatMap(fileData =>
    fileData.lines.map(line => ({
      ...line,
      fileName: fileData.file
    }))
  )

  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover">
        <thead className="table-dark">
          <tr>
            <th scope="col">File Name</th>
            <th scope="col">Text</th>
            <th scope="col">Number</th>
            <th scope="col">Hex</th>
          </tr>
        </thead>
        <tbody>
          {allLines.map((line, index) => (
            <tr key={`${line.fileName}-${index}`}>
              <td>{line.fileName}</td>
              <td>{line.text}</td>
              <td>{line.number}</td>
              <td className="font-monospace">{line.hex}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
