import { Link } from "@inertiajs/react";
import { FaSignOutAlt } from "react-icons/fa";
import styles from './SettingsLayout.module.css';
import useRoutes from "../../hooks/useRoutes";

const SettingsLayout = ({ children }) => {
  const routes = useRoutes();

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Link href={routes.session()} className={styles.signOut} data-tooltip='Sign Out' method="delete" replace>
          <FaSignOutAlt />
        </Link>
      </div>
      <div className={`${styles.main} custom-scroll-bar`}>{children}</div>
    </div>
  )
}

export default SettingsLayout
