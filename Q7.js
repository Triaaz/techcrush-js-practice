// ---------------------------
//Section 3:
// String Methods & Control Flow (Manipulating text and making decisions)
// ---------------------------


// Q7
// Write a function formatName(firstName, lastName) that trims extra spaces from both inputs and returns the full name in this exact format: 'LASTNAME, Firstname'.
// Test: formatName(' esther ', ' ogbu ') should return 'OGBU, Esther'

function formatName(firstName, lastName) {
    firstName = firstName.trim();
    lastName = lastName.trim();
    return `${lastName.toUpperCase()}, ${firstName.charAt(0).toUpperCase() + firstName.slice(1)}`;
}
console.log(formatName("adewuyi", "imtiaaz"));

// --------------------------------------------------------------------------

