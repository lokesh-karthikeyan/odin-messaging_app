import { useState } from "react";
import { usePage } from "@inertiajs/react";
import SignedInLayout from "../../../../layouts/SignedInLayout/SignedInLayout";
import ConversationLayout from "../../../../layouts/ConversationLayout/ConversationLayout";
import styles from "./Show.module.css";
import MessageModal from "../../../../components/v1/messages/MessageModal";

const Show = () => {
  const { conversation } = usePage().props;
  const [isModalOpen, setIsModalOpen] = useState(true);

  return (
    <div className={styles.container}>
      <MessageModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        conversationId={conversation.id}
      />
    </div>
  );
};

Show.layout = (page) => (
  <SignedInLayout>
    <ConversationLayout>{page}</ConversationLayout>
  </SignedInLayout>
);

export default Show;
