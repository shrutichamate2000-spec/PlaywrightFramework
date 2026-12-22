
import fs from "fs";
import path from "path";

// Get test-data folder from the Playwright project root.
const DATA_DIR = path.resolve(process.cwd(), "test-data");

// Read JSON file
function readJSON(fileName) {

    const filePath = path.join(DATA_DIR, fileName);

    // Check whether file exists
    if (!fs.existsSync(filePath)) {
        throw new Error(`File not found: ${filePath}`);
    }

    // Read JSON file
    const rawData = fs.readFileSync(filePath, "utf-8");

    // Convert JSON string into JavaScript object
    return JSON.parse(rawData);
}

export { readJSON };
