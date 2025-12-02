import styles from './PersonCard.module.css';

const PersonCard = ({ person, children }) => {
  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img src={person.profile.image_url} alt={person.full_name} />
      </div>
      <div className={styles.infoContainer}>
        <h2>{person.full_name}</h2>
        <p><small>{person.profile.bio}</small></p>
      </div>
      <div className={styles.btnContainer}>
        {children}
      </div>
    </div>
  )
}

export default PersonCard
