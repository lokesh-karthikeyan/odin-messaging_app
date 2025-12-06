import { usePage } from "@inertiajs/react";
import PeopleLayout from "../../../../layouts/PeopleLayout/PeopleLayout";
import SignedInLayout from "../../../../layouts/SignedInLayout/SignedInLayout";
import PersonCard from "../../../../components/v1/users/PersonCard/PersonCard";
import styles from './SentRequests.module.css';

const SentRequests = () => {
  const { accounts, requests } = usePage().props;

  const Button = ({ userId }) => {
    const request = requests.find((req) => req.receiver_id === userId);

    let label;
    let extraClass = "";

    if (!request) {
      label = "Add Friend";
    } else {
      switch (request.status) {
        case "pending":
          label = "Pending";
          break;
        case "accepted":
          label = "Accepted";
          break;
        case "rejected":
          label = (
            <>
              Rejected<br />
              Request in {request.can_request_in} day(s)
            </>
          );
          extraClass = styles.incorrect;
          break;
        default:
          label = "Unknown";
      }
    }

    return (
      <button disabled className={`${styles.inactive} ${extraClass}`}>
        {label}
      </button>
    );
  }

  return (
    <div className={styles.container}>
      {accounts && accounts.length > 0 ? (
        accounts.map((account) => (
          <PersonCard key={account.id} person={account}>
            <Button userId={account.id} />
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
