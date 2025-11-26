import { useForm } from "@inertiajs/react";
import Field from "../Field/Field";
import styles from './SignInForm.module.css';
import useRoutes from "../../../../hooks/useRoutes";
import FormErrors from "../FormErrors/FormErrors";
import { validateEmail, validatePassword } from "../../../../utils/validators";
import GoogleSignIn from '../GoogleSignIn/GoogleSignIn';

const SignInForm = () => {
  const routes = useRoutes();
  const { data, setData, post, errors } = useForm({
    email_address: '',
    password: ''
  })
  const handleFormSubmit = (event) => {
    event.preventDefault();

    const isEmailValid = validateEmail(data.email_address);
    const isPasswordValid = validatePassword(data.password);

    if (!isEmailValid || !isPasswordValid) return;

    post(routes.session());
  }

  return (
    <>
      <form onSubmit={handleFormSubmit} className={styles.form}>
        <Field label='Email Address:' name='email_address' type='email'
          placeholder='john@example.com' value={data.email_address} setData={setData}
          validate={validateEmail} patternMessage='Email Address should be in the format of "john@example.com"'
        />

        <Field label='Password:' name='password' type='password'
          placeholder='*******' value={data.password} setData={setData}
          validate={validatePassword}
          patternMessage='Password must be at least 8 characters, with atlest one uppercase, one number, and one symbol'
        />

        <FormErrors errors={errors} />

        <div>
          <button type='submit' className={styles.submitBtn}>Sign In</button>
        </div>
      </form>

      <div className={styles.separator}>
        <span className={styles.separatorText}>OR</span>
      </div>

      <GoogleSignIn />
    </>
  )
}

export default SignInForm
