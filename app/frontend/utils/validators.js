const validateEmail = (val) => /\S+@\S+\.\S+/.test(val)

const validatePassword = (val) => /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(val)

const validateConfirmPassword = (password1, password2) => password1 === password2

const validateName = (val) => val.length >= 2

const validateBio = (val) => val.length <= 300;

const validateFile = (file) => {
  if (!file) return false;
  const isImage = file.type.startsWith("image/");
  const isSmallEnough = file.size <= 5 * 1024 * 1024;
  return isImage && isSmallEnough;
};

export {
  validateName,
  validateEmail,
  validatePassword,
  validateConfirmPassword,
  validateFile,
  validateBio
}
