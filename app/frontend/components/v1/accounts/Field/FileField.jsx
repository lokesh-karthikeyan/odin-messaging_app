import { useState } from "react";
import styles from "./Field.module.css";

const FileField = ({
  label,
  name,
  accept,
  setData,
  validate,
  patternMessage
}) => {
  const [fileName, setFileName] = useState("");
  const [isValid, setIsValid] = useState(true);

  const handleChange = (event) => {
    const file = event.target.files[0];
    setData(name, file);

    if (file) {
      setFileName(file.name);
      const valid = validate ? validate(file) : true;
      setIsValid(valid);
    } else {
      setFileName("");
      setIsValid(true);
    }
  };

  let borderClass = styles.inactive;
  if (fileName.length > 0) {
    borderClass = isValid ? styles.correct : styles.incorrect;
  }

  return (
    <div className={styles.inputContainer}>
      <label htmlFor={name}>{label}</label>
      <input
        type="file"
        name={name}
        id={name}
        accept={accept}
        onChange={handleChange}
        className={`${styles.inputField} ${borderClass}`}
      />
      {fileName && <p className={styles.fileName}>{fileName}</p>}
      {!isValid && fileName.length > 0 && (
        <p className={styles.validationError}>
          <small>
            {patternMessage || `${label} is not in the correct format`}
          </small>
        </p>
      )}
    </div>
  );
};

export default FileField;
