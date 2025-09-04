// ===============================================================================
// Lab 1: TypeScript Fundamentals & Development Environment
// Complete Code Examples for IDE Demonstration
// ===============================================================================

// ===============================================================================
// ACTIVITY 1: Development Environment Setup & First TypeScript Program
// ===============================================================================

console.log("=== ACTIVITY 1: First TypeScript Program ===");

// Personal information with explicit types
let studentName: string = "Ahmed Khan";
let rollNumber: string = "FA21-BSE-123";
let currentSemester: number = 5;
let cgpa: number = 3.75;
let isEnrolled: boolean = true;

// Function to display student information
function displayStudentInfo(
    name: string, 
    roll: string, 
    semester: number, 
    gpa: number, 
    enrolled: boolean
): void {
    console.log("=== Student Information ===");
    console.log(`Name: ${name}`);
    console.log(`Roll Number: ${roll}`);
    console.log(`Current Semester: ${semester}`);
    console.log(`CGPA: ${gpa.toFixed(2)}`);
    console.log(`Enrollment Status: ${enrolled ? 'Active' : 'Inactive'}`);
}

// Call the function
displayStudentInfo(studentName, rollNumber, currentSemester, cgpa, isEnrolled);

console.log("\n" + "=".repeat(80) + "\n");

// ===============================================================================
// ACTIVITY 2: TypeScript Types and Type Safety
// ===============================================================================

console.log("=== ACTIVITY 2: Types and Type Safety ===");

// 1. Primitive Types
let studentId: number = 12345;
let firstName: string = "Ahmed";
let lastName: string = "Ali";
let isGraduated: boolean = false;
let birthYear: number = 2001;

// 2. Type Inference Examples
let university = "COMSATS University Islamabad";  // inferred as string
let foundationYear = 1998;                        // inferred as number
let hasMultipleCampuses = true;                   // inferred as boolean

// 3. Template Literals (String Interpolation)
let fullName: string = `${firstName} ${lastName}`;
let introduction: string = `
Hello! My name is ${fullName}.
I am a student at ${university}.
My student ID is ${studentId}.
I was born in ${birthYear}.
`;

// 4. Type Safety Examples
function calculateAge(birthYear: number, currentYear: number): number {
    if (birthYear > currentYear) {
        throw new Error("Birth year cannot be in the future!");
    }
    return currentYear - birthYear;
}

function getGradeDescription(grade: string): string {
    switch (grade.toUpperCase()) {
        case 'A':
            return "Excellent";
        case 'B':
            return "Good";
        case 'C':
            return "Satisfactory";
        case 'D':
            return "Needs Improvement";
        case 'F':
            return "Failed";
        default:
            return "Invalid Grade";
    }
}

// 5. Null and Undefined Handling
let optionalMiddleName: string | null = null;
let undefinedValue: undefined = undefined;

function getDisplayName(first: string, middle: string | null, last: string): string {
    if (middle !== null && middle.trim() !== "") {
        return `${first} ${middle} ${last}`;
    }
    return `${first} ${last}`;
}

// Execute Activity 2
console.log("Personal Information:");
console.log(introduction);

console.log(`Full Name: ${fullName}`);
console.log(`Display Name: ${getDisplayName(firstName, optionalMiddleName, lastName)}`);

let currentAge = calculateAge(birthYear, 2024);
console.log(`Current Age: ${currentAge} years`);

console.log(`\nGrade Descriptions:`);
console.log(`A: ${getGradeDescription('A')}`);
console.log(`B: ${getGradeDescription('B')}`);
console.log(`F: ${getGradeDescription('F')}`);

// Type Safety Demonstrations
console.log("\n=== Type Safety Examples ===");
console.log("✅ All type checks passed!");

console.log("\n" + "=".repeat(80) + "\n");

// ===============================================================================
// ACTIVITY 3: Functions with TypeScript
// ===============================================================================

console.log("=== ACTIVITY 3: Functions with TypeScript ===");

// 1. Basic function with explicit types
function add(a: number, b: number): number {
    return a + b;
}

function subtract(a: number, b: number): number {
    return a - b;
}

function multiply(a: number, b: number): number {
    return a * b;
}

function divide(a: number, b: number): number {
    if (b === 0) {
        throw new Error("Division by zero is not allowed!");
    }
    return a / b;
}

// 2. Arrow functions
const power = (base: number, exponent: number): number => {
    return Math.pow(base, exponent);
};

const squareRoot = (num: number): number => {
    if (num < 0) {
        throw new Error("Cannot calculate square root of negative number!");
    }
    return Math.sqrt(num);
};

// 3. Function with optional parameters
function formatResult(value: number, precision?: number): string {
    const digits = precision ?? 2; // Default to 2 if not provided
    return `Result: ${value.toFixed(digits)}`;
}

// 4. Function with default parameters
function calculateCompoundInterest(
    principal: number,
    rate: number,
    time: number,
    compoundingFrequency: number = 1
): number {
    return principal * Math.pow((1 + rate / compoundingFrequency), compoundingFrequency * time);
}

// 5. Rest parameters (variable number of arguments)
function findMaximum(...numbers: number[]): number {
    if (numbers.length === 0) {
        throw new Error("At least one number is required!");
    }
    
    let max = numbers[0];
    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] > max) {
            max = numbers[i];
        }
    }
    return max;
}

function calculateAverage(...numbers: number[]): number {
    if (numbers.length === 0) {
        throw new Error("At least one number is required!");
    }
    
    const sum = numbers.reduce((acc, num) => acc + num, 0);
    return sum / numbers.length;
}

// 6. Function that returns a function (Higher-order function)
function createMultiplier(multiplier: number): (value: number) => number {
    return (value: number): number => {
        return value * multiplier;
    };
}

// 7. Function with union types
type MathOperation = 'add' | 'subtract' | 'multiply' | 'divide';

function performOperation(a: number, b: number, operation: MathOperation): number {
    switch (operation) {
        case 'add':
            return add(a, b);
        case 'subtract':
            return subtract(a, b);
        case 'multiply':
            return multiply(a, b);
        case 'divide':
            return divide(a, b);
        default:
            throw new Error(`Unknown operation: ${operation}`);
    }
}

// Execute Activity 3
console.log("Basic Operations:");
console.log(`10 + 5 = ${add(10, 5)}`);
console.log(`10 - 5 = ${subtract(10, 5)}`);
console.log(`10 × 5 = ${multiply(10, 5)}`);
console.log(`10 ÷ 5 = ${divide(10, 5)}`);

console.log("\nAdvanced Operations:");
console.log(`2^8 = ${power(2, 8)}`);
console.log(`√16 = ${squareRoot(16)}`);

console.log("\nFormatted Results:");
console.log(formatResult(3.14159));           // Uses default precision
console.log(formatResult(3.14159, 4));        // Uses custom precision

const investment = calculateCompoundInterest(1000, 0.05, 2);
console.log(`\nCompound Interest: $${investment.toFixed(2)}`);

console.log("\nStatistical Functions:");
console.log(`Maximum of [1, 5, 3, 9, 2]: ${findMaximum(1, 5, 3, 9, 2)}`);
console.log(`Average of [10, 20, 30, 40]: ${calculateAverage(10, 20, 30, 40)}`);

const double = createMultiplier(2);
const triple = createMultiplier(3);
console.log(`\nHigher-order functions:`);
console.log(`Double 7: ${double(7)}`);
console.log(`Triple 4: ${triple(4)}`);

console.log("\nGeneric Operations:");
console.log(`performOperation(15, 3, 'multiply') = ${performOperation(15, 3, 'multiply')}`);
console.log(`performOperation(20, 4, 'divide') = ${performOperation(20, 4, 'divide')}`);

// Error handling demonstration
console.log("\n=== Error Handling ===");
try {
    divide(10, 0);
} catch (error) {
    console.log(`Error caught: ${(error as Error).message}`);
}

try {
    squareRoot(-9);
} catch (error) {
    console.log(`Error caught: ${(error as Error).message}`);
}

console.log("\n" + "=".repeat(80) + "\n");

// ===============================================================================
// ACTIVITY 4: Objects and Interfaces
// ===============================================================================

console.log("=== ACTIVITY 4: Objects and Interfaces ===");

// Interface definitions
interface Address {
    street: string;
    city: string;
    province: string;
    postalCode: string;
    country: string;
}

interface Course {
    courseCode: string;
    courseName: string;
    creditHours: number;
    grade?: string; // Optional - not assigned initially
    marks?: number; // Optional - not assigned initially
}

interface Student {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    address: Address;
    enrolledCourses: Course[];
    cgpa?: number; // Optional - calculated later
    isActive: boolean;
}

// Type aliases for common patterns
type StudentSummary = {
    id: string;
    fullName: string;
    email: string;
    totalCourses: number;
    cgpa: number;
};

type GradeScale = 'A' | 'A-' | 'B+' | 'B' | 'B-' | 'C+' | 'C' | 'C-' | 'D+' | 'D' | 'F';

// Utility functions
function getFullNameUtil(firstName: string, lastName: string): string {
    return `${firstName} ${lastName}`;
}

function formatAddress(address: Address): string {
    return `${address.street}, ${address.city}, ${address.province} ${address.postalCode}, ${address.country}`;
}

function calculateGPA(courses: Course[]): number {
    if (courses.length === 0) return 0;
    
    const gradePoints: { [key in GradeScale]: number } = {
        'A': 4.0, 'A-': 3.7, 'B+': 3.3, 'B': 3.0, 'B-': 2.7,
        'C+': 2.3, 'C': 2.0, 'C-': 1.7, 'D+': 1.3, 'D': 1.0, 'F': 0.0
    };
    
    let totalPoints = 0;
    let totalCredits = 0;
    
    for (const course of courses) {
        if (course.grade && course.grade in gradePoints) {
            totalPoints += gradePoints[course.grade as GradeScale] * course.creditHours;
            totalCredits += course.creditHours;
        }
    }
    
    return totalCredits > 0 ? totalPoints / totalCredits : 0;
}

function getStudentSummary(student: Student): StudentSummary {
    return {
        id: student.id,
        fullName: getFullNameUtil(student.firstName, student.lastName),
        email: student.email,
        totalCourses: student.enrolledCourses.length,
        cgpa: student.cgpa || 0
    };
}

// Sample data creation
const sampleAddress: Address = {
    street: "123 University Road",
    city: "Islamabad",
    province: "Punjab",
    postalCode: "44000",
    country: "Pakistan"
};

const sampleCourses: Course[] = [
    {
        courseCode: "CSC303",
        courseName: "Mobile Application Development",
        creditHours: 3,
        grade: "A",
        marks: 92
    },
    {
        courseCode: "CSC301",
        courseName: "Database Systems",
        creditHours: 3,
        grade: "B+",
        marks: 85
    },
    {
        courseCode: "CSC305",
        courseName: "Software Engineering",
        creditHours: 3,
        grade: "A-",
        marks: 88
    },
    {
        courseCode: "MTH262",
        courseName: "Discrete Mathematics",
        creditHours: 3,
        grade: "B",
        marks: 82
    }
];

const student: Student = {
    id: "FA21-BSE-123",
    firstName: "Ahmed",
    lastName: "Khan",
    email: "ahmed.khan@student.comsats.edu.pk",
    phoneNumber: "+92-300-1234567",
    address: sampleAddress,
    enrolledCourses: sampleCourses,
    isActive: true
};

// Calculate and assign CGPA
student.cgpa = calculateGPA(student.enrolledCourses);

// Functions to work with student data
function displayStudentProfile(student: Student): void {
    console.log("=== Student Profile ===");
    console.log(`ID: ${student.id}`);
    console.log(`Name: ${getFullNameUtil(student.firstName, student.lastName)}`);
    console.log(`Email: ${student.email}`);
    console.log(`Phone: ${student.phoneNumber}`);
    console.log(`Address: ${formatAddress(student.address)}`);
    console.log(`Status: ${student.isActive ? 'Active' : 'Inactive'}`);
    console.log(`CGPA: ${student.cgpa?.toFixed(2) || 'N/A'}`);
}

function displayEnrolledCourses(courses: Course[]): void {
    console.log("\n=== Enrolled Courses ===");
    console.log("Code\t\tName\t\t\t\tCredits\tGrade\tMarks");
    console.log("-".repeat(80));
    
    for (const course of courses) {
        const name = course.courseName.length > 25 
            ? course.courseName.substring(0, 25) + "..." 
            : course.courseName.padEnd(28);
        
        console.log(
            `${course.courseCode}\t${name}\t${course.creditHours}\t${course.grade || 'N/A'}\t${course.marks || 'N/A'}`
        );
    }
}

function addCourse(student: Student, newCourse: Course): void {
    student.enrolledCourses.push(newCourse);
    student.cgpa = calculateGPA(student.enrolledCourses);
    console.log(`\n✅ Course ${newCourse.courseCode} added successfully!`);
}

function updateCourseGrade(student: Student, courseCode: string, grade: GradeScale, marks: number): boolean {
    const course = student.enrolledCourses.find(c => c.courseCode === courseCode);
    
    if (course) {
        course.grade = grade;
        course.marks = marks;
        student.cgpa = calculateGPA(student.enrolledCourses);
        console.log(`\n✅ Grade updated for ${courseCode}: ${grade} (${marks} marks)`);
        return true;
    } else {
        console.log(`\n❌ Course ${courseCode} not found!`);
        return false;
    }
}

// Execute Activity 4
displayStudentProfile(student);
displayEnrolledCourses(student.enrolledCourses);

// Add a new course
const newCourse: Course = {
    courseCode: "CSC307",
    courseName: "Artificial Intelligence",
    creditHours: 3
};

addCourse(student, newCourse);
updateCourseGrade(student, "CSC307", "A-", 89);

console.log(`\n=== Updated CGPA: ${student.cgpa?.toFixed(2)} ===`);

// Create student summary
const summary = getStudentSummary(student);
console.log("\n=== Student Summary ===");
console.log(`${summary.fullName} (${summary.id})`);
console.log(`Email: ${summary.email}`);
console.log(`Courses: ${summary.totalCourses}`);
console.log(`CGPA: ${summary.cgpa.toFixed(2)}`);

// Demonstrate object immutability concepts
console.log("\n=== Object Copying Example ===");
const addressCopy: Address = { ...student.address };
addressCopy.city = "Karachi";
console.log(`Original Address City: ${student.address.city}`);
console.log(`Copied Address City: ${addressCopy.city}`);

console.log("\n" + "=".repeat(80) + "\n");

// ===============================================================================
// ACTIVITY 5: Control Structures and Loops with TypeScript
// ===============================================================================

console.log("=== ACTIVITY 5: Control Structures and Loops ===");

// Type definitions for Activity 5
interface StudentGrades {
    studentId: string;
    studentName: string;
    grades: number[];
    attendance: number; // percentage
}

type GradeBracket = {
    letter: string;
    minMarks: number;
    maxMarks: number;
    gpa: number;
};

type StatisticalSummary = {
    mean: number;
    median: number;
    mode: number;
    standardDeviation: number;
    min: number;
    max: number;
};

// Grade scale configuration
const gradeBrackets: GradeBracket[] = [
    { letter: 'A', minMarks: 85, maxMarks: 100, gpa: 4.0 },
    { letter: 'A-', minMarks: 80, maxMarks: 84, gpa: 3.7 },
    { letter: 'B+', minMarks: 75, maxMarks: 79, gpa: 3.3 },
    { letter: 'B', minMarks: 70, maxMarks: 74, gpa: 3.0 },
    { letter: 'B-', minMarks: 65, maxMarks: 69, gpa: 2.7 },
    { letter: 'C+', minMarks: 60, maxMarks: 64, gpa: 2.3 },
    { letter: 'C', minMarks: 55, maxMarks: 59, gpa: 2.0 },
    { letter: 'C-', minMarks: 50, maxMarks: 54, gpa: 1.7 },
    { letter: 'D+', minMarks: 45, maxMarks: 49, gpa: 1.3 },
    { letter: 'D', minMarks: 40, maxMarks: 44, gpa: 1.0 },
    { letter: 'F', minMarks: 0, maxMarks: 39, gpa: 0.0 }
];

// Utility functions using different control structures
function getLetterGrade(marks: number): string {
    for (const bracket of gradeBrackets) {
        if (marks >= bracket.minMarks && marks <= bracket.maxMarks) {
            return bracket.letter;
        }
    }
    return 'Invalid';
}

function getGPAValue(marks: number): number {
    const bracket = gradeBrackets.find(b => marks >= b.minMarks && marks <= b.maxMarks);
    return bracket ? bracket.gpa : 0;
}

function calculateAverageGrades(grades: number[]): number {
    if (grades.length === 0) return 0;
    
    let sum = 0;
    for (let i = 0; i < grades.length; i++) {
        sum += grades[i];
    }
    return sum / grades.length;
}

function findMedian(grades: number[]): number {
    if (grades.length === 0) return 0;
    
    const sortedGrades = [...grades].sort((a, b) => a - b);
    const middle = Math.floor(sortedGrades.length / 2);
    
    return sortedGrades.length % 2 === 0
        ? (sortedGrades[middle - 1] + sortedGrades[middle]) / 2
        : sortedGrades[middle];
}

function findMode(grades: number[]): number {
    if (grades.length === 0) return 0;
    
    const frequency: { [key: number]: number } = {};
    
    for (const grade of grades) {
        frequency[grade] = (frequency[grade] || 0) + 1;
    }
    
    let maxCount = 0;
    let mode = grades[0];
    
    for (const grade in frequency) {
        if (frequency[Number(grade)] > maxCount) {
            maxCount = frequency[Number(grade)];
            mode = Number(grade);
        }
    }
    
    return mode;
}

function calculateStandardDeviation(grades: number[], mean: number): number {
    if (grades.length === 0) return 0;
    
    let sumSquaredDiffs = 0;
    
    grades.forEach(grade => {
        const diff = grade - mean;
        sumSquaredDiffs += diff * diff;
    });
    
    return Math.sqrt(sumSquaredDiffs / grades.length);
}

function analyzeGrades(studentGrades: StudentGrades): StatisticalSummary {
    const grades = studentGrades.grades;
    const mean = calculateAverageGrades(grades);
    const median = findMedian(grades);
    const mode = findMode(grades);
    const standardDeviation = calculateStandardDeviation(grades, mean);
    const min = Math.min(...grades);
    const max = Math.max(...grades);
    
    return {
        mean,
        median,
        mode,
        standardDeviation,
        min,
        max
    };
}

function generateGradeReport(student: StudentGrades): void {
    console.log(`\n=== Grade Report for ${student.studentName} (${student.studentId}) ===`);
    
    console.log("\nIndividual Grades:");
    student.grades.forEach((grade, index) => {
        const letter = getLetterGrade(grade);
        const gpa = getGPAValue(grade);
        console.log(`Assignment ${index + 1}: ${grade}% (${letter}, GPA: ${gpa.toFixed(1)})`);
    });
    
    const stats = analyzeGrades(student);
    console.log("\nStatistical Summary:");
    console.log(`Mean: ${stats.mean.toFixed(2)}%`);
    console.log(`Median: ${stats.median.toFixed(2)}%`);
    console.log(`Mode: ${stats.mode}%`);
    console.log(`Standard Deviation: ${stats.standardDeviation.toFixed(2)}`);
    console.log(`Range: ${stats.min}% - ${stats.max}%`);
    
    const overallGrade = getLetterGrade(stats.mean);
    let performance: string;
    
    switch (overallGrade) {
        case 'A':
        case 'A-':
            performance = "Excellent - Outstanding performance!";
            break;
        case 'B+':
        case 'B':
        case 'B-':
            performance = "Good - Above average performance";
            break;
        case 'C+':
        case 'C':
        case 'C-':
            performance = "Satisfactory - Meets minimum requirements";
            break;
        case 'D+':
        case 'D':
            performance = "Below Average - Needs improvement";
            break;
        case 'F':
            performance = "Failing - Immediate attention required";
            break;
        default:
            performance = "Invalid grade data";
    }
    
    console.log(`\nOverall Grade: ${overallGrade} (${stats.mean.toFixed(2)}%)`);
    console.log(`Performance: ${performance}`);
    console.log(`Attendance: ${student.attendance}%`);
    
    if (student.attendance < 75) {
        console.log("⚠️  WARNING: Low attendance! Risk of being barred from exams.");
    } else if (student.attendance < 85) {
        console.log("⚡ NOTICE: Attendance below recommended level.");
    } else if (student.attendance >= 95) {
        console.log("✅ EXCELLENT: Perfect attendance record!");
    } else {
        console.log("✅ Good attendance record.");
    }
}

// Sample data for Activity 5
const sampleStudents: StudentGrades[] = [
    {
        studentId: "FA21-BSE-101",
        studentName: "Ali Hassan",
        grades: [92, 88, 94, 90, 87],
        attendance: 96
    },
    {
        studentId: "FA21-BSE-102",
        studentName: "Fatima Khan",
        grades: [78, 82, 75, 80, 79],
        attendance: 88
    }
];

// Execute Activity 5
console.log("=== Loop Demonstrations ===\n");

const numbers: number[] = [1, 2, 3, 4, 5];

console.log("1. Traditional for loop:");
for (let i = 0; i < numbers.length; i++) {
    console.log(`Index ${i}: ${numbers[i]}`);
}

console.log("\n2. For...of loop (values):");
for (const num of numbers) {
    console.log(`Value: ${num}`);
}

console.log("\n3. For...in loop (indices):");
for (const index in numbers) {
    console.log(`Index ${index}: ${numbers[index]}`);
}

console.log("\n4. While loop:");
let i = 0;
while (i < 3) { // Only first 3 elements
    console.log(`While loop - Index ${i}: ${numbers[i]}`);
    i++;
}

console.log("\n5. Do-while loop:");
let j = 0;
do {
    console.log(`Do-while loop - Index ${j}: ${numbers[j]}`);
    j++;
} while (j < 2); // Only first 2 elements

// Process student grades
for (const student of sampleStudents) {
    generateGradeReport(student);
}

// Additional control structure examples
console.log("\n=== Additional Control Structure Examples ===");

function getDayType(dayNumber: number): string {
    switch (dayNumber) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
            return "Weekday";
        case 6:
        case 7:
            return "Weekend";
        default:
            return "Invalid day";
    }
}

console.log(`Day 1 is: ${getDayType(1)}`);
console.log(`Day 6 is: ${getDayType(6)}`);

// Break and continue examples
console.log("\nBreak and Continue examples:");
console.log("Numbers 1-10, skip even numbers, stop at 8:");
for (let num = 1; num <= 10; num++) {
    if (num % 2 === 0) {
        continue;
    }
    if (num >= 8) {
        break;
    }
    console.log(num);
}

console.log("\n" + "=".repeat(80) + "\n");

// ===============================================================================
// END OF LAB 1 EXAMPLES
// ===============================================================================
