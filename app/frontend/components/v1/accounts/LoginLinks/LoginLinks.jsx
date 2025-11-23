import { Link, usePage } from "@inertiajs/react";
import useRoutes from "../../../../hooks/useRoutes";
import styles from './LoginLinks.module.css';

const LoginLinks = () => {
  const routes = useRoutes();
  const { url } = usePage();
  const isOnNewSessionPage = url.startsWith(routes.signIn()) ? styles.active : '';
  const isOnRegistrationPage = url.startsWith(routes.signUp()) ? styles.active : '';

  return (
    <div className={styles.btnContainer}>
      <Link href={routes.signIn()} className={isOnNewSessionPage}>Sign In</Link>
      <Link href={routes.signUp()} className={isOnRegistrationPage}>Sign Up</Link>
    </div>
  )
}

export default LoginLinks
