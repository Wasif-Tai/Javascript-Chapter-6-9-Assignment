// Question 1 & It's Answer
// Value of a
var a = 10;
console.log("The value of a is: " + a);

// value of ++a
var preIncrement = ++a;
console.log("The value of ++a is: " + preIncrement);
console.log("Now the value of a is: " + a);

// value of a++
var postIncrement = a++;
console.log("The value of a++ is: " + postIncrement);
console.log("Now the value of a is: " + a);

// value of --a
var preDecrement = --a;
console.log("The value of --a is: " + preDecrement);
console.log("Now the value of a is: " + a);

// value of a--
var postDecrement = a--;
console.log("The value of a-- is: " + postDecrement);
console.log("Now the value of a is: " + a);

// Question 2 & It's Answer
var a = 2,
  b = 1;
var result = --a - --b + ++b + b--;
console.log("The result is: " + result);

// Explanation of the result
// Step 1: --a decrements a by 1, so a becomes 1
// Step 2: --b decrements b by 1, so b becomes 0
// Step 3: ++b increments b by 1, so b becomes 1
// Step 4: b-- uses the current value of b (which is 1) and then decrements it by 1
// Therefore, the calculation is: 1 - 0 + 1 + 1 = 3
console.log("Final values: a = " + a + ", b = " + b);

// Question 3 & It's Answer
var userName = prompt("Please enter your name:");
alert("Welcome " + userName + "!");
console.log("User name entered: " + userName);

// Question 4 & It's Answer
// Nothing in question 4 to implement

// Question 5 & It's Answer
var tableNumber = prompt(
  "Enter a number to show its multiplication table (default is 5):"
);
if (tableNumber === null || tableNumber.trim() === "") {
  tableNumber = 5;
} else {
  tableNumber = parseInt(tableNumber);
}
console.log("Multiplication Table of " + tableNumber + ":");
for (var i = 1; i <= 10; i++) {
  console.log(tableNumber + " x " + i + " = " + tableNumber * i);
}

// Question 6 & It's Answer
// Take three subjects' names and marks from the user
var subject1 = prompt("Enter the name of subject 1:");
var subject2 = prompt("Enter the name of subject 2:");
var subject3 = prompt("Enter the name of subject 3:");
var totalMarksPerSubject = 100;
var marks1 = prompt("Enter marks obtained in " + subject1 + ":");
var marks2 = prompt("Enter marks obtained in " + subject2 + ":");
var marks3 = prompt("Enter marks obtained in " + subject3 + ":");

var totalObtainedMarks = parseInt(marks1) + parseInt(marks2) + parseInt(marks3);
var totalMarks = totalMarksPerSubject * 3;
var percentage = (totalObtainedMarks / totalMarks) * 100;
console.log("Subject\tTotal Marks\tObtained Marks\tPercentage");
console.log(
  subject1 +
    "\tF" +
    totalMarksPerSubject +
    "\t\t" +
    marks1 +
    "\t\t" +
    ((marks1 / totalMarksPerSubject) * 100).toFixed(2) +
    "%"
);
console.log(
  subject2 +
    "\t" +
    totalMarksPerSubject +
    "\t\t" +
    marks2 +
    "\t\t" +
    ((marks2 / totalMarksPerSubject) * 100).toFixed(2) +
    "%"
);
console.log(
  subject3 +
    "\t" +
    totalMarksPerSubject +
    "\t\t" +
    marks3 +
    "\t\t" +
    ((marks3 / totalMarksPerSubject) * 100).toFixed(2) +
    "%"
);
console.log(
  "Total\t" +
    totalMarks +
    "\t\t" +
    totalObtainedMarks +
    "\t\t" +
    percentage.toFixed(2) +
    "%"
);

// Question 7
// Nothing in question 7 to implement