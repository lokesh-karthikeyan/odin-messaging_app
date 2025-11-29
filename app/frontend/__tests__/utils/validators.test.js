import { validateEmail, validatePassword, validateConfirmPassword, validateName } from "../../utils/validators";

describe('validateEmail', () => {
  it('returns true for valid emails', () => {
    expect(validateEmail('john@example.com')).toBe(true)
    expect(validateEmail('user.name+tag@domain.co')).toBe(true)
  })

  it('returns false for invalid emails', () => {
    expect(validateEmail('test')).toBe(false)
    expect(validateEmail('test@')).toBe(false)
    expect(validateEmail('test@example')).toBe(false)
  })
})

describe('validatePassword', () => {
  it('returns true for valid passwords', () => {
    expect(validatePassword('Password@12')).toBe(true);
    expect(validatePassword('pASSWORD@12')).toBe(true);
  })

  it('returns false for invalid passwords', () => {
    expect(validatePassword('')).toBe(false);
    expect(validatePassword('12345678')).toBe(false);
    expect(validatePassword('1234@aB')).toBe(false);
  })
})

describe('validateConfirmPassword', () => {
  it('returns true when two passwords match', () => {
    expect(validateConfirmPassword('12345678@Abc', '12345678@Abc')).toBe(true);
  })

  it('returns false when two passwords does not match', () => {
    expect(validateConfirmPassword('12345678@ABc', '12345678@Abc')).toBe(false);
  })
})

describe('validateName', () => {
  it('returns true when the name is more than 2 letters', () => {
    expect(validateName('John')).toBe(true);
  })

  it('returns false when the name is less than 2 letters', () => {
    expect(validateName('J')).toBe(false);
  })
})
