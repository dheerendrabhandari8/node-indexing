const axios = require("axios");

module.exports = async function pingEngine(url) {
    const sitemapUrl = encodeURIComponent(url);

    const endpoints = [
        `https://www.google.com/ping?sitemap=${sitemapUrl}`,
        `https://www.bing.com/ping?sitemap=${sitemapUrl}`
    ];

    for (const ep of endpoints) {
        try {
            await axios.get(ep);
        } catch (e) {}
    }

    return { ping: "done" };
};
