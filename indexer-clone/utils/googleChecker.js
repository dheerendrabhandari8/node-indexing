const axios = require("axios");

module.exports = async function checkIndexed(url) {
    try {
        const res = await axios.get(`https://www.google.com/search?q=site:${url}`, {
            headers: { "User-Agent": "Mozilla/5.0" }
        });

        return !res.data.includes("did not match any documents");
    } catch (e) {
        console.error("Check index error:", e.message);
        return false;
    }
};
