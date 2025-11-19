const { parseCSV, formatLine } = require('../utils/csvParser')
const { validateLine } = require('../validators/csv.validator')

function processCSV (csvContent, fileName) {
  if (!csvContent || csvContent.trim() === '') {
    console.log(`File ${fileName} is empty`)
    return []
  }

  const parsedLines = parseCSV(csvContent)

  if (parsedLines.length === 0) {
    console.log(`File ${fileName} has no data rows`)
    return []
  }

  const validLines = []
  let invalidCount = 0

  for (const line of parsedLines) {
    if (validateLine(line)) {
      validLines.push(formatLine(line))
    } else {
      invalidCount++
    }
  }

  if (invalidCount > 0) {
    console.log(`File ${fileName}: ${invalidCount} invalid lines skipped`)
  }

  return validLines
}

module.exports = {
  processCSV
}
