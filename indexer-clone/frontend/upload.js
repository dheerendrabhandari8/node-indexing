async function uploadFile() {
    const fileInput = document.getElementById("fileInput");
    const resultEl = document.getElementById("result");

    if (!fileInput.files.length) {
        alert("Please select a file");
        return;
    }

    const file = fileInput.files[0];

    // Only accept text files
    if (file.type !== "text/plain") {
        alert("Please upload a .txt file");
        return;
    }

    // Read file content
    const text = await file.text();

    // Split by lines and clean
    const urls = text
        .split(/\r?\n/)
        .map(line => line.trim())
        .filter(line => line.length > 0);

    if (!urls.length) {
        alert("No URLs found in the file");
        return;
    }

    resultEl.textContent = "Sending URLs to server...";

    try {
        const response = await fetch("/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ urls })
        });

        const json = await response.json();

        if (json.error) {
            resultEl.textContent = `Error: ${json.error}`;
            return;
        }

        resultEl.innerHTML = `
            <h3>Upload Completed</h3>
            <p>Queued ${json.jobIds.length} URLs.</p>
            <pre>${JSON.stringify(json, null, 2)}</pre>
        `;
    } catch (err) {
        resultEl.textContent = `Request failed: ${err.message}`;
    }
}
