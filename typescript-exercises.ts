
/*****  
 * Write a TypeScript function that takes two numbers and returns their sum
 * *****/
function add(a:number, b:number):number{
    return a+b;
}
console.log(add(2,8));

/**** Write a function that takes an array of numbers and returns the largest one. */
function findLargestNumber (numbers: number[]):number{
    return Math.max(...numbers);
}

console.log(findLargestNumber([3,8,2,]));

/***** Write a function that takes a string and returns the string reversed. *****/
function reverseString(str: string): string {
    return str.split('').reverse().join('');
}
console.log(reverseString("hello"));

/***** Write a function that takes an object with properties
 *  'name' (string) and 'age' (number) and prints a formatted string. 
 * *****/

interface User{
    name: string;
    age: number;
}

function printUser(user: User){
    console.log(`Name: ${user.name}`);
    console.log(`Age: ${user.age}`);
}

printUser({name:"John", age:35});

/***** Write a function that takes an array of strings and returns a new array with all strings capitalized. *****/
function capitalizeStrings(strings: string[]): string[]{
    return strings.map(str => str.toUpperCase());
}
console.log(capitalizeStrings(["hello", "world"]));

/***** Write a function that takes a number and returns true if it's even, false otherwise. *****/
function isEven(num: number): boolean{
    return num % 2 === 0;
}
console.log(isEven(4));
console.log(isEven(7));

/***** Write a function that takes a string and a character, and returns the number of times the character appears in the string. *****/
function countCharacter(str: string, char: string): number{
    return str.split(char).length - 1;
}
console.log(countCharacter("hello world", "o"));

/***** Write a function that takes an array of numbers and returns a new array with each number squared. *****/
function squareNumbers(numbers: number[]): number[]{
    return numbers.map(num => num * num);
}
console.log(squareNumbers([1, 2, 3, 4]));

/***** Write a function that takes a date object and returns the day of the week as a string. *****/
function getDayOfWeek(date: Date): string{
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[date.getDay()];
}
console.log(getDayOfWeek(new Date("2024-06-15")));

/***** Write a function that takes two strings and returns true if they are anagrams of each other, false otherwise. *****/
function areAnagrams(str1: string, str2: string): boolean{
    const formatStr = (str: string) => str.replace(/\s+/g, '').toLowerCase().split('').sort().join('');
    return formatStr(str1) === formatStr(str2);
}
console.log(areAnagrams("listen", "silent"));
console.log(areAnagrams("hello", "world")); 

/***** Write a function that takes an array of objects with properties 'name' (string) and 'score' (number), and returns the object with the highest score. *****/
interface Player{
    name: string;
    score: number;
}

function getTopScorer(players: Player[]): Player | null{
    if(players.length === 0) return null;
    return players.reduce((topPlayer, currentPlayer) => 
        currentPlayer.score > topPlayer.score ? currentPlayer : topPlayer
    );
}

console.log(getTopScorer([{name: "Alice", score: 85}, {name: "Bob", score: 92}, {name: "Charlie", score: 88}]));        

/***** Write a function that takes a string and returns true if it's a palindrome, false otherwise. *****/
function isPalindrome(str: string): boolean{
    const cleanedStr = str.replace(/[\W_]/g, '').toLowerCase();
    return cleanedStr === cleanedStr.split('').reverse().join('');
}
console.log(isPalindrome("A man a plan a canal Panama"));
console.log(isPalindrome("hello")); 

/***** Write a function that takes an array of numbers and returns the average. *****/
function calculateAverage(numbers: number[]): number{
    const total = numbers.reduce((sum, num) => sum + num, 0);
    return total / numbers.length;
}
console.log(calculateAverage([10, 20, 30, 40, 50]));        


/***** Write a function that takes a string and returns the number of vowels in it. *****/
function countVowels(str: string): number{
    const vowels = str.match(/[aeiou]/gi);
    return vowels ? vowels.length : 0;
}
console.log(countVowels("Hello World"));
console.log(countVowels("TypeScript")); 

/***** Write a function that takes an array of numbers and returns a new array with only the prime numbers. *****/
function isPrime(num: number): boolean{
    if(num <= 1) return false;
    for(let i = 2; i <= Math.sqrt(num); i++){
        if(num % i === 0) return false;
    }
    return true;
}

function filterPrimeNumbers(numbers: number[]): number[]{
    return numbers.filter(isPrime);
}

console.log(filterPrimeNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));   

/***** Write a function that takes a string and returns a new string with all vowels removed. *****/
function removeVowels(str: string): string{
    return str.replace(/[aeiou]/gi, '');
}
console.log(removeVowels("Hello World"));
console.log(removeVowels("TypeScript"));

/***** Write a function that takes an array of objects with properties 'title' (string) and 'author' (string), and returns an array of titles by a specific author. *****/
interface Book{
    title: string;
    author: string;
}

function getBooksByAuthor(books: Book[], author: string): string[]{
    return books
        .filter(book => book.author === author)
        .map(book => book.title);
}
console.log(getBooksByAuthor(
    [
        {title: "Book One", author: "Author A"},
        {title: "Book Two", author: "Author B"},
        {title: "Book Three", author: "Author A"}
    ],
    "Author A"
)); 

/***** Write a function that takes a number and returns its factorial. *****/
function factorial(num: number): number{
    if(num < 0) return -1; // Factorial not defined for negative numbers
    if(num === 0 || num === 1) return 1;
    let result = 1;
    for(let i = 2; i <= num; i++){
        result *= i;
    }
    return result;
}
console.log(factorial(5));
console.log(factorial(0));
console.log(factorial(-3));

/***** Write a function that takes an array of strings and returns a new array with the strings sorted in alphabetical order. *****/
function sortStringsAlphabetically(strings: string[]): string[]{
    return strings.slice().sort((a, b) => a.localeCompare(b));
}
console.log(sortStringsAlphabetically(["banana", "apple", "cherry", "date"]));  

/***** Write a function that takes a number and returns true if it's a perfect square, false otherwise. *****/
function isPerfectSquare(num: number): boolean{
    if(num < 0) return false;
    const sqrt = Math.sqrt(num);
    return sqrt === Math.floor(sqrt);
}
console.log(isPerfectSquare(16));
console.log(isPerfectSquare(20));


/***** Write a function that takes an array of objects with properties 'name' (string) and 'height' (number), and returns the average height. *****/
interface Person{
    name: string;
    height: number;
}

function calculateAverageHeight(people: Person[]): number{
    if(people.length === 0) return 0;
    const totalHeight = people.reduce((sum, person) => sum + person.height, 0);
    return totalHeight / people.length;
}

console.log(calculateAverageHeight([
    {name: "Alice", height: 165},
    {name: "Bob", height: 175},
    {name: "Charlie", height: 180}
]));

/***** Write a function that takes a string and returns the first non-repeated character. *****/
function firstNonRepeatedCharacter(str: string): string | null{
    const charCount: {[key: string]: number} = {};
    for(const char of str){
        charCount[char] = (charCount[char] || 0) + 1;
    }
    for(const char of str){
        if(charCount[char] === 1){
            return char;
        }
    }
    return null;
}
console.log(firstNonRepeatedCharacter("swiss"));
console.log(firstNonRepeatedCharacter("repeater"));

/***** Write a function that takes an array of numbers and returns the second largest number. *****/
function findSecondLargestNumber(numbers: number[]): number | null{
    const uniqueNumbers = Array.from(new Set(numbers));
    if(uniqueNumbers.length < 2) return null;
    uniqueNumbers.sort((a, b) => b - a);
    return uniqueNumbers[1];
}
console.log(findSecondLargestNumber([3, 8, 2, 8, 5]));
console.log(findSecondLargestNumber([10]));

/***** Write a function that takes a string and returns a new string with the words in reverse order. *****/
function reverseWordsOrder(str: string): string{
    return str.split(' ').reverse().join(' ');
}
console.log(reverseWordsOrder("Hello World from TypeScript"));
console.log(reverseWordsOrder("TypeScript is awesome"));    


/***** Write a function that takes an array of objects with properties 'product' (string) and 'price' (number), and returns the total price of all products. *****/
interface Product{
    product: string;
    price: number;
}

function calculateTotalPrice(products: Product[]): number{
    return products.reduce((total, item) => total + item.price, 0);
}

console.log(calculateTotalPrice([
    {product: "Book", price: 12.99},
    {product: "Pen", price: 1.49},
    {product: "Notebook", price: 5.99}
]));


/***** Write a function that takes a number and returns true if it's a leap year, false otherwise. *****/
function isLeapYear(year: number): boolean{
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}
console.log(isLeapYear(2020));
console.log(isLeapYear(1900));
console.log(isLeapYear(2000));

/***** Write a function that takes an array of strings and returns a new array with the strings sorted by length in ascending order. *****/
function sortStringsByLength(strings: string[]): string[]{
    return strings.slice().sort((a, b) => a.length - b.length);
}
console.log(sortStringsByLength(["apple", "banana", "fig", "cherry", "date"]));



/***** Write a function that takes a string and returns the most frequently occurring character. *****/
function mostFrequentCharacter(str: string): string | null{
    const charCount: {[key: string]: number} = {};
    for(const char of str){
        charCount[char] = (charCount[char] || 0) + 1;
    }
    let maxCount = 0;
    let mostFrequentChar: string | null = null;
    for(const char in charCount){
        if(charCount[char] > maxCount){
            maxCount = charCount[char];
            mostFrequentChar = char;
        }
    }
    return mostFrequentChar;
}
console.log(mostFrequentCharacter("hello world"));
console.log(mostFrequentCharacter("aabbccddeeffgg"));


/***** Write a function that takes an array of numbers and returns a new array with the numbers sorted in descending order. *****/
function sortNumbersDescending(numbers: number[]): number[]{
    return numbers.slice().sort((a, b) => b - a);
}
console.log(sortNumbersDescending([5, 2, 9, 1, 5, 6])); 

/***** Write a function that takes a string and returns true if it contains only unique characters, false otherwise. *****/
function hasUniqueCharacters(str: string): boolean{
    const charSet = new Set<string>();
    for(const char of str){
        if(charSet.has(char)){
            return false;
        }
        charSet.add(char);
    }
    return true;
}
console.log(hasUniqueCharacters("abcdef"));
console.log(hasUniqueCharacters("hello"));


/***** Write a function that takes an array of objects with properties 'city' (string) and 'population' (number), and returns the city with the highest population. *****/
interface City{
    city: string;
    population: number;
}

function getMostPopulatedCity(cities: City[]): City | null{
    if(cities.length === 0) return null;
    return cities.reduce((mostPopulated, currentCity) => 
        currentCity.population > mostPopulated.population ? currentCity : mostPopulated
    );
}

console.log(getMostPopulatedCity([
    {city: "City A", population: 500000},
    {city: "City B", population: 1200000},
    {city: "City C", population: 800000}
]));


/***** Write a function that takes a number and returns its binary representation as a string. *****/
function toBinary(num: number): string{
    return num.toString(2);
}
console.log(toBinary(10));
console.log(toBinary(255)); 



/***** Write a function that takes an array of strings and returns a new array with the strings filtered to only include those that start with a specific letter. *****/
function filterStringsByStartingLetter(strings: string[], letter: string): string[]{
    return strings.filter(str => str.startsWith(letter));
}
console.log(filterStringsByStartingLetter(["apple", "banana", "apricot", "cherry"], "a"));
console.log(filterStringsByStartingLetter(["dog", "cat", "deer", "elephant"], "d"));    


/***** Write a function that takes a string and returns the number of words in it. *****/
function countWords(str: string): number{
    if(str.trim() === "") return 0;
    return str.trim().split(/\s+/).length;
}
console.log(countWords("Hello World from TypeScript"));
console.log(countWords("   "));


/***** Write a function that takes an array of numbers and returns the median value. *****/
function calculateMedian(numbers: number[]): number | null{
    if(numbers.length === 0) return null;
    const sortedNumbers = numbers.slice().sort((a, b) => a - b);
    const mid = Math.floor(sortedNumbers.length / 2);
    if(sortedNumbers.length % 2 === 0){
        return (sortedNumbers[mid - 1] + sortedNumbers[mid]) / 2;
    } else {
        return sortedNumbers[mid];
    }
}
console.log(calculateMedian([3, 1, 4, 2, 5]));
console.log(calculateMedian([3, 1, 4, 2]));     



/***** Write a function that takes a string and returns true if it contains at least one uppercase letter, one lowercase letter, and one digit, false otherwise. *****/
function hasUpperLowerDigit(str: string): boolean{
    const hasUppercase = /[A-Z]/.test(str);
    const hasLowercase = /[a-z]/.test(str);
    const hasDigit = /\d/.test(str);
    return hasUppercase && hasLowercase && hasDigit;
}
console.log(hasUpperLowerDigit("Password123"));
console.log(hasUpperLowerDigit("password"));
console.log(hasUpperLowerDigit("PASSWORD"));
console.log(hasUpperLowerDigit("123456"));



/***** Write a function that takes an array of objects with properties 'name' (string) and 'salary' (number), and returns the average salary. *****/
interface Employee{
    name: string;
    salary: number;
}

function calculateAverageSalary(employees: Employee[]): number{
    if(employees.length === 0) return 0;
    const totalSalary = employees.reduce((total, emp) => total + emp.salary, 0);
    return totalSalary / employees.length;
}

console.log(calculateAverageSalary([
    {name: "Alice", salary: 60000},
    {name: "Bob", salary: 75000},
    {name: "Charlie", salary: 50000}
]));


/***** Write a function that takes a number and returns its hexadecimal representation as a string. *****/
function toHexadecimal(num: number): string{
    return num.toString(16);
}
console.log(toHexadecimal(255));
console.log(toHexadecimal(4095));

/***** Write a function that takes an array of strings and returns a new array with the strings filtered to only include those that end with a specific suffix. *****/
function filterStringsBySuffix(strings: string[], suffix: string): string[]{
    return strings.filter(str => str.endsWith(suffix));
}
console.log(filterStringsBySuffix(["apple", "banana", "apricot", "cherry"], "e"));
console.log(filterStringsBySuffix(["dog", "cat", "deer", "elephant"], "t"));

/***** Write a function that takes a string and returns the number of consonants in it. *****/
function countConsonants(str: string): number{
    const consonants = str.match(/[bcdfghjklmnpqrstvwxyz]/gi);
    return consonants ? consonants.length : 0;
}
console.log(countConsonants("Hello World"));
console.log(countConsonants("TypeScript"));

/***** Write a function that takes an array of numbers and returns a new array with only the even numbers. *****/
function filterEvenNumbers(numbers: number[]): number[]{
    return numbers.filter(num => num % 2 === 0);
}
console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));


/***** Write a function that takes a string and returns a new string with all consonants removed. *****/
function removeConsonants(str: string): string{
    return str.replace(/[bcdfghjklmnpqrstvwxyz]/gi, '');
}
console.log(removeConsonants("Hello World"));
console.log(removeConsonants("TypeScript"));


/***** Write a function that takes an array of objects with properties 'name' (string) and 'grade' (number), and returns the average grade. *****/
interface Student{
    name: string;
    grade: number;
}

function calculateAverageGrade(students: Student[]): number{
    if(students.length === 0) return 0;
    const totalGrade = students.reduce((total, student) => total + student.grade, 0);
    return totalGrade / students.length;
}

console.log(calculateAverageGrade([
    {name: "Alice", grade: 85},
    {name: "Bob", grade: 90},
    {name: "Charlie", grade: 78}
]));


/***** Write a function that takes a number and returns its octal representation as a string. *****/
function toOctal(num: number): string{
    return num.toString(8);
}
console.log(toOctal(64));
console.log(toOctal(255));


/***** Write a function that takes an array of strings and returns a new array with the strings filtered to only include those that contain a specific substring. *****/
function filterStringsBySubstring(strings: string[], substring: string): string[]{
    return strings.filter(str => str.includes(substring));
}
console.log(filterStringsBySubstring(["apple", "banana", "apricot", "cherry"], "ap"));
console.log(filterStringsBySubstring(["dog", "cat", "deer", "elephant"], "e"));


/***** Write a function that takes a string and returns the number of special characters in it. *****/
function countSpecialCharacters(str: string): number{
    const specialChars = str.match(/[^a-zA-Z0-9\s]/g);
    return specialChars ? specialChars.length : 0;
}
console.log(countSpecialCharacters("Hello, World! @2024"));
console.log(countSpecialCharacters("TypeScript#1"));

/***** Write a function that takes an array of numbers and returns a new array with only the odd numbers. *****/
function filterOddNumbers(numbers: number[]): number[]{
    return numbers.filter(num => num % 2 !== 0);
}
console.log(filterOddNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));



/***** Write a function that takes a string and returns a new string with all special characters removed. *****/
function removeSpecialCharacters(str: string): string{
    return str.replace(/[^a-zA-Z0-9\s]/g, '');
}
console.log(removeSpecialCharacters("Hello, World! @2024"));
console.log(removeSpecialCharacters("TypeScript#1"));


/***** Write a function that takes an array of objects with properties 'name' (string) and 'age' (number), and returns the average age. *****/
interface Individual{
    name: string;
    age: number;
}

function calculateAverageAge(individuals: Individual[]): number{
    if(individuals.length === 0) return 0;
    const totalAge = individuals.reduce((total, person) => total + person.age, 0);
    return totalAge / individuals.length;
}

console.log(calculateAverageAge([
    {name: "Alice", age: 30},
    {name: "Bob", age: 25},
    {name: "Charlie", age: 35}
]));


/***** Write a function that takes a number and returns its representation in scientific notation as a string. *****/
function toScientificNotation(num: number): string{
    return num.toExponential();
}
console.log(toScientificNotation(123456789));
console.log(toScientificNotation(0.00012345));


/***** Write a function that takes an array of strings and returns a new array with the strings filtered to only include those that are palindromes. *****/
function filterPalindromes(strings: string[]): string[]{
    return strings.filter(str => {
        const cleanedStr = str.replace(/[\W_]/g, '').toLowerCase();
        return cleanedStr === cleanedStr.split('').reverse().join('');
    });
}   
console.log(filterPalindromes(["madam", "hello", "racecar", "world", "level"]));
console.log(filterPalindromes(["apple", "banana", "civic", "deed"]));


/***** Write a function that takes a string and returns the number of whitespace characters in it. *****/
function countWhitespaceCharacters(str: string): number{
    const whitespaceChars = str.match(/\s/g);
    return whitespaceChars ? whitespaceChars.length : 0;
}
console.log(countWhitespaceCharacters("Hello World from TypeScript"));
console.log(countWhitespaceCharacters("NoSpacesHere"));

/***** Write a function that takes an array of numbers and returns a new array with the numbers sorted in ascending order. *****/
function sortNumbersAscending(numbers: number[]): number[]{
    return numbers.slice().sort((a, b) => a - b);
}
console.log(sortNumbersAscending([5, 2, 9, 1, 5, 6]));

/***** Write a function that takes a string and returns true if it contains only digits, false otherwise. *****/
function containsOnlyDigits(str: string): boolean{
    return /^\d+$/.test(str);
}
console.log(containsOnlyDigits("123456"));
console.log(containsOnlyDigits("123abc"));

/***** Write a function that takes an array of objects with properties 'title' (string) and 'pages' (number), and returns the average number of pages. *****/
interface Literature{
    title: string;
    pages: number;
}

function calculateAveragePages(books: Literature[]): number{
    if(books.length === 0) return 0;
    const totalPages = books.reduce((total, book) => total + book.pages, 0);
    return totalPages / books.length;
}

console.log(calculateAveragePages([
    {title: "Book One", pages: 200},
    {title: "Book Two", pages: 150},
    {title: "Book Three", pages: 300}
]));



/***** Write a function that takes a number and returns its representation in Roman numerals as a string. *****/
function toRomanNumerals(num: number): string{
    const romanNumerals: { [key: number]: string } = {
        1000: 'M',
        900: 'CM',
        500: 'D',
        400: 'CD',      
        100: 'C',
        90: 'XC',
        50: 'L',
        40: 'XL',
        10: 'X',
        9: 'IX',
        5: 'V',
        4: 'IV',
        1: 'I'
    };

    let result = '';
    for (const [value, numeral] of Object.entries(romanNumerals).reverse()) {
        while (num >= Number(value)) {
            result += numeral;
            num -= Number(value);
        }
    }
    return result;
}

console.log(toRomanNumerals(1994));
console.log(toRomanNumerals(2024));

/***** Write a function that takes an array of strings and returns a new array with the strings filtered to only include those that are longer than a specific length. *****/
function filterStringsByLength(strings: string[], length: number): string[]{
    return strings.filter(str => str.length > length);
}
console.log(filterStringsByLength(["apple", "banana", "fig", "cherry", "date"], 4));
console.log(filterStringsByLength(["dog", "cat", "deer", "elephant"], 3));

/***** Write a function that takes a string and returns the number of digits in it. *****/
function countDigits(str: string): number{
    const digits = str.match(/\d/g);
    return digits ? digits.length : 0;
}
console.log(countDigits("Hello123"));
console.log(countDigits("TypeScript2024"));

/***** Write a function that takes an array of numbers and returns a new array with the numbers multiplied by a specific factor. *****/
function multiplyNumbersByFactor(numbers: number[], factor: number): number[]{
    return numbers.map(num => num * factor);
}
console.log(multiplyNumbersByFactor([1, 2, 3, 4, 5], 3));
console.log(multiplyNumbersByFactor([10, 20, 30], 0.5));

/***** Write a function that takes a string and returns a new string with all digits removed. *****/
function removeDigits(str: string): string{
    return str.replace(/\d/g, '');
}
console.log(removeDigits("Hello123 World456"));
console.log(removeDigits("Type2024Script"));


/***** Write a function that takes an array of objects with properties 'name' (string) and 'height' (number), and returns the tallest person. *****/
function getTallestPerson(people: Person[]): Person | null{
    if(people.length === 0) return null;
    return people.reduce((tallest, currentPerson) => 
        currentPerson.height > tallest.height ? currentPerson : tallest
    );
}

console.log(getTallestPerson([
    {name: "Alice", height: 165},
    {name: "Bob", height: 175},
    {name: "Charlie", height: 180}
]));


/***** Write a function that takes a number and returns its representation in base 36 as a string. *****/
function toBase36(num: number): string{
    return num.toString(36);
}
console.log(toBase36(123456789));
console.log(toBase36(1000));

/***** Write a function that takes an array of strings and returns a new array with the strings filtered to only include those that contain only alphabetic characters. *****/
function filterAlphabeticStrings(strings: string[]): string[]{
    return strings.filter(str => /^[a-zA-Z]+$/.test(str));
}
console.log(filterAlphabeticStrings(["hello", "world123", "TypeScript", "2024"]));
console.log(filterAlphabeticStrings(["apple", "banana!", "cherry", "date2"]));


/***** Write a function that takes a string and returns the number of uppercase letters in it. *****/
function countUppercaseLetters(str: string): number{
    const uppercaseLetters = str.match(/[A-Z]/g);
    return uppercaseLetters ? uppercaseLetters.length : 0;
}
console.log(countUppercaseLetters("Hello World"));
console.log(countUppercaseLetters("TypeScript"));

/***** Write a function that takes an array of numbers and returns a new array with the numbers divided by a specific divisor. *****/
function divideNumbersByDivisor(numbers: number[], divisor: number): number[]{
    return numbers.map(num => num / divisor);
}
console.log(divideNumbersByDivisor([10, 20, 30, 40, 50], 10));
console.log(divideNumbersByDivisor([100, 200, 300], 25));

/***** Write a function that takes a string and returns a new string with all uppercase letters converted to lowercase and vice versa. *****/
function swapCase(str: string): string{
    return str.split('').map(char => {
        if(char === char.toUpperCase()){
            return char.toLowerCase();
        } else {
            return char.toUpperCase();
        }
    }).join('');
}
console.log(swapCase("Hello World"));
console.log(swapCase("TypeScript2024"));

/***** Write a function that takes an array of objects with properties 'name' (string) and 'weight' (number), and returns the lightest person. *****/
interface IndividualWeight{
    name: string;
    weight: number;
}

function getLightestPerson(people: IndividualWeight[]): IndividualWeight | null{
    if(people.length === 0) return null;
    return people.reduce((lightest, currentPerson) => 
        currentPerson.weight < lightest.weight ? currentPerson : lightest
    );
}

console.log(getLightestPerson([
    {name: "Alice", weight: 65},
    {name: "Bob", weight: 75},
    {name: "Charlie", weight: 60}
]));

/***** Write a function that takes a number and returns its representation in base 64 as a string. *****/
function toBase64(num: number): string{
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    let result = '';
    while(num > 0){
        result = chars[num % 64] + result;
        num = Math.floor(num / 64);
    }
    return result;
}
console.log(toBase64(123456789));
console.log(toBase64(1000));


/***** Write a function that takes an array of strings and returns a new array with the strings filtered to only include those that are valid email addresses. *****/
function filterValidEmails(strings: string[]): string[]{
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return strings.filter(str => emailRegex.test(str));
}   

console.log(filterValidEmails(["test@example.com", "invalid-email", "user@domain.com"]));
console.log(filterValidEmails(["hello@world", "not-an-email", "user@domain.com"]));
/***** Write a function that takes a string and returns the number of lowercase letters in it. *****/
function countLowercaseLetters(str: string): number{
    const lowercaseLetters = str.match(/[a-z]/g);
    return lowercaseLetters ? lowercaseLetters.length : 0;
}
console.log(countLowercaseLetters("Hello World"));
console.log(countLowercaseLetters("TypeScript"));

/***** Write a function that takes an array of numbers and returns a new array with the numbers increased by a specific increment. *****/
function increaseNumbersByIncrement(numbers: number[], increment: number): number[]{
    return numbers.map(num => num + increment);
}
console.log(increaseNumbersByIncrement([1, 2, 3, 4, 5], 2));
console.log(increaseNumbersByIncrement([10, 20, 30], 5));

/***** Write a function that takes a string and returns a new string with all lowercase letters converted to uppercase and vice versa. *****/
function swapCaseAlternative(str: string): string{
    let result = '';
    for(let i = 0; i < str.length; i++){
        const char = str[i];
        if(char === char.toLowerCase()){
            result += char.toUpperCase();
        } else {
            result += char.toLowerCase();
        }
    }
    return result;
}
console.log(swapCaseAlternative("Hello World"));
console.log(swapCaseAlternative("TypeScript2024"));

/***** Write a function that takes an array of objects with properties 'name' (string) and 'score' (number), and returns the lowest scorer. *****/
function getLowestScorer(players: Player[]): Player | null{
    if(players.length === 0) return null;
    return players.reduce((lowestPlayer, currentPlayer) => 
        currentPlayer.score < lowestPlayer.score ? currentPlayer : lowestPlayer
    );
}

console.log(getLowestScorer([{name: "Alice", score: 85}, {name: "Bob", score: 92}, {name: "Charlie", score: 78}])); 


/***** Write a function that takes a number and returns its representation in base 16 (hexadecimal) as a string. *****/
function toHex(num: number): string{
    return num.toString(16);
}
console.log(toHex(255));
console.log(toHex(4095));


/***** Write a function that takes an array of strings and returns a new array with the strings filtered to only include those that are valid URLs. *****/
function filterValidURLs(strings: string[]): string[]{
    const urlRegex = /^(https?:\/\/)?([\w\-])+\.{1}([a-zA-Z]{2,63})([\/\w\-.?=&%+]*)*\/?$/;
    return strings.filter(str => urlRegex.test(str));
}   

console.log(filterValidURLs(["http://example.com", "invalid-url", "https://domain.com/path"]));
console.log(filterValidURLs(["www.test.com", "not-a-url", "https://valid-url.org"]));


/***** Write a function that takes a string and returns the number of punctuation characters in it. *****/
function countPunctuationCharacters(str: string): number{
    const punctuationChars = str.match(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g);
    return punctuationChars ? punctuationChars.length : 0;
}
console.log(countPunctuationCharacters("Hello, World! @2024."));
console.log(countPunctuationCharacters("TypeScript#1 is great."));


/***** Write a function that takes an array of numbers and returns a new array with the numbers decreased by a specific decrement. *****/
function decreaseNumbersByDecrement(numbers: number[], decrement: number): number[]{
    return numbers.map(num => num - decrement);
}
console.log(decreaseNumbersByDecrement([10, 20, 30, 40, 50], 5));
console.log(decreaseNumbersByDecrement([100, 200, 300], 20));

/***** Write a function that takes a string and returns a new string with all vowels converted to uppercase and consonants to lowercase. *****/
function convertVowelsToUppercase(str: string): string{
    return str.split('').map(char => {
        if(/[aeiou]/i.test(char)){
            return char.toUpperCase();
        } else {
            return char.toLowerCase();
        }
    }).join('');
}
console.log(convertVowelsToUppercase("Hello World"));
console.log(convertVowelsToUppercase("TypeScript2024"));

/***** Write a function that takes an array of objects with properties 'name' (string) and 'age' (number), and returns the youngest person. *****/
function getYoungestPerson(individuals: Individual[]): Individual | null{
    if(individuals.length === 0) return null;
    return individuals.reduce((youngest, currentPerson) => 
        currentPerson.age < youngest.age ? currentPerson : youngest
    );
}

console.log(getYoungestPerson([
    {name: "Alice", age: 30},
    {name: "Bob", age: 25},
    {name: "Charlie", age: 35}
]));


/***** Write a function that takes a number and returns its representation in base 8 (octal) as a string. *****/
function toOct(num: number): string{
    return num.toString(8);
}
console.log(toOct(64));
console.log(toOct(255));

/***** Write a function that takes an array of strings and returns a new array with the strings filtered to only include those that are valid phone numbers. *****/
function filterValidPhoneNumbers(strings: string[]): string[]{
    const phoneRegex = /^\+?(\d{1,3})?[-.\s]?(\d{1,4})?[-.\s]?(\d{1,4})[-.\s]?(\d{1,9})$/;
    return strings.filter(str => phoneRegex.test(str));
}   

console.log(filterValidPhoneNumbers(["+1-800-555-1234", "invalid-phone", "(123) 456-7890"]));
console.log(filterValidPhoneNumbers(["123-456-7890", "not-a-phone", "+44 20 7946 0958"]));

/***** Write a function that takes a string and returns the number of alphabetic characters in it. *****/
function countAlphabeticCharacters(str: string): number{
    const alphabeticChars = str.match(/[a-zA-Z]/g);
    return alphabeticChars ? alphabeticChars.length : 0;
}
console.log(countAlphabeticCharacters("Hello World 123!"));
console.log(countAlphabeticCharacters("TypeScript2024#"));

console.log(getDayOfWeek(new Date("2024-12-25")));
