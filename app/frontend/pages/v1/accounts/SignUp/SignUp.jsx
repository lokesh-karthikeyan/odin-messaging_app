import LoginLinks from '../../../../components/v1/accounts/LoginLinks/LoginLinks';
import SignUpForm from '../../../../components/v1/accounts/SignUpForm/SignUpForm';
import styles from './SignUp.module.css';

export default function SignUp() {

  return (
    <div className={styles.fullPageContainer}>
      <div className={styles.centerContainer}>
        <div>
          <LoginLinks />
        </div>
        <div className={styles.formContainer}>
          <SignUpForm />
        </div>
      </div>
    </div>
  );
}
