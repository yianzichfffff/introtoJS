// Starter data
const students = [
  { name: "Anna", grade: 92 },
  { name: "Ben", grade: 78 },
  { name: "Clara", grade: 88 },
  { name: "David", grade: 84 },
  { name: "Ella" } // no grade, should use default
];

// Start coding here...


console.log("UPPERCASE STUDENT NAMES:");
students.forEach(student => {
  console.log(student.name.toUpperCase());
});

console.log("\nSTUDENTS WITH GRADE ≥ 85:");
const highGrades = students.filter(student => (student.grade ?? 0) >= 85);
highGrades.forEach(student => {
  console.log(`${student.name}: ${student.grade}`);
});

const totalGrades = students.reduce((sum, student) => sum + (student.grade ?? 0), 0);
const avgGrade = totalGrades / students.length;
console.log(`\nAVERAGE GRADE: ${avgGrade.toFixed(2)}`);

function displayStudent({ name, grade = 0 }) {
  return `Name: ${name}, Grade: ${grade}`;
}

console.log("\nDISPLAYING ALL STUDENTS:");
students.forEach(student => {
  console.log(displayStudent(student));
});
