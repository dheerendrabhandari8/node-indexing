const axios = require("axios");

module.exports = async function apiPush(url) {
    try {
        await axios.post(
            "https://indexing.googleapis.com/v3/urlNotifications:publish",
            {
                url,
                type: "URL_UPDATED"
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.GOOGLE_TOKEN}`,
                    "Content-Type": "application/json"
                }
            }
        );
    } catch (e) {
        console.error("API push error:", e.message);
    }

    return { apiPush: "done" };
};
