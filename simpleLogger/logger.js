const fs = require("fs");

function logMessage(message) {
    const log = `${message} `;

    fs.appendFile("log.txt", log, (err) => {
        if (err) {
            console.error(err);
        }
    });
}

module.exports = { logMessage };