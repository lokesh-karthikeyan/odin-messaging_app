import styles from './GoogleSignIn.module.css';
import useRoutes from '../../../../hooks/useRoutes';

const GoogleSignIn = () => {
  const routes = useRoutes();

  const handleLogin = () => {
    window.location.href = routes.googleStart();
  }

  return (
    <div>
      <button type='button' className={styles.signInBtn} onClick={handleLogin}>Sign In with Google</button>
    </div>
  )
}

export default GoogleSignIn
