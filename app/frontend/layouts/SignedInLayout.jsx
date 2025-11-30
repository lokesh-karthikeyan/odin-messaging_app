import { Link, usePage } from '@inertiajs/react';
import { HiMiniUsers, HiMiniChatBubbleLeftRight, HiMiniCog } from 'react-icons/hi2';
import useRoutes from '../hooks/useRoutes';
import styles from './SignedInLayout.module.css';

const SignedInLayout = ({ children }) => {
  const routes = useRoutes();
  const { url } = usePage();
  const isOnPeoplePage = ''
  const isOnConversationsPage = url.startsWith(routes.conversationsDirect()) ? styles.active : ''
  const isOnSettingsPage = ''

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Link href="#" className={isOnPeoplePage} data-tooltip='People'>
          <HiMiniUsers />
        </Link>
        <Link href={routes.conversationsDirect()} className={isOnConversationsPage} data-tooltip='Conversations'>
          <HiMiniChatBubbleLeftRight />
        </Link>
        <Link href="#" className={isOnSettingsPage} data-tooltip='Settings'>
          <HiMiniCog />
        </Link>
      </div>
      <div className={styles.main}>{children}</div>
    </div>
  )
}

export default SignedInLayout
