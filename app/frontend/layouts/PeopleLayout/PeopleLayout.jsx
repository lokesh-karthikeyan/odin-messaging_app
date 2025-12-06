import { Link, usePage } from '@inertiajs/react';
import { IoPersonAddSharp } from "react-icons/io5";
import { GiThreeFriends } from "react-icons/gi";
import { RiUserShared2Fill, RiUserReceived2Fill } from "react-icons/ri";
import useRoutes from '../../hooks/useRoutes';
import styles from './PeopleLayout.module.css';

const PeopleLayout = ({ children }) => {
  const routes = useRoutes();
  const { url } = usePage();
  const isOnAllPeoplePage = url.startsWith(routes.allPeople()) ? styles.active : '';
  const isOnFriendsPage = url.startsWith(routes.friends()) ? styles.active : '';
  const isOnSentRequestPage = url.startsWith(routes.sentRequests()) ? styles.active : '';
  const isOnReceivedRequestPage = url.startsWith(routes.receivedRequests()) ? styles.active : '';

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Link href={routes.allPeople()} className={isOnAllPeoplePage} data-tooltip='All People'>
          <IoPersonAddSharp />
        </Link>
        <Link href={routes.friends()} className={isOnFriendsPage} data-tooltip='Friends'>
          <GiThreeFriends />
        </Link>
        <Link href={routes.sentRequests()} className={isOnSentRequestPage} data-tooltip='Sent Requests'>
          <RiUserShared2Fill />
        </Link>
        <Link href={routes.receivedRequests()} className={isOnReceivedRequestPage} data-tooltip='Received Requests'>
          <RiUserReceived2Fill />
        </Link>
      </div>
      <div className={`${styles.main} custom-scroll-bar`}>{children}</div>
    </div>
  )
}

export default PeopleLayout
