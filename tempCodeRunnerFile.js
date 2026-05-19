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
