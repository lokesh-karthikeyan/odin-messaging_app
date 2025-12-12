import { useState } from "react";
import SignedInLayout from "../../../../layouts/SignedInLayout/SignedInLayout";
import ConversationLayout from "../../../../layouts/ConversationLayout/ConversationLayout";
import CreateGroupModal from "../../../../components/v1/conversations/CreateGroupModal/CreateGroupModal";
import styles from "./Group.module.css";
import { Link, usePage } from "@inertiajs/react";
import { MdAddBox } from "react-icons/md";
import useRoutes from "../../../../hooks/useRoutes";
import MessageCard from "../../../../components/v1/conversations/MessageCard/MessageCard";

const Group = () => {
  const { conversations, friends } = usePage().props;
  const [showModal, setShowModal] = useState(false);
  const routes = useRoutes();

  return (
    <div className={styles.container}>
      <div className={`${styles.groupList} groupList custom-scroll-bar`}>
        <button
          className={styles.createGroupBtn}
          onClick={() => setShowModal(true)}
          data-tooltip="Create Group"
        >
          <MdAddBox />
        </button>

        {conversations.map((conv) => {
          const participantNames = conv.users.map((u) => u.full_name).join(", ");

          return (
            <Link
              key={conv.id}
              className={styles.groupItem}
              data-tooltip={participantNames}
              href={routes.conversation({ id: conv.id })}
            >{conv.name}</Link>
          )
        })}
      </div>

      <CreateGroupModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        friends={friends}
      />

      <div className={styles.chatList}>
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
          <h2 className={styles.noConversations}>No group conversations yet 🫠</h2>
        )}
      </div>
    </div>
  );
};

Group.layout = (page) => (
  <SignedInLayout>
    <ConversationLayout>{page}</ConversationLayout>
  </SignedInLayout>
);

export default Group;
