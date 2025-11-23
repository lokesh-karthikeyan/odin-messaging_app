import { usePage } from '@inertiajs/react';
import LoginLinks from '../../../../components/v1/accounts/LoginLinks/LoginLinks';
import SignInForm from '../../../../components/v1/accounts/SignInForm/SignInForm';
import styles from './SignIn.module.css';

export default function SignIn() {

  return (
    <div className={styles.fullPageContainer}>
      <div className={styles.centerContainer}>
        <div>
          <LoginLinks />
        </div>
        <div className={styles.formContainer}>
          <SignInForm />
        </div>
      </div>
    </div>
  );
}
