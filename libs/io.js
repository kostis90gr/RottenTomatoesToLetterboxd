const fs = require("node:fs/promises");

const { INPUT_FILE, OUTPUT_FILE } = require("./config");

// -----------------------------------------------------------------------------
// Logging
// -----------------------------------------------------------------------------

function log(message) {
    console.log(`[${new Date().toISOString()}] ${message}`);
}

function warn(message) {
    console.warn(`[${new Date().toISOString()}] ${message}`);
}

function logError(message) {
    console.error(`[${new Date().toISOString()}] ${message}`);
}

// -----------------------------------------------------------------------------
// Read/Write functions
// -----------------------------------------------------------------------------

async function readInput() {
    log(`Reading fetch command from ${INPUT_FILE}.`);

    const input = await fs.readFile(INPUT_FILE, "utf8");

    log("Parsing fetch command and preparing the request.");

    return input;
}

async function writeOutput(csv) {
    log(`Writing CSV output to ${OUTPUT_FILE}.`);

    await fs.writeFile(OUTPUT_FILE, csv, "utf8");

    log(`Output written to ${OUTPUT_FILE}.`);
}

module.exports = { readInput, writeOutput, log, warn, logError };
