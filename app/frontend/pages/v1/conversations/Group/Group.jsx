import { useState } from "react";
import SignedInLayout from "../../../../layouts/SignedInLayout/SignedInLayout";
import ConversationLayout from "../../../../layouts/ConversationLayout/ConversationLayout";
import CreateGroupModal from "../../../../components/v1/conversations/CreateGroupModal/CreateGroupModal";
import styles from "./Group.module.css";
import { Link, usePage } from "@inertiajs/react";
import { MdAddBox } from "react-icons/md";

const Group = () => {
  const { conversations, friends } = usePage().props;
  const [showModal, setShowModal] = useState(false);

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

        {conversations.map((conv) => (
          <Link key={conv.id} className={styles.groupItem}>{conv.name}</Link>
        ))}
      </div>

      <CreateGroupModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        friends={friends}
      />
    </div>
  );
};

Group.layout = (page) => (
  <SignedInLayout>
    <ConversationLayout>{page}</ConversationLayout>
  </SignedInLayout>
);

export default Group;
