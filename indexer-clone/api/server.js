const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const indexQueue = require("../queue/indexQueue");

const app = express();
app.use(bodyParser.json());

// Serve frontend static files
app.use("/", express.static(path.join(__dirname, "../frontend")));

// Submit URLs endpoint
app.post("/submit", async (req, res) => {
    const urls = req.body.urls || [];
    if (!urls.length) return res.status(400).json({ error: "No URLs provided" });

    const jobs = [];

    for (const url of urls) {
        const job = await indexQueue.add("index", { url });
        jobs.push(job.id);
    }

    res.json({ status: "queued", jobIds: jobs });
});

// Check job status
app.get("/status/:id", async (req, res) => {
    const job = await indexQueue.getJob(req.params.id);
    if (!job) return res.status(404).json({ error: "Job not found" });

    const state = await job.getState();
    const progress = job._progress;
    res.json({ state, progress });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`API running on port ${PORT}`));
