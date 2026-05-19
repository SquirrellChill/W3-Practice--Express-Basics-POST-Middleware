// server.js
import express from 'express';
import courses from "./course.js";   

const app = express();
const PORT = 3000;

// Route: GET /departments/:dept/courses
app.get('/departments/:dept/courses', (req, res) => {
    const { dept } = req.params;
    const { level, minCredits, maxCredits, semester, instructor } = req.query;

    // Filter courses by department first
    let results = courses.filter(course => course.department.toLowerCase() === dept.toLowerCase());

    // Apply query filters
    if (level) {
        results = results.filter(course => course.level.toLowerCase() === level.toLowerCase());
    }
    if (semester) {
        results = results.filter(course => course.semester.toLowerCase() === semester.toLowerCase());
    }
    if (instructor) {
        results = results.filter(course =>
            course.instructor.toLowerCase().includes(instructor.toLowerCase())
        );
    }
    if (minCredits) {
        const min = parseInt(minCredits, 10);
        results = results.filter(course => course.credits >= min);
    }
    if (maxCredits) {
        const max = parseInt(maxCredits, 10);
        results = results.filter(course => course.credits <= max);
    }

    // Handle edge case: invalid credit range
    if (minCredits && maxCredits && parseInt(minCredits, 10) > parseInt(maxCredits, 10)) {
        return res.status(400).json({ error: "Invalid credit range: minCredits > maxCredits" });
    }

    // If no matching courses
    if (results.length === 0) {
        return res.json({ results: [], meta: { total: 0 } });
    }

    // Return results with metadata
    res.json({
        results,
        meta: { total: results.length }
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

