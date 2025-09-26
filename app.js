// Q1
// var now = new Date();
// document.write("Current Date and Time: " + now + "<br>");

// Q2
// var monthNames = ["January", "February", "March", "April", "May", "June", 
//                   "July", "August", "September", "October", "November", "December"];
// alert("Current month: " + monthNames[now.getMonth()]);

// Q3
// var dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
// alert("Today is " + dayNames[now.getDay()]);

// Q4
// if (now.getDay() === 0 || now.getDay() === 6) {
//     document.write("It's Fun day<br>");
// }

// Q5
// if (now.getDate() < 16) {
//     document.write("First fifteen days of the month<br>");
// } else {
//     document.write("Last days of the month<br>");
// }

// Q6
// var minutesSince = Math.floor(now.getTime() / (1000 * 60));
// document.write("Minutes since midnight, Jan 1, 1970: " + minutesSince + "<br>");

// Q7
// if (now.getHours() < 12) {
//     alert("It's AM");
// } else {
//     alert("It's PM");
// }

// Q8
// var laterDate = new Date(2020, 11, 31);
// document.write("Later date: " + laterDate + "<br>");

// Q9
// var ramadanDate = new Date(2015, 5, 18);
// var today = new Date();
// var diff = today.getTime() - ramadanDate.getTime();
// var daysPassed = Math.floor(diff / (1000 * 60 * 60 * 24));
// alert(daysPassed + " days have passed since 1st Ramadan, 2015");

// Q10
// var referenceDate = new Date();
// var start2015 = new Date(2015, 0, 1);
// var diffSec = Math.floor((referenceDate.getTime() - start2015.getTime()) / 1000);
// document.write("Seconds elapsed since beginning of 2015: " + diffSec + "<br>");

// Q11
// var currentDate = new Date();
// document.write("Current date: " + currentDate + "<br>");
// currentDate.setHours(currentDate.getHours() + 1);
// document.write("1 hour ahead: " + currentDate + "<br>");

// Q12
// var dateBack = new Date();
// dateBack.setFullYear(dateBack.getFullYear() - 100);
// alert("100 years back: " + dateBack);

// Q13
// var age = prompt("Enter your age:");
// var currentYear = new Date().getFullYear();
// var birthYear = currentYear - age;
// document.write("Your age is: " + age + "<br>");
// document.write("Your birth year is: " + birthYear + "<br>");

// Q14
// var customerName = "ABC Customer";
// var month = monthNames[now.getMonth()];
// var units = 410;
// var chargesPerUnit = 16;
// var netAmount = (units * chargesPerUnit).toFixed(2);
// var latePaymentSurcharge = 350;
// var grossAmount = (parseFloat(netAmount) + latePaymentSurcharge).toFixed(2);

// document.write("<h1>K-Electric Bill</h1>");
// document.write("Customer Name: " + customerName + "<br>");
// document.write("Month: " + month + "<br>");
// document.write("Number of units: " + units + "<br>");
// document.write("Charges per unit: " + chargesPerUnit + "<br><br>");
// document.write("Net Amount Payable (within Due Date): " + netAmount + "<br>");
// document.write("Late Payment Surcharge: " + latePaymentSurcharge + "<br>");
// document.write("Gross Amount Payable (after Due Date): " + grossAmount + "<br>");
