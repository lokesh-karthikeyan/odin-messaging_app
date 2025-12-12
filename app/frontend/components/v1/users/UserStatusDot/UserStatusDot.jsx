import styles from './UserStatusDot.module.css';

const UserStatusDot = ({ online }) => {
  const dotClass = online ? `${styles.active} ${styles.dot}` : styles.dot;
  return (
    <span className={dotClass} />
  );
}

export default UserStatusDot;
