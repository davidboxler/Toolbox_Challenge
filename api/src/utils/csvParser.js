function parseCSV (csvContent) {
  if (!csvContent || csvContent.trim() === '') {
    return []
  }

  const lines = csvContent.trim().split('\n')

  if (lines.length === 0) {
    return []
  }

  const header = lines[0].split(',').map(h => h.trim())

  const data = []
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim()

    if (line === '') {
      continue
    }

    const values = line.split(',').map(v => v.trim())

    const obj = {}
    for (let j = 0; j < header.length; j++) {
      obj[header[j]] = values[j] || ''
    }

    data.push(obj)
  }

  return data
}

function formatLine (line) {
  return {
    text: line.text,
    number: Number(line.number),
    hex: line.hex
  }
}

module.exports = {
  parseCSV,
  formatLine
}
