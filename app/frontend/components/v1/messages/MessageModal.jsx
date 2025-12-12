import Modal from "react-modal";
import styles from "./MessageModal.module.css";
import { useForm, usePage } from "@inertiajs/react";
import useRoutes from "../../../hooks/useRoutes";
import { useState } from "react";
import useConversationChannel from "../../../hooks/useConversationChannel";
import { IoMdAttach } from "react-icons/io";
import MessageBubble from "../conversations/MessageBubble/MessageBubble";

Modal.setAppElement('#app');

const MessageModal = ({ isOpen, onClose, conversationId }) => {
  const routes = useRoutes();
  const { conversation, messages: initalMessages } = usePage().props;
  const { data, setData, post, processing, errors, reset } = useForm({
    body: '',
    images: []
  });
  const [messages, setMessages] = useState(initalMessages);

  const handleFileUpload = (e) => {
    const newFiles = Array.from(e.target.files);
    setData("images", [...data.images, ...newFiles]);
  }

  const handleClose = () => {
    onClose();
    window.history.back();
  };

  useConversationChannel(conversationId, (msg) => {
    setMessages((prev) => [...prev, msg]);
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    const url = routes.conversationMessages({ conversation_id: conversationId });

    post(url, {
      forceFormData: true,
      preserveUrl: true,
      onSuccess: () => {
        reset();
      },
      onError: (errors) => {
        console.error("Form submission error:", errors);
      },
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={handleClose}
      contentLabel="Send Message"
      className={styles.modal}
      overlayClassName={styles.overlay}
    >
      <div className={styles.modalHeader}>
        <button
          type="button"
          className={styles.closeBtn}
          onClick={handleClose}
          aria-label="Close"
        >
          🡐
        </button>

        <h3 className={styles.title}>
          {conversation.conversation_type === "direct"
            ? conversation.other_user?.full_name
            : conversation.display_name}
        </h3>
      </div>

      <div className={`${styles.messages} custom-scroll-bar`}>
        {messages.map((m) => (
          <MessageBubble key={m.id} message={m} />
        ))}
      </div>

      {data.images && data.images.length > 0 && (
        <div className={styles.previewContainer}>
          {data.images.map((file, i) => (
            <span key={i} className={styles.previewItem}>{file.name}</span>
          ))}
        </div>
      )}

      {Object.values(errors).length > 0 && (
        <div className={styles.formErrors}>
          {Object.values(errors).map((err, i) => (
            <p key={i}>{err}</p>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.form}>
        <textarea
          name="body"
          placeholder="Type your message..."
          value={data.body}
          onChange={(e) => setData("body", e.target.value)}
          className={`${styles.textarea} custom-scroll-bar`}
        />

        <input
          type="file"
          id="fileUpload"
          name="images"
          multiple
          onChange={handleFileUpload}
          className={styles.fileInputHidden}
        />

        <label htmlFor="fileUpload" className={styles.attachBtn}>
          <IoMdAttach />
        </label>

        <button
          type="submit"
          disabled={processing}
          className={styles.submitBtn}
        >
          {processing ? "Sending..." : "Send"}
        </button>
      </form>
    </Modal>
  );
};

export default MessageModal;
