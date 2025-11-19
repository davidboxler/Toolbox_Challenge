const { expect } = require('chai')
const {
  isValidNumber,
  isValidHex,
  hasAllFields,
  validateLine
} = require('../../src/validators/csv.validator')

describe('CSV Validator', () => {
  describe('isValidNumber', () => {
    it('should return true for valid integers', () => {
      expect(isValidNumber('123')).to.be.true
      expect(isValidNumber('0')).to.be.true
      expect(isValidNumber('999999')).to.be.true
    })

    it('should return true for valid floats', () => {
      expect(isValidNumber('123.45')).to.be.true
      expect(isValidNumber('0.5')).to.be.true
      expect(isValidNumber('1.0')).to.be.true
    })

    it('should return false for non-numeric values', () => {
      expect(isValidNumber('abc')).to.be.false
      expect(isValidNumber('')).to.be.false
      expect(isValidNumber('12a')).to.be.false
      expect(isValidNumber(null)).to.be.false
      expect(isValidNumber(undefined)).to.be.false
    })

    it('should return false for NaN after parsing', () => {
      expect(isValidNumber('not-a-number')).to.be.false
    })
  })

  describe('isValidHex', () => {
    it('should return true for valid 32-character hex strings', () => {
      expect(isValidHex('abcdef1234567890abcdef1234567890')).to.be.true
      expect(isValidHex('ABCDEF1234567890ABCDEF1234567890')).to.be.true
      expect(isValidHex('0123456789abcdefABCDEF0123456789')).to.be.true
    })

    it('should return false for invalid length', () => {
      expect(isValidHex('abc')).to.be.false
      expect(isValidHex('abcdef1234567890abcdef12345678901')).to.be.false // 33 chars
      expect(isValidHex('abcdef1234567890abcdef123456789')).to.be.false // 31 chars
      expect(isValidHex('')).to.be.false
    })

    it('should return false for non-hex characters', () => {
      expect(isValidHex('ghijklmnopqrstuvwxyzghijklmnopqr')).to.be.false
      expect(isValidHex('abcdef1234567890abcdef12345678g0')).to.be.false
      expect(isValidHex('abcdef1234567890 bcdef1234567890')).to.be.false
    })

    it('should return false for null or undefined', () => {
      expect(isValidHex(null)).to.be.false
      expect(isValidHex(undefined)).to.be.false
    })
  })

  describe('hasAllFields', () => {
    it('should return true when all required fields are present', () => {
      const line = {
        file: 'test.csv',
        text: 'sample text',
        number: '123',
        hex: 'abcdef1234567890abcdef1234567890'
      }
      expect(hasAllFields(line)).to.be.true
    })

    it('should return false when any field is missing', () => {
      expect(hasAllFields({ text: 'a', number: '1', hex: 'a' })).to.be.false
      expect(hasAllFields({ file: 'a', number: '1', hex: 'a' })).to.be.false
      expect(hasAllFields({ file: 'a', text: 'a', hex: 'a' })).to.be.false
      expect(hasAllFields({ file: 'a', text: 'a', number: '1' })).to.be.false
    })

    it('should return false for empty object', () => {
      expect(hasAllFields({})).to.be.false
    })

    it('should return false for null or undefined', () => {
      expect(hasAllFields(null)).to.be.false
      expect(hasAllFields(undefined)).to.be.false
    })
  })

  describe('validateLine', () => {
    it('should return true for completely valid line', () => {
      const line = {
        file: 'test.csv',
        text: 'valid text',
        number: '12345',
        hex: 'a1b2c3d4e5f67890a1b2c3d4e5f67890'
      }
      expect(validateLine(line)).to.be.true
    })

    it('should return false when number is invalid', () => {
      const line = {
        file: 'test.csv',
        text: 'valid text',
        number: 'not-a-number',
        hex: 'a1b2c3d4e5f67890a1b2c3d4e5f67890'
      }
      expect(validateLine(line)).to.be.false
    })

    it('should return false when hex is invalid', () => {
      const line = {
        file: 'test.csv',
        text: 'valid text',
        number: '12345',
        hex: 'invalid-hex'
      }
      expect(validateLine(line)).to.be.false
    })

    it('should return false when text is missing', () => {
      const line = {
        file: 'test.csv',
        text: '',
        number: '12345',
        hex: 'a1b2c3d4e5f67890a1b2c3d4e5f67890'
      }
      expect(validateLine(line)).to.be.false
    })

    it('should return false when file is missing', () => {
      const line = {
        file: '',
        text: 'valid text',
        number: '12345',
        hex: 'a1b2c3d4e5f67890a1b2c3d4e5f67890'
      }
      expect(validateLine(line)).to.be.false
    })

    it('should return false when multiple fields are invalid', () => {
      const line = {
        file: '',
        text: '',
        number: 'abc',
        hex: '123'
      }
      expect(validateLine(line)).to.be.false
    })
  })
})
