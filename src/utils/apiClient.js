// src/utils/apiClient.js
const axios = require('axios');

class ApiClient {
  async get(url, config) {
    return await axios.get(url, config);
  }

  async post(url, data, config) {
    return await axios.post(url, data, config);
  }

  // Дополнительные методы для PUT, DELETE и т.д.
}

module.exports = new ApiClient();