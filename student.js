const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "students.json");

function readStudents() {
  try {
    const data = fs.readFileSync(filePath, "utf8");
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading file:", err);
    return [];
  }
}

function writeStudents(students) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(students, null, 2));
    console.log("Student data saved successfully.");
  } catch (err) {
    console.error("Error writing file:", err);
  }
}

function addStudent(name, rollNumber, department) {
  const students = readStudents();
  const newStudent = { name, rollNumber, department };
  students.push(newStudent);
  writeStudents(students);
  console.log(`Added student: ${name}`);
}

function displayStudents() {
  const students = readStudents();
  console.log("Student List:");
  students.forEach((student, index) => {
    console.log(
      `${index + 1}. Name: ${student.name}, Roll No: ${student.rollNumber}, Dept: ${student.department}`
    );
  });
}

addStudent("Dakshanl", "101", "CSE");
addStudent("Kumar", "102", "ECE");
displayStudents();
