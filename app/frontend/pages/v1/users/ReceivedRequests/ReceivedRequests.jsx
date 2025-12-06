import { router, usePage } from "@inertiajs/react";
import PeopleLayout from "../../../../layouts/PeopleLayout/PeopleLayout";
import SignedInLayout from "../../../../layouts/SignedInLayout/SignedInLayout";
import PersonCard from "../../../../components/v1/users/PersonCard/PersonCard";
import styles from './ReceivedRequests.module.css';
import { useState } from "react";
import useRoutes from "../../../../hooks/useRoutes";

const ReceivedRequests = () => {
  const { accounts: initialAccounts } = usePage().props;
  const routes = useRoutes();
  const [accounts, setAccounts] = useState(initialAccounts);
  const [acceptFailedIds, setAcceptFailedIds] = useState([]);
  const [rejectFailedIds, setRejectFailedIds] = useState([]);

  const handleAcceptRequest = (id) => {
    const url = routes.acceptRequest();
    const params = { id: id }
    const onSuccess = () => setAccounts((prev) => prev.filter((account) => account.id !== id));
    const onError = (errors) => {
      setAcceptFailedIds((prev) => [...prev, id]);
      console.error(errors);

      setTimeout(() => { setAcceptFailedIds((prev) => prev.filter((aFId) => aFId !== id)) }, 3000)
    }
    router.post(url, params, { onSuccess, onError, preserveUrl: true, preserveState: true })
  }

  const handleRejectRequest = (id) => {
    const url = routes.rejectRequest();
    const params = { id: id };
    const onSuccess = () => setAccounts((prev) => prev.filter((account) => account.id !== id));
    const onError = (errors) => {
      setRejectFailedIds((prev) => [...prev, id]);
      console.error(errors);

      setTimeout(() => { setRejectFailedIds((prev) => prev.filter((rFId) => rFId !== id)) }, 3000)
    }
    router.post(url, params, { onSuccess, onError, preserveUrl: true, preserveState: true })
  }

  const getAcceptedButtonState = (id) => {
    const failed = acceptFailedIds.includes(id);

    return {
      label: failed ? 'Accept Failed' : 'Accept',
      className: `${styles.accept} ${failed ? styles.failed : ""}`.trim(),
      disabled: failed
    };
  };

  const getRejectedButtonState = (id) => {
    const failed = rejectFailedIds.includes(id);

    return {
      label: failed ? 'Reject Failed' : 'Reject',
      className: `${styles.reject} ${failed ? styles.failed : ""}`.trim(),
      disabled: failed
    };
  };

  return (
    <div className={styles.container}>
      {accounts && accounts.length > 0 ? (
        accounts.map((account) => (
          <PersonCard key={account.id} person={account}>
            {(() => {
              const { label: acceptLabel, className: acceptClass, disabled: acceptDisabled } = getAcceptedButtonState(account.id);
              const { label: rejectLabel, className: rejectClass, disabled: rejectDisabled } = getRejectedButtonState(account.id);

              return (
                <>
                  <button
                    onClick={() => handleAcceptRequest(account.id)}
                    className={acceptClass}
                    disabled={acceptDisabled}
                  >
                    {acceptLabel}
                  </button>
                  <button
                    onClick={() => handleRejectRequest(account.id)}
                    className={rejectClass}
                    disabled={rejectDisabled}
                  >
                    {rejectLabel}
                  </button>
                </>
              )
            })()}
          </PersonCard>
        ))
      ) : (
        <h2 className={styles.noAccounts}>No Pending requests!</h2>
      )}
    </div>
  )
}

ReceivedRequests.layout = (page) => (
  <SignedInLayout>
    <PeopleLayout>{page}</PeopleLayout>
  </SignedInLayout>
)

export default ReceivedRequests
