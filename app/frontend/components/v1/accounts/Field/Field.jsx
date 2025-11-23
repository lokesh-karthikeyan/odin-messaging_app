import styles from './Field.module.css';

const Field = ({ label, name, type, placeholder, value, setData, validate, patternMessage }) => {
  const isValid = validate ? validate(value) : true;
  let borderClass = styles.inactive;

  if (value.length > 0) {
    borderClass = isValid ? styles.correct : styles.incorrect;
  }

  return (
    <div className={styles.inputContainer}>
      <label htmlFor={name}>{label}</label>
      <input type={type} name={name}
        value={value} onChange={(event) => setData(name, event.target.value)}
        id={name} placeholder={placeholder}
        className={`${styles.inputField} ${borderClass}`}
      />
      {!isValid && value.length > 0 && (
        <p className={styles.validationError}>
          <small>
            {patternMessage || `${label} is not in the correct format`}
          </small>
        </p>
      )}
    </div>
  )
}

export default Field
