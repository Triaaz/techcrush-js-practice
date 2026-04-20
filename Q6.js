// ---------------------------
//Section 2:
// Arrays & Objects (Storing and working with collections of data). 
// ---------------------------


// Q6
// Create an object called myProfile with at least 4 properties: name, age, country, and hobby. Then write a function displayProfile(person) that logs a sentence describing the person using their properties.

let myProfile = {
    name: "Adewuyi Imtiaaz",
    age: 19,
    country: "Nigeria",
    hobby: 'Coding & Playing Games'
};

function displayProfile(person) {
    return `My name is ${person.name}, I am ${person.age} years old, I live in ${person.country} and I enjoy ${person.hobby}.`;
}

console.log(displayProfile(myProfile));

// --------------------------------------------------------------------------
