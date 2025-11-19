const { expect } = require('chai')
const csvService = require('../../src/services/csv.service')

describe('CSV Service', () => {
  describe('processCSV', () => {
    it('should process valid CSV content and return formatted lines', () => {
      const csvContent = `file,text,number,hex
test.csv,valid text,123,abcdef1234567890abcdef1234567890
test.csv,another text,456,1234567890abcdef1234567890abcdef`
      const fileName = 'test.csv'

      const result = csvService.processCSV(csvContent, fileName)

      expect(result).to.be.an('array')
      expect(result).to.have.lengthOf(2)
      expect(result[0]).to.deep.equal({
        text: 'valid text',
        number: 123,
        hex: 'abcdef1234567890abcdef1234567890'
      })
      expect(result[1]).to.deep.equal({
        text: 'another text',
        number: 456,
        hex: '1234567890abcdef1234567890abcdef'
      })
    })

    it('should filter out invalid lines', () => {
      const csvContent = `file,text,number,hex
test.csv,valid text,123,abcdef1234567890abcdef1234567890
test.csv,invalid,not-a-number,abcdef1234567890abcdef1234567890
test.csv,also invalid,456,invalid-hex
test.csv,,789,abcdef1234567890abcdef1234567890`
      const fileName = 'test.csv'

      const result = csvService.processCSV(csvContent, fileName)

      expect(result).to.have.lengthOf(1)
      expect(result[0].text).to.equal('valid text')
    })

    it('should add fileName to each line', () => {
      const csvContent = `file,text,number,hex
test.csv,text,123,abcdef1234567890abcdef1234567890`
      const fileName = 'test.csv'

      const result = csvService.processCSV(csvContent, fileName)
      expect(result).to.have.lengthOf(1)
    })

    it('should handle empty CSV content', () => {
      const result = csvService.processCSV('', 'test.csv')
      expect(result).to.deep.equal([])
    })

    it('should handle CSV with only invalid lines', () => {
      const csvContent = `file,text,number,hex
test.csv,invalid,abc,123
test.csv,,456,789`
      const fileName = 'test.csv'

      const result = csvService.processCSV(csvContent, fileName)
      expect(result).to.deep.equal([])
    })

    it('should filter lines with invalid hex (wrong length)', () => {
      const csvContent = `file,text,number,hex
test.csv,text,123,abc`
      const fileName = 'test.csv'

      const result = csvService.processCSV(csvContent, fileName)
      expect(result).to.deep.equal([])
    })

    it('should filter lines with invalid hex (non-hex characters)', () => {
      const csvContent = `file,text,number,hex
test.csv,text,123,ghijklmnopqrstuvwxyzghijklmnopqr`
      const fileName = 'test.csv'

      const result = csvService.processCSV(csvContent, fileName)
      expect(result).to.deep.equal([])
    })

    it('should handle lines with missing text field', () => {
      const csvContent = `file,text,number,hex
test.csv,,123,abcdef1234567890abcdef1234567890`
      const fileName = 'test.csv'

      const result = csvService.processCSV(csvContent, fileName)
      expect(result).to.deep.equal([])
    })

    it('should process CSV with float numbers', () => {
      const csvContent = `file,text,number,hex
test.csv,text,123.45,abcdef1234567890abcdef1234567890`
      const fileName = 'test.csv'

      const result = csvService.processCSV(csvContent, fileName)

      expect(result).to.have.lengthOf(1)
      expect(result[0].number).to.equal(123.45)
    })

    it('should handle CSV with mixed valid and invalid lines', () => {
      const csvContent = `file,text,number,hex
test.csv,valid1,100,abcdef1234567890abcdef1234567890
test.csv,invalid,xyz,abcdef1234567890abcdef1234567890
test.csv,valid2,200,1234567890abcdef1234567890abcdef
test.csv,invalid,,abcdef1234567890abcdef1234567890
test.csv,valid3,300,a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4`
      const fileName = 'test.csv'

      const result = csvService.processCSV(csvContent, fileName)

      expect(result).to.have.lengthOf(3)
      expect(result[0].text).to.equal('valid1')
      expect(result[1].text).to.equal('valid2')
      expect(result[2].text).to.equal('valid3')
    })

    it('should handle uppercase hex values', () => {
      const csvContent = `file,text,number,hex
test.csv,text,123,ABCDEF1234567890ABCDEF1234567890`
      const fileName = 'test.csv'

      const result = csvService.processCSV(csvContent, fileName)

      expect(result).to.have.lengthOf(1)
      expect(result[0].hex).to.equal('ABCDEF1234567890ABCDEF1234567890')
    })
  })
})
