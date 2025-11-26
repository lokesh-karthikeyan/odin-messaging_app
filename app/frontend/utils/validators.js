const validateEmail = (val) => /\S+@\S+\.\S+/.test(val)

const validatePassword = (val) => /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(val)

const validateConfirmPassword = (password1, password2) => password1 === password2

export {
  validateEmail,
  validatePassword,
  validateConfirmPassword
}
