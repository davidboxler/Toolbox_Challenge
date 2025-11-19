const axios = require('axios')
const { EXTERNAL_API_URL, API_KEY, REQUEST_TIMEOUT, MAX_RETRIES, RETRY_DELAY } = require('../config/constants')

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))

const httpClient = axios.create({
  baseURL: EXTERNAL_API_URL,
  timeout: REQUEST_TIMEOUT,
  headers: {
    'Authorization': `Bearer ${API_KEY}`,
    'Content-Type': 'application/json'
  }
})

async function retryRequest (fn, retriesLeft = MAX_RETRIES, delay = RETRY_DELAY) {
  try {
    return await fn()
  } catch (error) {
    if (retriesLeft === 0) {
      throw error
    }

    const shouldRetry = !error.response || error.response.status >= 500

    if (!shouldRetry) {
      throw error
    }

    console.warn(`Request failed, retrying... (${retriesLeft} retries left)`)
    await sleep(delay)

    return retryRequest(fn, retriesLeft - 1, delay * 2)
  }
}

module.exports = {
  get: async (url, config = {}) => {
    return retryRequest(() => httpClient.get(url, config))
  },

  post: async (url, data, config = {}) => {
    return retryRequest(() => httpClient.post(url, data, config))
  },

  getAxiosInstance: () => httpClient
}
