import { useForm } from "@inertiajs/react";
import Field from "../Field/Field";
import styles from './SignInForm.module.css';
import useRoutes from "../../../../hooks/useRoutes";
import FormErrors from "../FormErrors/FormErrors";


const SignInForm = () => {
  const routes = useRoutes();
  const { data, setData, post, errors } = useForm({
    email_address: '',
    password: ''
  })
  const handleFormSubmit = (event) => {
    event.preventDefault();
    post(routes.session());
  }

  return (
    <>
      <form onSubmit={handleFormSubmit} className={styles.form}>
        <Field label='Email Address:' name='email_address' type='email'
          placeholder='john@example.com' value={data.email_address} setData={setData}
          validate={(val) => /\S+@\S+\.\S+/.test(val)} patternMessage='Email Address should be in the format of "john@example.com"'
        />

        <Field label='Password:' name='password' type='password'
          placeholder='*******' value={data.password} setData={setData}
          validate={(val) =>
            /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(val)
          }
          patternMessage='Password must be at least 8 characters, with atlest one uppercase, one number, and one symbol'
        />

        <FormErrors errors={errors} />

        <div>
          <button type='submit' className={styles.submitBtn}>Sign In</button>
        </div>
      </form>
    </>
  )
}

export default SignInForm
