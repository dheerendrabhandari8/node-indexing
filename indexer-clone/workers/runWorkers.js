const { Worker } = require("bullmq");
const indexWorker = require("./indexWorker");

new Worker("indexingQueue", async (job) => {
    return await indexWorker(job);
}, {
    concurrency: 20,
    connection: {
        host: process.env.REDIS_HOST || "localhost",
        port: 6379
    }
});

console.log("Workers running...");
