import { Link, usePage } from "@inertiajs/react";
import { RiUserSearchFill } from "react-icons/ri";
import { FaUsers } from "react-icons/fa";
import { BiSolidMessageSquareDetail } from "react-icons/bi";
import styles from './ConversationLayout.module.css';
import useRoutes from "../../hooks/useRoutes";

const ConversationLayout = ({ children }) => {
  const routes = useRoutes();
  const { url } = usePage();
  const isOnFriendsPage = url.startsWith(routes.conversationFriends()) ? styles.active : '';
  const isOnDirectMessagePage =
    url.startsWith(routes.conversationsDirect()) || url === routes.root()
      ? styles.active
      : ''
  const isOnGroupPage = url.startsWith(routes.groupConversation()) ? styles.active : '';

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Link href={routes.conversationFriends()} className={isOnFriendsPage} data-tooltip='Friends'>
          <RiUserSearchFill />
        </Link>
        <Link href={routes.conversationsDirect()} className={isOnDirectMessagePage} data-tooltip='DMs'>
          <BiSolidMessageSquareDetail />
        </Link>
        <Link href={routes.groupConversation()} className={isOnGroupPage} data-tooltip='Groups'>
          <FaUsers />
        </Link>
      </div>
      <div className={`${styles.main} custom-scroll-bar main`}>{children}</div>
    </div>
  )
}

export default ConversationLayout
