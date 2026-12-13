const { log, warn, logError, readInput, writeOutput } = require("./libs/io");
const { JSONtoCSV, parseFetchCommand } = require("./libs/corefunctions");
const { OUTPUT_FILE } = require("./libs/config");

// -----------------------------------------------------------------------------
// Main
// Read the cURL request that the user saved into the input file.
// Generate a GET request and use it to get all ratings.
// Transform this ratings to the expected letterboxd format.
// Generate a .csv file to import the ratings in letterboxd
// -----------------------------------------------------------------------------

async function main() {
    const start = performance.now();

    log("Starting Rotten Tomatoes review import.");

    try {
        const command = await readInput();
        const { url, options } = parseFetchCommand(command);
        
        let response;
        try {
            response = await fetch(url, options);
        } catch (requestError) {
            logError(
            `Network error: ${requestError.message}`
            );
            throw requestError;
        }
        
        if (response.status === 401) {
            warn(`HTTP 401. Stopping code.`);
            process.exitCode = 1;
            return;
        }

        
        const result = await response.json();
        
        const csv = JSONtoCSV( { ratings: result.ratings } );

        await writeOutput(csv);

        const duration = Math.round(performance.now() - start);

        log(
            `Import completed. Ratings: ${result.ratings.length}`
        );


    } catch (error) {
        logError(`Import failed: ${error.name}: ${error.message}`);
        logError(`Existing ${OUTPUT_FILE} was not overwritten.`);

        process.exitCode = 1;
    }
}

main();
