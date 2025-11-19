const { expect } = require('chai')
const { parseCSV, formatLine } = require('../../src/utils/csvParser')

describe('CSV Parser', () => {
  describe('parseCSV', () => {
    it('should parse valid CSV content', () => {
      const csvContent = `file,text,number,hex
test.csv,sample text,123,abcdef1234567890abcdef1234567890
test.csv,another text,456,1234567890abcdef1234567890abcdef`

      const result = parseCSV(csvContent)

      expect(result).to.be.an('array')
      expect(result).to.have.lengthOf(2)
      expect(result[0]).to.deep.equal({
        file: 'test.csv',
        text: 'sample text',
        number: '123',
        hex: 'abcdef1234567890abcdef1234567890'
      })
      expect(result[1]).to.deep.equal({
        file: 'test.csv',
        text: 'another text',
        number: '456',
        hex: '1234567890abcdef1234567890abcdef'
      })
    })

    it('should handle empty CSV content', () => {
      expect(parseCSV('')).to.deep.equal([])
      expect(parseCSV('   ')).to.deep.equal([])
      expect(parseCSV('\n\n')).to.deep.equal([])
    })

    it('should handle CSV with only headers', () => {
      const csvContent = 'file,text,number,hex'
      const result = parseCSV(csvContent)
      expect(result).to.deep.equal([])
    })

    it('should skip empty lines', () => {
      const csvContent = `file,text,number,hex
test.csv,text1,123,abcdef1234567890abcdef1234567890

test.csv,text2,456,1234567890abcdef1234567890abcdef
`
      const result = parseCSV(csvContent)
      expect(result).to.have.lengthOf(2)
    })

    it('should handle CSV with missing values', () => {
      const csvContent = `file,text,number,hex
test.csv,text1,,abcdef1234567890abcdef1234567890
test.csv,,456,1234567890abcdef1234567890abcdef`

      const result = parseCSV(csvContent)
      expect(result).to.have.lengthOf(2)
      expect(result[0].number).to.equal('')
      expect(result[1].text).to.equal('')
    })

    it('should handle null or undefined input', () => {
      expect(parseCSV(null)).to.deep.equal([])
      expect(parseCSV(undefined)).to.deep.equal([])
    })

    it('should trim whitespace from values', () => {
      const csvContent = `file,text,number,hex
test.csv  ,  sample text  ,  123  ,  abcdef1234567890abcdef1234567890  `

      const result = parseCSV(csvContent)
      expect(result[0].file).to.equal('test.csv')
      expect(result[0].text).to.equal('sample text')
      expect(result[0].number).to.equal('123')
      expect(result[0].hex).to.equal('abcdef1234567890abcdef1234567890')
    })
  })

  describe('formatLine', () => {
    it('should format line correctly', () => {
      const line = {
        file: 'test.csv',
        text: 'sample text',
        number: '123',
        hex: 'abcdef1234567890abcdef1234567890'
      }

      const result = formatLine(line)

      expect(result).to.deep.equal({
        text: 'sample text',
        number: 123,
        hex: 'abcdef1234567890abcdef1234567890'
      })
    })

    it('should convert number string to integer', () => {
      const line = {
        file: 'test.csv',
        text: 'text',
        number: '12345',
        hex: 'abcdef1234567890abcdef1234567890'
      }

      const result = formatLine(line)
      expect(result.number).to.be.a('number')
      expect(result.number).to.equal(12345)
    })

    it('should convert number string to float', () => {
      const line = {
        file: 'test.csv',
        text: 'text',
        number: '123.45',
        hex: 'abcdef1234567890abcdef1234567890'
      }

      const result = formatLine(line)
      expect(result.number).to.be.a('number')
      expect(result.number).to.equal(123.45)
    })

    it('should exclude file property', () => {
      const line = {
        file: 'test.csv',
        text: 'text',
        number: '123',
        hex: 'abcdef1234567890abcdef1234567890'
      }

      const result = formatLine(line)
      expect(result).to.not.have.property('file')
    })

    it('should keep text and hex as strings', () => {
      const line = {
        file: 'test.csv',
        text: 'sample text',
        number: '123',
        hex: 'abcdef1234567890abcdef1234567890'
      }

      const result = formatLine(line)
      expect(result.text).to.be.a('string')
      expect(result.hex).to.be.a('string')
    })
  })
})
