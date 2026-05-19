// --- Exercise 2 ---
// 1. Import the express module
const express = require('express');

// 2. Initialize the app
const app = express();

app.get('/', (req, res) => {
    res.send('The foundation is solid!')
});

// 3. Start the server on port 3000
app.listen(3000, () => {
    console.log('Server is running!');
});

// --- Exercise 3 ---
const express = require('express');
const app = express();

// Task: Make this route accept any student ID in the URL
// Example: /student/123 or /student/abc
app.get('/student/:studentId', (req, res) => {

    // 1 Extract the ID from the request parameters
    const studentId = req.params.studentId;

    res.send(`Searching for student with ID: ${studentId} `);
});

app.listen(3000);

// --- Exercsie 4 ---
const express = require('express');
const app = express();

// Test URL: http//localhost:3000/shop?item=laptop&price=1000
app.get('/shop', (req, res) => {

    // 1 Extract 'item' and 'price' from the query string
    const itemName = req.query.item;
    const itemPrice = req.query.price;

    res.json({
        product: itemName,
        cost: itemPrice
    });
});

app.listen(3000);

// --- Exercise 5 ---
const express = require('express');
const app = express();

const simpleGuard = (req, res, next) => {
    console.log("Someone is trying to access the route...");

    // 1 Calling function that let the request continue
    next();
};

// 2 Apply the middleware globally
app.use(simpleGuard);

app.get('/protected', (req,res) => {
    res.send('You passed the guard!');
});

app.listen(3000);

// --- Exercise 6 ---
const express = require('express');
const app = express();

// 1 Use the Built-in middleware to parse JSON bodies
app.use(express.json());

app.post('/echo', (req, res) => {
    
    // 2 Access the data sent in the request body
    const receiveData = req.body;

    res.json({
        message: "I received your data!",
        data: receiveData
    });
});

app.listen(3000);

// --- Exercise 7 ---
const express = require('express');
const app = express();

app.get('/check-score', (req, res) => {
    const score = Number(req.query.score);

    if(score < 50){
        // 1 Set the status code to 400 and sent a JSON error
        res.status(400).json({ error: "Score too low"});
    }else{
        // 2 Send a successful 200 status with a message
        res.status(200).send("You passed!");
    }
});

app.listen(3000);

//--- Exercise 8 ---
const express = require('express');
const app = express();

/**
 * Task: Imagine you have a folder named "public" containing "index.html"
 * Instead of writting app.get('/index.html',...), Express can serve the 
 * whole folder automatically
 */

// 1 Use the built-in middleware to serve the "public" folder
app.use(express.static('public'));

app.listen(3000, () => {
    console.log("Try visiting http://localhost:3000/index.html");
});
