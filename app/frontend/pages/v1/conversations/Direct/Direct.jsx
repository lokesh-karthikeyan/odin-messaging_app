import { Link, usePage } from "@inertiajs/react";
import SignedInLayout from "../../../../layouts/SignedInLayout/SignedInLayout";
import ConversationLayout from "../../../../layouts/ConversationLayout/ConversationLayout";
import MessageCard from "../../../../components/v1/conversations/MessageCard/MessageCard";
import styles from "./Direct.module.css";
import useRoutes from "../../../../hooks/useRoutes";

const Direct = () => {
  const { conversations } = usePage().props;
  const routes = useRoutes()

  return (
    <div className={styles.container}>
      {conversations.length > 0 ? (
        conversations
        .filter((conv) => conv.last_message)
        .map((conv) => (
          <Link
            key={conv.id}
            href={routes.conversation({ id: conv.id })}
            className={styles.cardLink}
          >
            <MessageCard conversation={conv} />
          </Link>
        ))
      ) : (
        <h2 className={styles.noConversations}>No direct conversations yet 🫠</h2>
      )}
    </div>
  );
};

Direct.layout = (page) => (
  <SignedInLayout>
    <ConversationLayout>{page}</ConversationLayout>
  </SignedInLayout>
);

export default Direct;
