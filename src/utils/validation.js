export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
};

export const validateSignUpForm = ({ email, password, repeatPassword }) => {
  const errors = {
    email: "",
    password: "",
    repeatPassword: "",
  };
  let isValid = true;

  if (!email.trim()) {
    errors.email = "Email is required";
    isValid = false;
  } else if (!isValidEmail(email)) {
    errors.email = "Please enter a valid email (e.g. name@example.com)";
    isValid = false;
  }

  if (!password) {
    errors.password = "Password is required";
    isValid = false;
  } else if (password.length < 6) {
    errors.password = "Password must be at least 6 characters";
    isValid = false;
  }

  if (!repeatPassword) {
    errors.repeatPassword = "Please repeat your password";
    isValid = false;
  } else if (password !== repeatPassword) {
    errors.repeatPassword = "Passwords do not match";
    isValid = false;
  }

  return { errors, isValid };
};