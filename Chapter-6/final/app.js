var subOne = prompt("Name your Subject One");
var subTwo = prompt("Name your Subject Two");
var subThree = prompt("Name your Subject Three");

var totalMarks = 100;

var obtainMarksOfOneSub = +prompt("Obtained Marks of " + subOne);
var obtainMarksOfTwoSub = +prompt("Obtained Marks of " + subTwo);
var obtainMarksOfThreeSub = +prompt("Obtained Marks of " + subThree);

var totalObtained = obtainMarksOfOneSub + obtainMarksOfTwoSub + obtainMarksOfThreeSub;
var percentageOfSubOne = (obtainMarksOfOneSub * totalMarks) / 100;
var percentageOfSubTwo = (obtainMarksOfTwoSub * totalMarks) / 100;
var percentageOfSubThree = (obtainMarksOfThreeSub * totalMarks) / 100;

document.write("Percentage in " + subOne + " is " + percentageOfSubOne + "<br>");
document.write("Percentage in " + subTwo + " is " + percentageOfSubTwo + "<br>");
document.write("Percentage in " + subThree + " is " + percentageOfSubThree + "<br><br>");

var maxTotal = totalMarks * 3;
var totalPercentage = totalObtained / maxTotal * 100;
document.write("Total Marks of all subjects are: " + maxTotal + "<br>");
document.write("<br>Otained Marks of all subjects are: " + totalObtained);
document.write("<br>Percentage of all subjects are: " + totalPercentage);