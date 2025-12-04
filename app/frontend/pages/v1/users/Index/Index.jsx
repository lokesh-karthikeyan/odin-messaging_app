import { usePage } from "@inertiajs/react";
import PeopleLayout from "../../../../layouts/PeopleLayout/PeopleLayout";
import SignedInLayout from "../../../../layouts/SignedInLayout/SignedInLayout";
import PersonCard from "../../../../components/v1/users/PersonCard/PersonCard";
import styles from './Index.module.css';

const Index = () => {
  const { users } = usePage().props;

  const handleAddFriend = (id) => {
    console.log("Add friend:", id);
    // TODO: trigger Inertia post or API call
  };

  return (
    <div className={styles.container}>
      {users && users.length > 0 ? (
        users.map((user) => (
          <PersonCard key={user.id} person={user}>
            <button onClick={() => handleAddFriend(user.id)}>Add Friend</button>
          </PersonCard>
        ))
      ) : (
        <h2 className={styles.noAccounts}>No accounts to display!</h2>
      )}
    </div>
  );
};

Index.layout = (page) => (
  <SignedInLayout>
    <PeopleLayout>{page}</PeopleLayout>
  </SignedInLayout>
)

export default Index
