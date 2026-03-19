const validateLogin = ({ email, password }) => {
    if (!email || !password) {
        return { valid: false, message: "Email and password are required" };
    }

    if (!email.includes("@")) {
        return { valid: false, message: "Enter a valid email" };
    }

    return { valid: true };
};
export default validateLogin;