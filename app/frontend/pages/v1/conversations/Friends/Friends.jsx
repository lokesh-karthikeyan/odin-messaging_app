import { Link, usePage } from "@inertiajs/react";
import SignedInLayout from "../../../../layouts/SignedInLayout/SignedInLayout";
import PersonCard from "../../../../components/v1/users/PersonCard/PersonCard";
import styles from './Friends.module.css';
import useRoutes from "../../../../hooks/useRoutes";
import ConversationLayout from "../../../../layouts/ConversationLayout/ConversationLayout";
import { IoSend } from "react-icons/io5";
import UserStatusDot from "../../../../components/v1/users/UserStatusDot/UserStatusDot";
import usePresenceChannel from "../../../../hooks/usePresenceChannel";

const Friends = () => {
  const { friends } = usePage().props;
  const routes = useRoutes();
  const isOnline = (id) => usePresenceChannel(id);

  return (
    <div className={styles.container}>
      {friends && friends.length > 0 ? (
        friends.map((friend) => (
          <PersonCard key={friend.id} person={friend}>
            <UserStatusDot online={isOnline(friend.id)} />
            <Link
              href={routes.createDirectChat()}
              className={styles.messageButton}
              method="post"
              data={{ friend_id: friend.id }}
              as="button"
            ><IoSend /></Link>
          </PersonCard>
        ))
      ) : (
        <h2 className={styles.noFriends}>You do not have any friends 🫠</h2>
      )}
    </div>
  )
}

Friends.layout = (page) => (
  <SignedInLayout>
    <ConversationLayout>{page}</ConversationLayout>
  </SignedInLayout>
)

export default Friends
