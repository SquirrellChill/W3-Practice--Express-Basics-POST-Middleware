// exercise10.js
import express from 'express';
import courses from "./course.js";

const app = express();
const PORT = 3001; 

// Global middleware: log every request
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

function validateDept(req, res, next) {
    const { dept } = req.params;
    const validDepts = ['CSE', 'ECE', 'MATH', 'PHYS'];

    if (!validDepts.includes(dept.toUpperCase())) {
        return res.status(400).json({ error: "Invalid department" });
    }
    next();
}

// Route: GET /departments/:dept/courses
app.get('/departments/:dept/courses', validateDept, (req, res) => {
    const { dept } = req.params;
    const { level, minCredits, maxCredits, semester, instructor } = req.query;

    let results = courses.filter(course => course.department.toLowerCase() === dept.toLowerCase());

    if (level) results = results.filter(c => c.level.toLowerCase() === level.toLowerCase());
    if (semester) results = results.filter(c => c.semester.toLowerCase() === semester.toLowerCase());
    if (instructor) results = results.filter(c => c.instructor.toLowerCase().includes(instructor.toLowerCase()));
    if (minCredits) results = results.filter(c => c.credits >= parseInt(minCredits, 10));
    if (maxCredits) results = results.filter(c => c.credits <= parseInt(maxCredits, 10));

    if (minCredits && maxCredits && parseInt(minCredits, 10) > parseInt(maxCredits, 10)) {
        return res.status(400).json({ error: "Invalid credit range: minCredits > maxCredits" });
    }

    if (results.length === 0) {
        return res.json({ results: [], meta: { total: 0 } });
    }

    res.json({ results, meta: { total: results.length } });
});

// Global error handler middleware
app.use((err, req, res, next) => {
    console.error("Unexpected error:", err);
    res.status(500).json({ error: "Internal Server Error" });
});

app.listen(PORT, () => {
    console.log(`Exercise 10 server running on http://localhost:${PORT}`);
});
