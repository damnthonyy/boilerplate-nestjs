export function validateEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validatePassword(password: string): boolean {
    return password.length >= 8 && password.length <= 128;
}

export function validateFirstname(firstname: string): boolean {
    return firstname.length >= 2 && firstname.length <= 128;
}

export function validateLastname(lastname: string): boolean {
    return lastname.length >= 2 && lastname.length <= 128;
}