const express = require('express');
const fs = require('fs');

const app = express();
const port = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Custom validation middleware
function validateData(req, res, next) {
    const data = req.body;
    const notes = [];
    const validKeys = ["ID", "Name", "Rating", "Description", "Genre", "Cast"];
    let isValid = true;

    // Check for correct keys and data types
    if (Object.keys(data).length !== validKeys.length) {
        notes.push("Incorrect number of keys in the request body.");
        isValid = false;
    } else {
        validKeys.forEach(key => {
            if (!data.hasOwnProperty(key)) {
                notes.push(`Missing key: ${key}`);
                isValid = false;
            }
        });
    }

    if (isValid) {
        if (typeof data.ID !== 'number') {
            notes.push("Invalid data type for key 'ID'. Expected: number");
            isValid = false;
        }
        if (typeof data.Name !== 'string') {
            notes.push("Invalid data type for key 'Name'. Expected: string");
            isValid = false;
        }
        if (typeof data.Rating !== 'number') {
            notes.push("Invalid data type for key 'Rating'. Expected: number");
            isValid = false;
        }
        if (typeof data.Description !== 'string') {
            notes.push("Invalid data type for key 'Description'. Expected: string");
            isValid = false;
        }
        if (typeof data.Genre !== 'string') {
            notes.push("Invalid data type for key 'Genre'. Expected: string");
            isValid = false;
        }
        if (!Array.isArray(data.Cast) || !data.Cast.every(item => typeof item === 'string')) {
            notes.push("Invalid data type for key 'Cast'. Expected: array of strings");
            isValid = false;
        }
    }
    
    // If validation fails, write notes to res.txt and send error response
    if (!isValid) {
        const timestamp = new Date().toISOString();
        const logEntry = `[${timestamp}] - Invalid request. Notes: ${notes.join('; ')}\n`;
        fs.appendFile('res.txt', logEntry, (err) => {
            if (err) {
                console.error("Failed to write to res.txt", err);
            }
        });
        return res.status(400).send("bad request. some data is incorrect.");
    }

    // If validation passes, move to the next handler
    next();
}

// POST route with validation middleware
app.post('/', validateData, (req, res) => {
    // If the request reaches here, validation was successful
    res.status(200).send("data received");
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
