//Array assignment
let arr = [1, 2, 3, 4, 5];

arr.push(6); // Adds 6 to the end of the array
console.log(arr); 
arr.pop(); // Removes the last element (6) from the array
console.log(arr); 
arr.shift(); // Removes the first element (1) from the array
console.log(arr); 
arr.unshift(); // Adds 0 to the beginning of the array 
console.log(arr); 
console.log(arr.includes(6)); // Checks if 6 is in the array, returns false
console.log(arr.indexOf(4)); // Returns the index of the first occurrence of 4, which is 2

console.log(arr.join(', ')); // Joins all elements of the array into a string, separated by ', '

console.log(arr.reverse()); // Reverses the order of the elements in the array

arr.sort((a, b) => a - b); // Sorts the array in ascending order
console.log(arr); 
console.log(arr.sort((a, b) => b - a)); // Sorts the array in descending order


//callback function
let browser = "Chrome";

function checkBrowserVersion(callback) {
    setTimeout(function() {
        callback(browser);
    }, 2000);
}

function displayBrowserVersion(version) {
    console.log("Browser version: " + version);
}

checkBrowserVersion(displayBrowserVersion);

//Array 
let arr1 = [1, 2, 3, 4, 5];
let sum = 0; 
for(let i = 0; i < arr1.length; i++) {
    sum += arr1[i]; // Adds each element of the array to sum
}
    console.log(sum);

// string assignment
let s = "Hello World";

let count = 0;

for (let i = s.length - 1; i >= 0; i--) {

    if (s[i] !== " ") {
        count++;
    }
    else if (count > 0) {
        break;
    }

}

console.log("The last word is " + s.split(" ").pop() + " with length " + count);

//anagram assignment
function isAnagram(str1, str2) {

    if (str1.length !== str2.length) {
        return false;
    }

    let count = 0;

    for (let i = 0; i < str1.length; i++) {

        for (let j = 0; j < str2.length; j++) {

            if (str1[i] === str2[j]) {
                count++;
                str2 = str2.substring(0, j) + str2.substring(j + 1);
                break;
            }

        }

    }

    return count === str1.length;
}

console.log(isAnagram("listen", "silent"));
console.log(isAnagram("hello", "world"));


//reverse string assignment
function reverseString(str) {

    let rev = "";

    for (let i = str.length - 1; i >= 0; i--) {
        rev = rev + str[i];
    }

    console.log(rev);
}

reverseString("Testleaf");

// palindrome assignment
function isPalindrome(str) {

    let rev = "";

    for (let i = str.length - 1; i >= 0; i--) {
        rev = rev + str[i];
    }

    if (str === rev) {
        return true;
    }
    else {
        return false;
    }
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));
console.log(isPalindrome("level"));