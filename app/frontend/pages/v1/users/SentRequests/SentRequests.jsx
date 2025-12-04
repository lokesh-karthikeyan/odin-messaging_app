import { usePage } from "@inertiajs/react";
import PeopleLayout from "../../../../layouts/PeopleLayout/PeopleLayout";
import SignedInLayout from "../../../../layouts/SignedInLayout/SignedInLayout";
import PersonCard from "../../../../components/v1/users/PersonCard/PersonCard";
import styles from './SentRequests.module.css';

const SentRequests = () => {
  const { accounts } = usePage().props

  return (
    <div className={styles.container}>
      {accounts && accounts.length > 0 ? (
        accounts.map((account) => (
          <PersonCard key={account.id} person={account}>
            <button>Pending</button>
          </PersonCard>
        ))
      ) : (
        <h2 className={styles.noAccounts}>There are no sent requests!</h2>
      )}
    </div>
  )
}

SentRequests.layout = (page) => (
  <SignedInLayout>
    <PeopleLayout>{page}</PeopleLayout>
  </SignedInLayout>
)

export default SentRequests
