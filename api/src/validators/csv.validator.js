const { CSV_HEADERS, HEX_LENGTH } = require('../config/constants')

function hasAllFields (line) {
  if (!line || typeof line !== 'object') {
    return false
  }
  return CSV_HEADERS.every(field => field in line)
}

function isValidNumber (value) {
  if (value === null || value === undefined || value === '') {
    return false
  }
  return !isNaN(Number(value)) && isFinite(value)
}

function isValidHex (value) {
  if (!value || typeof value !== 'string') {
    return false
  }
  const hexRegex = /^[0-9a-fA-F]+$/
  return value.length === HEX_LENGTH && hexRegex.test(value)
}

function validateLine (line) {
  if (!hasAllFields(line)) {
    return false
  }

  if (!isValidNumber(line.number)) {
    return false
  }

  if (!isValidHex(line.hex)) {
    return false
  }

  if (!line.text || !line.file) {
    return false
  }

  return true
}

module.exports = {
  validateLine,
  isValidNumber,
  isValidHex,
  hasAllFields
}
