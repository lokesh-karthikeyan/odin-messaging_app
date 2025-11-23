import styles from './FormErrors.module.css';

const FormErrors = ({ errors }) => {
  if (!errors || Object.keys(errors).length === 0) return null;

  return (
    <div className={styles.errorListContainer}>
      <ul className={styles.errorList}>
        {Object.entries(errors).map(([field, message]) => (
          <li className={styles.errorItem} key={field}>{message}</li>
        ))}
      </ul>
    </div>
  )
}

export default FormErrors
