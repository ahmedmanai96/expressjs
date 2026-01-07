const express = require('express');
const path = require('path');
const app = express();

// Middleware to check working hours (Mon-Fri, 9-17)
app.use((req, res, next) => {
    const date = new Date();
    const day = date.getDay(); 
    const hour = date.getHours();
    if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
        next();
    } else {
        res.send('<h1>Closed! We only work Mon-Fri, 9h to 17h.</h1>');
    }
});

// Serve the CSS file from the public folder
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'views', 'home.html')));
app.get('/services', (req, res) => res.sendFile(path.join(__dirname, 'views', 'services.html')));
app.get('/contact', (req, res) => res.sendFile(path.join(__dirname, 'views', 'contact.html')));

app.listen(3000, () => console.log('Server is running on http://localhost:3000'));