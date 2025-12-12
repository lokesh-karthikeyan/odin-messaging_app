import { Link, usePage } from '@inertiajs/react';
import { HiMiniUsers, HiMiniChatBubbleLeftRight, HiMiniCog } from 'react-icons/hi2';
import useRoutes from '../../hooks/useRoutes';
import styles from './SignedInLayout.module.css';

const SignedInLayout = ({ children }) => {
  const routes = useRoutes();
  const { url } = usePage();
  const { conversation } = usePage().props;
  const peopleTabRoutes = [ routes.allPeople(), routes.friends(), routes.sentRequests(), routes.receivedRequests() ];
  const conversationTabRoutes = [
    routes.root(), routes.conversationFriends(), routes.conversationsDirect(),
    routes.groupConversation(), conversation ? routes.conversation({ id: conversation.id }) : null
  ].filter(Boolean);
  const settingsTabRoutes = [ routes.profileSettings() ]
  const isOnPeoplePage = peopleTabRoutes.includes(url) ? styles.active : ''
  const isOnConversationsPage = conversationTabRoutes.includes(url) ? styles.active : ''
  const isOnSettingsPage = settingsTabRoutes.includes(url) ? styles.active : '';

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Link href={routes.allPeople()} className={isOnPeoplePage} data-tooltip='People'>
          <HiMiniUsers />
        </Link>
        <Link href={routes.conversationsDirect()} className={isOnConversationsPage} data-tooltip='Conversations'>
          <HiMiniChatBubbleLeftRight />
        </Link>
        <Link href={routes.profileSettings()} className={isOnSettingsPage} data-tooltip='Settings'>
          <HiMiniCog />
        </Link>
      </div>
      <div className={styles.main}>{children}</div>
    </div>
  )
}

export default SignedInLayout
