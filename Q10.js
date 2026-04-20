// ---------------------------
//Section 3:
// String Methods & Control Flow (Manipulating text and making decisions)
// ---------------------------


// Q10
// BONUS: Write a function called summarizeStudent that accepts an array of student objects (each with name and score). The function should return a new array of strings in this format:
// 'Amara scored 88 — Grade: B'

let students = [
    { name: "Amara", score: 88 },
    { name: "Bayo", score: 72 },
    { name: "Chidi", score: 65 },
    { name: "Dayo", score: 55 },
    { name: "Efe", score: 35 }
];

function gradeScore(score) {
    if (score >= 70 && score <= 100) {
        return "A";
    } else if (score >= 60 && score <= 69) {
        return "B";
    } else if (score >= 50 && score <= 59) {
        return "C";
    } else if (score >= 40 && score <= 49) {
        return "D";
    } else {
        return (score < 40) ? "F" : "Invalid Score";
    }
};

function summarizeStudents(students) {
    return students.map(({ name, score }) => {
        const grade = gradeScore(score);
        return `${name} scored ${score} — Grade: ${grade}`;
    });
}

console.log(summarizeStudents(students));

// --------------------------------------------------------------------------