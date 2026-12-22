
const FIRST_NAMES = [
    "John",
    "Priya",
    "Alex",
    "Sara",
    "Raj"
];

const LAST_NAMES = [
    "Sharma",
    "Patel",
    "Smith",
    "Brown",
    "Verma"
];

export function randomFrom(array) {
    return array[Math.floor(Math.random() * array.length)];
}

export function firstName() {
    return randomFrom(FIRST_NAMES);
}

export function lastName() {
    return randomFrom(LAST_NAMES);
}

export function postalCode(length = 5) {
    let code = "";

    for (let i = 0; i < length; i++) {
        code += Math.floor(Math.random() * 10);
    }

    return code;
}

export function customer() {
    return {
        firstName: firstName(),
        lastName: lastName(),
        postalCode: postalCode()
    };
}
