import { router, usePage } from "@inertiajs/react";
import PeopleLayout from "../../../../layouts/PeopleLayout/PeopleLayout";
import SignedInLayout from "../../../../layouts/SignedInLayout/SignedInLayout";
import PersonCard from "../../../../components/v1/users/PersonCard/PersonCard";
import styles from './Friends.module.css';
import { useState } from "react";
import useRoutes from "../../../../hooks/useRoutes";
import UserStatusDot from "../../../../components/v1/users/UserStatusDot/UserStatusDot";
import usePresenceChannel from "../../../../hooks/usePresenceChannel";

const Friends = () => {
  const { friends: initialFriends } = usePage().props;
  const routes = useRoutes();
  const [friends, setFriends] = useState(initialFriends);
  const [failedIds, setFailedIds] = useState([]);
  const isOnline = (id) => usePresenceChannel(id);

  const handleUnfriend = (id) => {
    const url = routes.unfriend({ id });
    const onSuccess = () => setFriends((prev) => prev.filter((user) => user.id !== id));
    const onError = (errors) => {
      setFailedIds((prev) => [...prev, id]);
      console.error(errors);

      setTimeout(() => { setFailedIds((prev) => prev.filter((fId) => fId !== id)) }, 3000)
    }
    router.delete(url, { onSuccess, onError, preserveState: true, preserveUrl: true })
  }

  const getUnfriendButtonState = (id) => {
    const failed = failedIds.includes(id);

    return {
      label: failed ? "Request Failed" : "Unfriend",
      className: failed ? styles.failed : "",
      disabled: failed,
    };
  };

  return (
    <div className={styles.container}>
      {friends && friends.length > 0 ? (
        friends.map((friend) => (
          <PersonCard key={friend.id} person={friend}>
            {(() => {
              const { label, className, disabled } = getUnfriendButtonState(friend.id);
              return (
                <>
                  <UserStatusDot online={isOnline(friend.id)} />
                  <button
                    onClick={() => handleUnfriend(friend.id)}
                    className={className}
                    disabled={disabled}
                  >
                    {label}
                  </button>
                </>
              );
            })()}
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
    <PeopleLayout>{page}</PeopleLayout>
  </SignedInLayout>
)

export default Friends
