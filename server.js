
const express = require("express");
const { MongoClient } = require("mongodb");
require("dotenv").config();

const app = express();
app.use(express.json());

const client = new MongoClient(process.env.MONGO_URI);

let students;

async function startServer() {
    try {
        await client.connect();

        const db = client.db("StudentDB");
        students = db.collection("students");

        console.log("MongoDB Atlas Connected");

        app.listen(process.env.PORT || 5000, () => {
            console.log("Server running");
        });

    } catch (error) {
        console.log(error);
    }
}

// HOME
app.get("/", (req, res) => {
    res.send("Student Academic Information CRUD API");
});

// CREATE
app.post("/students", async (req, res) => {
    const result = await students.insertOne(req.body);
    res.json({
        message: "Student added successfully",
        id: result.insertedId
    });
});

// READ ALL
app.get("/students", async (req, res) => {
    const data = await students.find().toArray();
    res.json(data);
});

// READ ONE
app.get("/students/:rollNo", async (req, res) => {
    const data = await students.findOne({
        rollNo: Number(req.params.rollNo)
    });

    if (!data) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(data);
});

// UPDATE
app.put("/students/:rollNo", async (req, res) => {
    const result = await students.updateOne(
        { rollNo: Number(req.params.rollNo) },
        { $set: req.body }
    );

    res.json({
        message: "Student updated successfully",
        modifiedCount: result.modifiedCount
    });
});

// DELETE
app.delete("/students/:rollNo", async (req, res) => {
    const result = await students.deleteOne({
        rollNo: Number(req.params.rollNo)
    });

    res.json({
        message: "Student deleted successfully",
        deletedCount: result.deletedCount
    });
});

startServer();
