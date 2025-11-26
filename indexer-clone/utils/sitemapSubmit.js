const httpClient = require("./httpClient");

/**
 * Submit a sitemap URL to Google and Bing
 * @param {string} sitemapUrl - Full URL to sitemap (e.g., https://example.com/sitemap.xml)
 */
async function submitSitemap(sitemapUrl) {
    const encodedUrl = encodeURIComponent(sitemapUrl);

    const endpoints = [
        `https://www.google.com/ping?sitemap=${encodedUrl}`,
        `https://www.bing.com/ping?sitemap=${encodedUrl}`
    ];

    for (const endpoint of endpoints) {
        try {
            const response = await httpClient(endpoint, { timeout: 5000 });
            console.log(`Submitted sitemap to ${endpoint}: ${response.status}`);
        } catch (err) {
            console.error(`Failed to submit sitemap to ${endpoint}: ${err.message}`);
        }
    }
}

/**
 * Submit a single URL as a sitemap ping (optional)
 * @param {string} url - Single URL
 */
async function submitUrl(url) {
    const encodedUrl = encodeURIComponent(url);

    const endpoints = [
        `https://www.google.com/ping?sitemap=${encodedUrl}`,
        `https://www.bing.com/ping?sitemap=${encodedUrl}`
    ];

    for (const endpoint of endpoints) {
        try {
            const response = await httpClient(endpoint, { timeout: 5000 });
            console.log(`Submitted URL to ${endpoint}: ${response.status}`);
        } catch (err) {
            console.error(`Failed to submit URL to ${endpoint}: ${err.message}`);
        }
    }
}

module.exports = {
    submitSitemap,
    submitUrl
};
