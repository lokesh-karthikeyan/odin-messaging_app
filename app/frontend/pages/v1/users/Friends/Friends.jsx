import { usePage } from "@inertiajs/react";
import PeopleLayout from "../../../../layouts/PeopleLayout/PeopleLayout";
import SignedInLayout from "../../../../layouts/SignedInLayout/SignedInLayout";
import PersonCard from "../../../../components/v1/users/PersonCard/PersonCard";
import styles from './Friends.module.css';

const Friends = () => {
  const { friends } = usePage().props
  const handleUnfriend = (id) => {
    console.log("Unfriend:", id);
    // TODO: trigger Inertia post or API call
  }

  return (
    <div className={styles.container}>
      {friends && friends.length > 0 ? (
        friends.map((friend) => (
          <PersonCard key={friend.id} person={friend}>
            <button onClick={() => handleUnfriend(friend.id)}>Unfriend</button>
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
