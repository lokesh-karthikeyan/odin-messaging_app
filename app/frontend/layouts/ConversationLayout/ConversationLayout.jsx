import { Link, usePage } from "@inertiajs/react";
import { RiUserSearchFill } from "react-icons/ri";
import { FaUsers } from "react-icons/fa";
import { BiSolidMessageSquareDetail } from "react-icons/bi";
import styles from './ConversationLayout.module.css';
import useRoutes from "../../hooks/useRoutes";

const ConversationLayout = ({ children }) => {
  const routes = useRoutes();
  const { url } = usePage();
  const { conversation } = usePage().props
  const conversationType = conversation?.conversation_type || '';

  const directConversationRoutes = [
    conversationType === 'direct' && conversation
      ? routes.conversation({ id: conversation.id })
      : null
  ].filter(Boolean);

  const groupConversationRoutes = [
    conversationType === 'group_chat' && conversation
      ? routes.conversation({ id: conversation.id })
      : null
  ].filter(Boolean);

  const friendsRoutes = [routes.conversationFriends()];
  const directMessageRoutes = [routes.conversationsDirect(), routes.root(), ...directConversationRoutes];
  const groupRoutes = [routes.groupConversation(), ...groupConversationRoutes];

  const isOnFriendsPage = friendsRoutes.some((r) => url.startsWith(r)) ? styles.active : '';
  const isOnDirectMessagePage = directMessageRoutes.includes(url) ? styles.active : '';
  const isOnGroupPage = groupRoutes.includes(url) ? styles.active : '';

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
