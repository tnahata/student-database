import * as promptSync from "prompt-sync";

const prompt = promptSync({sigint: true});

type Class = "English" | "Math" | "History";

class Student {

    private name: string;
    private classScores: Record<Class, number>;
    private letterGrades: Record<Class, string>;

    constructor(name: string, mathPercentage: number, englishPercentage: number, historyPercentage: number) {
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

    private getGrade(percentage: number) {
        if (percentage <= 100 && percentage > 93) {
            return 'A';
        } else if (percentage <= 93 && percentage > 86) {
            return 'A-';
        } else if (percentage <= 86 && percentage > 82) {
            return 'B+';
        } else if (percentage <= 82 && percentage > 78) {
            return 'B';
        } else if (percentage <= 78 && percentage > 70) {
            return 'B-';
        } else if (percentage <= 70 && percentage > 60) {
            return 'C';
        } else {
            return 'F';
        }
    }

    getOverallPercentage() {
        return (this.classScores.Math + this.classScores.English + this.classScores.History) / 3;
    }

    getLetterGrades() {
        return this.letterGrades;
    }

    getName() {
        return this.name;
    }

}

let students: Student[] = [];

function findStudentByName(studentName: string) {
    const foundStudents = students.filter(stud => stud.getName() === studentName);
    console.log(`Found ${foundStudents.length} student(s) in the database!`);
    console.log();
    return foundStudents.length != 0 ? foundStudents[0] : null;
}

function viewReport(student: Student) {
    console.log(`Name: ${student.getName()}!`);
    for (const [key, value] of (<any>Object).entries(student.getLetterGrades())) {
        console.log(`Grade for ${key}: ${value}`);
    }
    console.log(`Overall percentage: ${student.getOverallPercentage()}`);
}

function listStudents() {
    console.log("Here are all the students in our student database");
    console.log("--------------------------------");
    for (let student of students) {
        viewReport(student);
        console.log("--------------------------------");
    }
}

function takePercentageNumber(subject: "English" | "Math" | "History") {
    let userInput = parseInt(prompt(`Enter the student's percentage for ${subject} as a number between 1 and 100: `).trim());
    while (isNaN(userInput) || userInput < 0 || userInput > 100) {
        userInput = parseInt(prompt(`Please re-enter a valid percentage for ${subject}: `).trim());
    }
    return userInput;
}

function takeStudentInformationFromUser() {
    let userInput = prompt("Enter the student's name: ").trim();
    while (userInput === "") {
        userInput = prompt("Please enter a non-empty name for the student: ").trim();
    }
    let studentName = userInput;
    let mathPercentage = takePercentageNumber("Math");
    let englishPercentage = takePercentageNumber("English");
    let historyPercentage = takePercentageNumber("History");
    return new Student(studentName, mathPercentage, englishPercentage, historyPercentage);
}


let userInput = "";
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
    let exit = false;

    switch (userInput) {
        case '1':
            students.push(takeStudentInformationFromUser());
            console.log();
            break;
        case '2':
            let studentNameInput = prompt("Enter the student's name: ").trim();
            while (studentNameInput === "") {
                studentNameInput = prompt("Please enter a non-empty name for the student: ").trim();
            }
            console.log();
            const foundStudent = findStudentByName(studentNameInput);
            if (foundStudent == null) {
                console.log(`Student with name ${studentNameInput} does not exist in our database`);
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
