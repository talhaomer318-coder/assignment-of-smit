
// 1. Write a program to take a number in a variable, do the
// required arithmetic to display the following result in your
// browser:
let num=prompt()
console.log("The value of a is:",num)
++num;
console.log("The value of ++a is:",num) 
console.log("The value of a is:",num) 
num++;
console.log("The value of a++ is:",num) 
console.log("The value of a is:",num) 
--num;
console.log("The value of --a is:",num) 
console.log("The value of a is:",num) 
num--;
console.log("The value of a-- is:",num) 

// 2. What will be the output in variables a, b & result after
// execution of the following script:
// var a = 2, b = 1;
// var result = --a - --b + ++b + b--;
// Explain the output at each stage:
// --a; /   2-1=1
// --a - --b;/  (1-1)-(1-1)=0
// --a - --b + ++b;/  (0-1)-(0-1)+ 0= 0
// --a - --b + ++b + b--; (-1-1)-(0-1)+(-1+1)=-1
// Result a=-2,b=-1,result=-1

// 3. Write a program that takes input a name from user &
// greet the user.
let userinput=prompt("Enter your name")
console.log(alert(`Hello!! ${userinput}`))

// 4.
// 5. Write a program to take input a number from user &
// display it’s multiplication table on your browser. If user
// does not enter a new number, multiplication table of 5
// should be displayed by default.
var userTable = +prompt("Which table do u want")
var userRange= +prompt("Tell me range also")
if (userTable=="")
    userTable=5;
if(userRange=="")
    userRange=10;
for(var i=1; i<=`${userRange}`; i++)
      console.log(userTable + " X " + i + " = " + (userTable * i));

  // a) Take three subject names
  var sub1 = prompt("Enter first subject name").toUpperCase();
  var sub2 = prompt("Enter second subject name").toUpperCase();
  var sub3 = prompt("Enter third subject name").toUpperCase();
  // b) Total marks for each subject
  var totalMarksPerSubject = 100;

  // c) Obtained marks for first subject
  var marks1 = +prompt("Enter obtained marks for " + sub1);

  // d) Obtained marks for remaining subjects
  var marks2 = +prompt("Enter obtained marks for " + sub2);
  var marks3 = +prompt("Enter obtained marks for " + sub3);

  // e) Calculations
  var totalObtained = marks1 + marks2 + marks3;
  var totalMarks = totalMarksPerSubject * 3;
  var percentage = (totalObtained / totalMarks) * 100;

  // Display result in browser (table format)
  document.writeln("<h2>Marks Sheet</h2>");
  document.writeln("<table border='1' cellpadding='10'>");
  document.writeln("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th></tr>");

  document.writeln("<tr><td>" + sub1 + "</td><td>100</td><td>" + marks1 + "</td></tr>");
  document.writeln("<tr><td>" + sub2 + "</td><td>100</td><td>" + marks2 + "</td></tr>");
  document.writeln("<tr><td>" + sub3 + "</td><td>100</td><td>" + marks3 + "</td></tr>");

  document.writeln("<tr><th>Total</th><th>" + totalMarks + "</th><th>" + totalObtained + "</th></tr>");
  document.writeln("</table>");

  document.writeln("<h3>Percentage: " + percentage + "%</h3>");
