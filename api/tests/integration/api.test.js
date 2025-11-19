const { expect } = require('chai')
const request = require('supertest')
const app = require('../../app')

describe('API Integration Tests', () => {
  describe('GET /health', () => {
    it('should return 200 and health status', (done) => {
      request(app)
        .get('/health')
        .expect(200)
        .end((err, res) => {
          if (err) return done(err)
          expect(res.body).to.have.property('status')
          expect(res.body.status).to.equal('ok')
          expect(res.body).to.have.property('timestamp')
          done()
        })
    })

    it('should return JSON content type', (done) => {
      request(app)
        .get('/health')
        .expect('Content-Type', /json/)
        .expect(200, done)
    })
  })

  describe('GET /files/list', () => {
    it('should return 200 and list of files', (done) => {
      request(app)
        .get('/files/list')
        .expect(200)
        .end((err, res) => {
          if (err) return done(err)
          expect(res.body).to.have.property('files')
          expect(res.body.files).to.be.an('array')
          done()
        })
    })

    it('should return JSON content type', (done) => {
      request(app)
        .get('/files/list')
        .expect('Content-Type', /json/)
        .expect(200, done)
    })
  })

  describe('GET /files/data', () => {
    it('should return 200 and array of files with data', function (done) {
      this.timeout(15000) // Increase timeout for external API calls

      request(app)
        .get('/files/data')
        .expect(200)
        .end((err, res) => {
          if (err) return done(err)
          expect(res.body).to.be.an('array')
          done()
        })
    })

    it('should return JSON content type', function (done) {
      this.timeout(15000)

      request(app)
        .get('/files/data')
        .expect('Content-Type', /json/)
        .expect(200, done)
    })

    it('should return file objects with correct structure', function (done) {
      this.timeout(15000)

      request(app)
        .get('/files/data')
        .expect(200)
        .end((err, res) => {
          if (err) return done(err)

          if (res.body.length > 0) {
            const fileObj = res.body[0]
            expect(fileObj).to.have.property('file')
            expect(fileObj).to.have.property('lines')
            expect(fileObj.lines).to.be.an('array')

            if (fileObj.lines.length > 0) {
              const line = fileObj.lines[0]
              expect(line).to.have.property('text')
              expect(line).to.have.property('number')
              expect(line).to.have.property('hex')
              expect(line.number).to.be.a('number')
              expect(line.text).to.be.a('string')
              expect(line.hex).to.be.a('string')
              expect(line.hex).to.have.lengthOf(32)
            }
          }
          done()
        })
    })

    it('should filter by fileName when provided', function (done) {
      this.timeout(15000)

      const fileName = 'test3.csv'
      request(app)
        .get(`/files/data?fileName=${fileName}`)
        .expect(200)
        .end((err, res) => {
          if (err) return done(err)

          expect(res.body).to.be.an('array')
          if (res.body.length > 0) {
            expect(res.body[0].file).to.equal(fileName)
          }
          done()
        })
    })

    it('should return empty array for non-existent file', function (done) {
      this.timeout(15000)

      request(app)
        .get('/files/data?fileName=nonexistent.csv')
        .expect(200)
        .end((err, res) => {
          if (err) return done(err)
          expect(res.body).to.be.an('array')
          expect(res.body).to.have.lengthOf(0)
          done()
        })
    })
  })

  describe('GET /invalid-route', () => {
    it('should return 404 for invalid routes', (done) => {
      request(app)
        .get('/invalid-route')
        .expect(404)
        .end((err, res) => {
          if (err) return done(err)
          expect(res.body).to.have.property('error')
          expect(res.body.error).to.have.property('message')
          expect(res.body.error.message).to.equal('Route not found')
          expect(res.body.error.status).to.equal(404)
          done()
        })
    })

    it('should return JSON error response', (done) => {
      request(app)
        .get('/nonexistent')
        .expect('Content-Type', /json/)
        .expect(404, done)
    })
  })

  describe('CORS', () => {
    it('should have CORS headers', (done) => {
      request(app)
        .get('/health')
        .expect(200)
        .end((err, res) => {
          if (err) return done(err)
          expect(res.headers).to.have.property('access-control-allow-origin')
          done()
        })
    })
  })

  describe('Security Headers', () => {
    it('should have security headers from Helmet', (done) => {
      request(app)
        .get('/health')
        .expect(200)
        .end((err, res) => {
          if (err) return done(err)
          expect(res.headers).to.have.property('x-content-type-options')
          done()
        })
    })
  })
})
