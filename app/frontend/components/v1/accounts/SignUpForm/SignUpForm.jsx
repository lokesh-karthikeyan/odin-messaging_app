import { useForm } from "@inertiajs/react";
import Field from "../Field/Field";
import styles from './SignUpForm.module.css';
import useRoutes from "../../../../hooks/useRoutes";
import FormErrors from "../FormErrors/FormErrors";
import { validateName, validateEmail, validatePassword, validateConfirmPassword } from "../../../../utils/validators";
import GoogleSignIn from "../GoogleSignIn/GoogleSignIn";

const SignUpForm = () => {
  const routes = useRoutes();
  const { data, setData, post, errors } = useForm({
    full_name: '',
    email_address: '',
    password: '',
    password_confirmation: ''
  })
  const handleFormSubmit = (event) => {
    event.preventDefault();

    const isNameValid = validateName(data.full_name);
    const isEmailValid = validateEmail(data.email_address);
    const isPasswordValid = validatePassword(data.password);
    const isConfirmPasswordValid = validateConfirmPassword(data.password, data.password_confirmation)

    if (!isNameValid || !isEmailValid || !isPasswordValid || !isConfirmPasswordValid) return;

    post(routes.accounts());
  }

  return (
    <>
      <form onSubmit={handleFormSubmit} className={styles.form}>
        <Field label='Full Name:' name='full_name' type='text'
          placeholder='John Doe' value={data.full_name} setData={setData}
          validate={validateName} patternMessage='Name should me more than one letter'
        />

        <Field label='Email Address:' name='email_address' type='email'
          placeholder='john@example.com' value={data.email_address} setData={setData}
          validate={validateEmail} patternMessage='Email Address should be in the format of "john@example.com"'
        />

        <Field label='Password:' name='password' type='password'
          placeholder='*******' value={data.password} setData={setData}
          validate={validatePassword}
          patternMessage='Password must be at least 8 characters, with atlest one uppercase, one number, and one symbol'
        />

        <Field label='Confirm Password:' name='password_confirmation' type='password'
          placeholder='*******' value={data.password_confirmation} setData={setData}
          validate={(val) => validateConfirmPassword(data.password, val)}
          patternMessage='Password does not match'
        />

        <FormErrors errors={errors} />

        <div>
          <button type='submit' className={styles.submitBtn}>Sign Up</button>
        </div>
      </form>

      <div className={styles.separator}>
        <span className={styles.separatorText}>OR</span>
      </div>

      <GoogleSignIn />
    </>
  )
}

export default SignUpForm
