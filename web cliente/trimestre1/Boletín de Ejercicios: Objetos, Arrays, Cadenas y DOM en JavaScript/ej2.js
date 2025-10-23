let gradebook = {
  students: [
    { name: "Ana", grades: [8, 7, 9], average: 0 },
    { name: "Luis", grades: [6, 8, 6], average: 0 },
    { name: "Maria", grades: [9, 10, 9], average: 0 }
  ],

  calculateMedia() {
    this.students.forEach(student => {
      student.average = student.grades.reduce((sum, grade) => sum + grade, 0) / student.grades.length;
    });
  },

  addStudent(name) {
    this.students.push({ name, grades: [], average: 0 });
  },

  addGrade(studentName, grade) {
    let student = this.students.find(s => s.name === studentName);
    if (student) {
      student.grades.push(grade);
      this.calculateMedia();
    }
  }
};

gradebook.calculateMedia();

gradebook.students.forEach(student => console.log(student.name, student.average));

gradebook.addStudent("Carlos");
gradebook.addGrade("Carlos", 10);
gradebook.addGrade("Carlos", 9);
gradebook.addGrade("Carlos", 10);

gradebook.calculateMedia();

gradebook.students.forEach(student => console.log(student.name, student.average));

gradebook.students.filter(s => s.average > 8).forEach(s => console.log(s.name));

let highAchievers = gradebook.students.filter(s => s.grades.some(g => g > 9)).map(s => s.name);
console.log(highAchievers);

let sortedStudents = [...gradebook.students].sort((a, b) => b.average - a.average);
sortedStudents.forEach(s => console.log(s.name, s.average));
