const ValidateSignup = ({ firstName, lastName, email, password, terms }) => {
  if (!firstName || !lastName || !email || !password) {
    return { valid: false, message: "All fields are required" };
  }

  if (!email.includes("@")) {
    return { valid: false, message: "Enter a valid email" };
  }

  if (password.length < 6) {
    return { valid: false, message: "Password must be at least 6 characters" };
  }

  if (!terms) {
    return { valid: false, message: "You must accept the terms" };
  }

  return { valid: true };
};
export default ValidateSignup;