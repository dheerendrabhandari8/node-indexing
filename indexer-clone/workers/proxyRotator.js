/**
 * Simple Proxy Rotator Utility
 *
 * Usage:
 * const proxy = getProxy();
 * axios.get(url, { proxy });
 *
 * You can also rotate per request or per job.
 */

// Sample proxy list (replace with your own proxies)
const proxies = [
    { host: "123.45.67.89", port: 3128 },
    { host: "98.76.54.32", port: 8080 },
    { host: "111.222.333.444", port: 8000 }
];

let currentIndex = 0;

/**
 * Get next proxy in a round-robin manner
 * @returns {object} proxy object { host, port }
 */
function getProxy() {
    if (!proxies.length) return null; // no proxy

    const proxy = proxies[currentIndex];
    currentIndex = (currentIndex + 1) % proxies.length;
    return proxy;
}

module.exports = {
    getProxy
};
