const ping = require("./pingWorker");
const crawl = require("./crawlWorker");
const apiPush = require("./apiWorker");
const check = require("../utils/googleChecker");

module.exports = async function runIndexingJob(job) {
    const url = job.data.url;

    try {
        // Step 1: Ping search engines
        await ping(url);

        // Step 2: Simulate crawl
        await crawl(url);

        // Step 3: Google Indexing API
        await apiPush(url);

        // Step 4: Wait for a few seconds to let things propagate
        await new Promise(r => setTimeout(r, 4000));

        // Step 5: Check if indexed
        const indexed = await check(url);

        return { url, indexed };
    } catch (err) {
        console.error("Error processing URL:", url, err);
        return { url, indexed: false, error: err.message };
    }
};
