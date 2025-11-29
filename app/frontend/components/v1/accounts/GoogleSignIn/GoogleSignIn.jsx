import styles from './GoogleSignIn.module.css';
import { userManager } from '../../../../services/authService';

const GoogleSignIn = () => {
  const handleLogin = () => {
    userManager.signinRedirect();
  }

  return (
    <div>
      <button type='button' className={styles.signInBtn} onClick={handleLogin}>Sign In with Google</button>
    </div>
  )
}

export default GoogleSignIn
