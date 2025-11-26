const axios = require("axios");

/**
 * Makes an HTTP GET or POST request with optional retries and timeout.
 *
 * @param {string} url - The URL to request
 * @param {object} options - Options for the request
 *   method: 'GET' | 'POST' (default 'GET')
 *   data: payload for POST
 *   headers: custom headers
 *   retries: number of retries (default 3)
 *   timeout: request timeout in ms (default 8000)
 * @returns {Promise<AxiosResponse>}
 */
async function httpClient(url, options = {}) {
    const {
        method = "GET",
        data = null,
        headers = {},
        retries = 3,
        timeout = 8000,
    } = options;

    for (let attempt = 1; attempt <= retries; attempt++) {
        try {
            const response = await axios({
                url,
                method,
                data,
                headers,
                timeout,
            });
            return response;
        } catch (err) {
            console.warn(`Request attempt ${attempt} failed for ${url}: ${err.message}`);
            if (attempt === retries) {
                throw err;
            }
            // Wait a bit before retrying
            await new Promise(r => setTimeout(r, 1000 * attempt));
        }
    }
}

module.exports = httpClient;
