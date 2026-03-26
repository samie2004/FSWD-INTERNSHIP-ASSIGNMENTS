const express = require('express');
const app = express();
const PORT = 3000;

// Home route
app.get('/', (req, res) => {
    res.send('Welcome to Hello Server!');
});

// About route
app.get('/about', (req, res) => {
    res.send('This is the About page.');
});

// Contact route
app.get('/contact', (req, res) => {
    res.send('Contact us at: contact@example.com');
});

// Hello route
app.get('/hello', (req, res) => {
    res.send('Hello, World!');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});