const puppeteer = require("puppeteer");

module.exports = async function simulateCrawl(url) {
    const browser = await puppeteer.launch({ headless: true });

    try {
        const page = await browser.newPage();
        await page.setUserAgent("Mozilla/5.0 Googlebot/2.1");
        await page.goto(url, { timeout: 8000 });
    } catch (e) {
        console.error("Crawl error:", e.message);
    }

    await browser.close();
    return { crawl: "done" };
};
