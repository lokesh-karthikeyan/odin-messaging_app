import formatRelativeTime from '../../../../utils/timeHelper';
import styles from './MessageBubble.module.css';
import { usePage } from "@inertiajs/react";

const MessageBubble = ({ message }) => {
  const { authenticated } = usePage().props;
  const isCurrentUser = message.user?.id === authenticated?.user_id;
  const time = message.created_at
    ? formatRelativeTime(message.created_at)
    : null;

  return (
    <div
      className={styles.container}
    >
      <div className={`${styles.bubbleRow} ${isCurrentUser ? styles.currentUser : styles.otherUser}`}>
        <img
          src={message.user?.profile?.image_url}
          alt={message.user?.full_name}
          className={styles.avatar}
        />

        <div className={styles.bubble}>
          <div className={styles.body}>{message.body}</div>

          {message.image_urls && Array.isArray(message.image_urls) && message.image_urls.length > 0 && (
            <div className={styles.images}>
              {message.image_urls.map((url, idx) => (
                <img key={idx} src={url} alt="attachment" />
              ))}
            </div>
          )}
        </div>
      </div>
      <p className={`${styles.time} ${isCurrentUser ? styles.currentUser : styles.otherUser}`}>{time}</p>
    </div>
  );
};

export default MessageBubble;
