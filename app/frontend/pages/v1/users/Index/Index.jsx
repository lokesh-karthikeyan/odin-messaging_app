import { router, usePage } from "@inertiajs/react";
import PeopleLayout from "../../../../layouts/PeopleLayout/PeopleLayout";
import SignedInLayout from "../../../../layouts/SignedInLayout/SignedInLayout";
import PersonCard from "../../../../components/v1/users/PersonCard/PersonCard";
import styles from './Index.module.css';
import useRoutes from "../../../../hooks/useRoutes";
import { useState } from "react";

const Index = () => {
  const { users: initialUsers } = usePage().props;
  const routes = useRoutes();
  const [users, setUsers] = useState(initialUsers);
  const [failedIds, setFailedIds] = useState([]);

  const handleAddFriend = (id) => {
    const url = routes.addFriend();
    const params = { receiver_id: id }
    const onSuccess = () => setUsers((prev) => prev.filter((user) => user.id !== id));
    const onError = (errors) => {
      setFailedIds((prev) => [...prev, id]);
      console.error(errors);

      setTimeout(() => { setFailedIds((prev) => prev.filter((fId) => fId !== id)) }, 3000)
    }
    router.post(url, params, { onSuccess, onError, preserveState: true, preserveUrl: true })
  }

  const getAddFriendButtonState = (id) => {
    const failed = failedIds.includes(id);

    return {
      label: failed ? "Request Failed" : "Add Friend",
      className: failed ? styles.failed : "",
      disabled: failed,
    };
  };

  return (
    <div className={styles.container}>
      {users && users.length > 0 ? (
        users.map((user) => (
          <PersonCard key={user.id} person={user}>
            {(() => {
              const { label, className, disabled } = getAddFriendButtonState(user.id);
              return (
                <button
                  onClick={() => handleAddFriend(user.id)}
                  className={className}
                  disabled={disabled}
                >
                  {label}
                </button>
              );
            })()}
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
