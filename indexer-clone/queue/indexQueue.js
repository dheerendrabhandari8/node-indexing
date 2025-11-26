const { Queue } = require("bullmq");

const queue = new Queue("indexingQueue", {
    connection: {
        host: process.env.REDIS_HOST || "localhost",
        port: 6379
    }
});

module.exports = queue;
