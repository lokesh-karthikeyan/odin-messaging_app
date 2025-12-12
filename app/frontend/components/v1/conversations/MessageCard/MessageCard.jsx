import formatRelativeTime from '../../../../utils/timeHelper';
import styles from './MessageCard.module.css';
import { usePage } from "@inertiajs/react";

const MessageCard = ({ conversation, children }) => {
  const { authenticated } = usePage().props;
  const friendlyTime = conversation.last_message_time
    ? formatRelativeTime(conversation.last_message_time)
    : null;

  const isGroup = conversation.conversation_type === "group_chat";
  const title = isGroup
    ? conversation.name
    : conversation.other_user?.full_name;

  const imageUrl = isGroup
    ? conversation.group_image_url
    : conversation.other_user?.profile?.image_url;

  let lastMessageText = null;
  if (conversation.last_message) {
    if (conversation.last_message_sender_id === authenticated.user_id) {
      lastMessageText = `You: ${conversation.last_message}`;
    } else {
      lastMessageText = conversation.last_message;
    }
  }

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        {imageUrl && <img src={imageUrl} alt={title} />}
      </div>
      <div className={styles.infoContainer}>
        <h2>{title}</h2>
        <div className={styles.lastMessageInfo}>
          {lastMessageText && (
            <p className={styles.lastMessage}>{lastMessageText}</p>
          )}
          {friendlyTime && (
            <span className={styles.time}>{friendlyTime}</span>
          )}
        </div>
      </div>
      <div className={styles.btnContainer}>
        {children}
      </div>
    </div>
  );
};

export default MessageCard;
