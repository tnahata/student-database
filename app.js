"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var promptSync = require("prompt-sync");
var prompt = promptSync({ sigint: true });
var Student = /** @class */ (function () {
    function Student(name, mathPercentage, englishPercentage, historyPercentage) {
        this.name = name;
        this.classScores = {
            "Math": mathPercentage,
            "English": englishPercentage,
            "History": historyPercentage
        };
        this.letterGrades = {
            "Math": this.getGrade(mathPercentage),
            "English": this.getGrade(englishPercentage),
            "History": this.getGrade(historyPercentage)
        };
    }
    Student.prototype.getGrade = function (percentage) {
        if (percentage <= 100 && percentage > 93) {
            return 'A';
        }
        else if (percentage <= 93 && percentage > 86) {
            return 'A-';
        }
        else if (percentage <= 86 && percentage > 82) {
            return 'B+';
        }
        else if (percentage <= 82 && percentage > 78) {
            return 'B';
        }
        else if (percentage <= 78 && percentage > 70) {
            return 'B-';
        }
        else if (percentage <= 70 && percentage > 60) {
            return 'C';
        }
        else {
            return 'F';
        }
    };
    Student.prototype.getOverallPercentage = function () {
        return (this.classScores.Math + this.classScores.English + this.classScores.History) / 3;
    };
    Student.prototype.getLetterGrades = function () {
        return this.letterGrades;
    };
    Student.prototype.getName = function () {
        return this.name;
    };
    return Student;
}());
var students = [];
function findStudentByName(studentName) {
    var foundStudents = students.filter(function (stud) { return stud.getName() === studentName; });
    console.log("Found ".concat(foundStudents.length, " student(s) in the database!"));
    console.log();
    return foundStudents.length != 0 ? foundStudents[0] : null;
}
function viewReport(student) {
    console.log("Name: ".concat(student.getName(), "!"));
    for (var _i = 0, _a = Object.entries(student.getLetterGrades()); _i < _a.length; _i++) {
        var _b = _a[_i], key = _b[0], value = _b[1];
        console.log("Grade for ".concat(key, ": ").concat(value));
    }
    console.log("Overall percentage: ".concat(student.getOverallPercentage()));
}
function listStudents() {
    console.log("Here are all the students in our student database");
    console.log("--------------------------------");
    for (var _i = 0, students_1 = students; _i < students_1.length; _i++) {
        var student = students_1[_i];
        viewReport(student);
        console.log("--------------------------------");
    }
}
function takePercentageNumber(subject) {
    var userInput = parseInt(prompt("Enter the student's percentage for ".concat(subject, " as a number between 1 and 100: ")).trim());
    while (isNaN(userInput) || userInput < 0 || userInput > 100) {
        userInput = parseInt(prompt("Please re-enter a valid percentage for ".concat(subject, ": ")).trim());
    }
    return userInput;
}
function takeStudentInformationFromUser() {
    var userInput = prompt("Enter the student's name: ").trim();
    while (userInput === "") {
        userInput = prompt("Please enter a non-empty name for the student: ").trim();
    }
    var studentName = userInput;
    var mathPercentage = takePercentageNumber("Math");
    var englishPercentage = takePercentageNumber("English");
    var historyPercentage = takePercentageNumber("History");
    return new Student(studentName, mathPercentage, englishPercentage, historyPercentage);
}
var userInput = "";
while (true) {
    console.log("Welcome to the student database!");
    console.log();
    console.log("You have the following options, enter the number accordingly:");
    console.log();
    console.log("1. Add student");
    console.log("2. View student report");
    console.log("3. List all students");
    console.log("4. Quit");
    console.log("You can also hit Ctrl + C at any time to quit!");
    console.log();
    userInput = prompt("What do you want to do? ").trim();
    var exit = false;
    switch (userInput) {
        case '1':
            students.push(takeStudentInformationFromUser());
            console.log();
            break;
        case '2':
            var studentNameInput = prompt("Enter the student's name: ").trim();
            while (studentNameInput === "") {
                studentNameInput = prompt("Please enter a non-empty name for the student: ").trim();
            }
            console.log();
            var foundStudent = findStudentByName(studentNameInput);
            if (foundStudent == null) {
                console.log("Student with name ".concat(studentNameInput, " does not exist in our database"));
                break;
            }
            viewReport(foundStudent);
            console.log();
            break;
        case '3':
            listStudents();
            console.log();
            break;
        case '4':
            exit = true;
            break;
    }
    if (exit) {
        console.log();
        console.log("Thanks for trying out the student database!");
        console.log();
        break;
    }
}
