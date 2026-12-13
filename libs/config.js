const path = require("node:path");

const ROOT_DIR = path.resolve(__dirname, "..");

module.exports = {
    INPUT_FILE: path.join(ROOT_DIR, "input.txt"),
    OUTPUT_FILE: path.join(ROOT_DIR, "ImportMe.csv")
};
