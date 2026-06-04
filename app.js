// problem 1 //

var firstName = prompt("Enter your first name");
var lastName = prompt("Enter your last name");

var fullName = firstName + " " + lastName;

document.write("Full Name: " + fullName + "<br>");
document.write("Length: " + fullName.length);

// problem 2 //

var mobile = prompt("Enter your favorite mobile phone model");

document.write("My favorite phone is: " + mobile + "<br>");
document.write("Length of string: " + mobile.length);

// problem 3 //

var country = "Pakistan";

document.write("String: " + country + "<br>");
document.write("Index of 'n': " + country.indexOf("n"));

// problem 4 //

var text = "Hello World";

document.write("String: " + text + "<br>");
document.write("Last index of 'l': " + text.lastIndexOf("l"));

// problem 5 //

var text = "Hello World";

document.write("String: " + text + "<br>");
document.write("Last index of 'l': " + text.lastIndexOf("l"));

// problem 6 //
var country = "Pakistan";

document.write("String: " + country + "<br>");
document.write("Character at index 3: " + country.charAt(3));

// problem 7 //

var str = "Q";

var result = str.concat("Q");

document.write(result);

// problem 8 //
let city = "Hyderabad";

city = city.replace("Hyderabad", "Islamabad");

document.write("City: Hyderabad <br>");
document.write("After replacement: " + city);

// problem 9 //
let value1 = "472";
let value2 = 472;

document.write("Value: " + value1 + "<br>");
document.write("Type: " + typeof value1 + "<br>");

document.write("Value: " + value2 + "<br>");
document.write("Type: " + typeof value2);

// problem 10 //
let userInput = prompt("Enter text");

document.write("User input: " + userInput + "<br>");
document.write("Upper case: " + userInput.toUpperCase());

// problem 11 //
let userInput = prompt("Enter text");

let firstLetter = userInput.charAt(0).toUpperCase();
let remaining = userInput.slice(1).toLowerCase();

let result = firstLetter + remaining;

document.write("User input: " + userInput + "<br>");
document.write("Title case: " + result);

// problem 12 //
let num = 35.36;

let result = num.toString().replace(".", "");

document.write("Number: " + num + "<br>");
document.write("Result: " + result);

// problem 13 //

let username = prompt("Enter your username:");
let isValid = true;

let specialCodes = [33, 44, 46, 64];

for (let i = 0; i < username.length; i++) {
    let charCode = username.charCodeAt(i);
    if (specialCodes.includes(charCode)) {
        isValid = false;
        break;
    }
}

if (!isValid) {
    alert("Please enter a valid username.\nNote: Username cannot contain @ , . or !");
} else {
    alert("Username accepted: " + username);
}
// problem 14 //

let A = ["cake", "apple pie", "cookie", "chips", "patties"];
let userInput = prompt("Welcome to ABC Bakery. What do you want to order, sir/ma'am?");

let searchItem = userInput.toLowerCase();
let found = false;
let index = -1;

for (let i = 0; i < A.length; i++) {
    if (A[i].toLowerCase() === searchItem) {
        found = true;
        index = i;
        break;
    }
}

if (found) {
    alert(userInput + " is available at index " + index + " in our bakery.");
} else {
    alert("We are sorry. " + userInput + " is not available in our bakery.");
}
// problem 15 //
let password = prompt("Enter Password");

if (password[0] >= '0' && password[0] <= '9') {
    document.write("Password can not begin with a number <br>");
    document.write("Please enter a valid password");
}
else if (password.length < 6) {
    document.write("Password must contain at least 6 characters <br>");
    document.write("Please enter a valid password");
}
else {
    document.write("Valid Password");
}
// problem 16 // 
var university = ["University", "of", "Karachi"];

for (var i = 0; i < university.length; i++) {
    document.write(university[i] + "<br>");
}

// problem 17 //
var userInput = prompt("Enter any word");
var lastChar = userInput.charAt(userInput.length - 1);

document.write("User input: " + userInput + "<br>");
document.write("Last character of input: " + lastChar);

// problem 18 //

var text = "The quick brown fox jumps over the lazy dog";
var count = 0;

text = text.toLowerCase();
var words = text.split(" ");

for (var i = 0; i < words.length; i++) {
    if (words[i] === "the") {
        count++;
    }
}

document.write("Text: " + text + "<br>");
document.write("There are " + count + " occurrence(s) of word 'the'");

