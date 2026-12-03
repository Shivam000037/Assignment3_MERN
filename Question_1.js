
let marks = [78, 45, 32, 90, 65];

console.log("Original Marks:", marks.join(", "));

marks.forEach(function(mark) {
    console.log(mark);
});

let passedStudents = marks.filter(function(mark) {
    return mark >= 40;
});

console.log("Passed Students:", passedStudents.join(", "));

let updatedMarks = marks.map(function(mark) {
    return mark + 5;
});

console.log("Updated Marks:", updatedMarks.join(", "));

function calculateAverage() {
    let total = marks.reduce(function(sum, mark) {
        return sum + mark;
    }, 0);

    return total / marks.length;
}

console.log("Average Marks:", calculateAverage());
