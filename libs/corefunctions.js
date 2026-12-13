const { log, warn, logError } = require("./io");

// -----------------------------------------------------------------------------
// Parse fetch command
// -----------------------------------------------------------------------------

function parseFetchCommand(input) {
    // Extract the URL
    const urlMatch = input.match(/fetch\(\s*(["'`])([\s\S]*?)\1\s*,/);

    if (!urlMatch) {
        throw new Error("Could not find the fetch URL");
    }

    // Process the URL
    const url = new URL(urlMatch[2]);

    url.searchParams.delete("next");
    url.searchParams.set("pagecount", "99999");

    // Find the beginning of the options object
    const start = input.indexOf(
        "{",
        urlMatch.index + urlMatch[0].length - 1
    );

    if (start === -1) {
        throw new Error("Could not find the fetch options object");
    }

    // Parse the options object
    const options = JSON.parse(
        input.slice(start, input.lastIndexOf(");"))
    );

    return {
        url: url.toString(),
        options
    };
}

// -----------------------------------------------------------------------------
// Convert ratings from JSON to CSV following the letterboxd rules
// Input is the JSON response from rottentomatoes
// -----------------------------------------------------------------------------

function JSONtoCSV(input) {
    //escape the double quotes to conform with expected letterboxd csv format and wrap the value inside double quotes. 
    //For Example: It was a "great" movie --> "It was a \"great\" movie"
    const escapeCsv = (value = '') => `"${String(value).replace(/"/g, '\\"')}"`;  

    const ratings = input['ratings'];
    log(`Converting ${ratings.length} unique ratings to CSV.`);
    
    const res = [
        'Title,Rating,WatchedDate,Review',
        ...ratings.map(({ media, rating, createDate, review }) => {
            const title = escapeCsv(media?.title ?? '');

            //The rating looks like this: "STAR_3_5" or "STAR_3"
            //remove the STAR_ prefix
            //turn the remaining underscore (if any) to a dot 3_5 --> 3.5
            const numericRating = rating
                ? Number(rating.replace(/^STAR_/, '').replace('_', '.'))
                : '';

            //The date entry looks like this: "2026-08-21T22:21:58.092Z". Retain only the day
            const watchedDate = createDate?.split('T')[0] ?? '';

            const escapedReview = escapeCsv(review ?? '');

            return [
                title,
                numericRating,
                watchedDate,
                escapedReview
            ].join(',');
        })
    ].join('\n');

    return res;
}

module.exports = { parseFetchCommand, JSONtoCSV };
