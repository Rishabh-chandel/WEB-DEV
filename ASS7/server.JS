// server.js

const express = require("express");
const mongoose = require("mongoose");

const app = express();

// Middleware
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/studentdb")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

// Schema
const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String
});

// Model
const Student = mongoose.model("Student", studentSchema);

/* =========================
        CRUD APIs
========================= */

// 1. CREATE API
app.post("/students", async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();

        res.json({
            message: "Student Added Successfully",
            data: student
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 2. READ API
app.get("/students", async (req, res) => {
    try {
        const students = await Student.find();

        res.json(students);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 3. UPDATE API
app.put("/students/:id", async (req, res) => {
    try {
        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json({
            message: "Student Updated Successfully",
            data: updatedStudent
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 4. DELETE API
app.delete("/students/:id", async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);

        res.json({
            message: "Student Deleted Successfully"
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Server
app.listen(3000, () => {
    console.log("Server Running on Port 3000");
});





//npm init -y
// npm install express mongoose
// node server.js/


// POST
// http://localhost:3000/students

// Body:

// {
//     "name": "Rishabh",
//     "age": 21,
//     "course": "IT"
// }

// 2. READ

// GET
// http://localhost:3000/students

// 3. UPDATE

// PUT
// http://localhost:3000/students/id_here

// Body:

// {
//     "name": "Rahul",
//     "age": 22,
//     "course": "Computer"
// }


// 4. DELETE

// DELETE
// http://localhost:3000/students/id_here