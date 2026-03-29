const express = require("express");
const app = express();
const port =3000;

app.use(express.json());
//memory data
let student = [
    {id :1, name: "Samy"},
    {id :2, name: "John"},
];

//fetch all students
app.get("/student/:id/school/:name", (req, res) => {
    const{id, name} = req.params;
    const students = student.find(s => s.id === parseInt(id) && s.school === name);
    if (!students) {
        return res.status(404).json({ message: "Student not found" });
    }
    res.json(students);
});
//Delete student
app.delete("/student/:id", (req, res) => {
    const {id} = parseInt(req.id)
    students = students.filter(s => s.id);
    res.status(200).json({ message: "Student deleted successfully" });
});

//create students
app.post("/student", (req, res) => {
    const {name, school} = req.body;
    const newStudent = {
        id: student.length + 1,name, school};
    student.push(newStudent);
    res.status(200).json(newStudent);
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

// app.listen is used to start the server and listen for incoming requests, 
// app.get is used to define a route handler for GET requests to a specific path. 
// In this case, app.get("/") defines a route handler for GET requests to the root path ("/"), 
// and app.listen(port) starts the server on the specified port.