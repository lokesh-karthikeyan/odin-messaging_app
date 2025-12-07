import Modal from "react-modal";
import styles from "./CreateGroupModal.module.css";
import { useForm } from "@inertiajs/react";
import Field from "../../accounts/Field/Field";
import MultiSelect from "../MultiSelect/MultiSelect";
import { validateName } from "../../../../utils/validators";
import useRoutes from "../../../../hooks/useRoutes";

Modal.setAppElement("#app");

const CreateGroupModal = ({ isOpen, onClose, friends = [] }) => {
  const { data, setData, post, processing, errors, reset } = useForm({
    name: "",
    participants: [],
  });
  const routes = useRoutes();

  const handleSubmit = (event) => {
    event.preventDefault();
    const url = routes.createGroupChat();

    post(url, {
      onSuccess: () => {
        reset();
        onClose();
      },
      preserveUrl: true,
      preserveState: true
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      contentLabel="Create Group"
      className={styles.modal}
      overlayClassName={styles.overlay}
    >
      <button
        type="button"
        className={styles.closeBtn}
        onClick={onClose}
        aria-label="Close"
      >
        ×
      </button>

      <h3 className={styles.title}>Create New Group</h3>
      <form onSubmit={handleSubmit} className={styles.form}>
        <Field
          label="Group Name"
          name="name"
          type="text"
          placeholder="Enter group name"
          value={data.name}
          setData={setData}
          validate={validateName}
          patternMessage="Name should be more than one letter"
        />
        {errors.name && <p className={styles.error}>{errors.name}</p>}

        <MultiSelect
          label="Participants"
          name="participants"
          options={friends.map((f) => ({ value: f.id, label: f.full_name }))}
          value={data.participants}
          setData={setData}
        />
        {errors.participants && (
          <p className={styles.error}>{errors.participants}</p>
        )}

        <div className={styles.actions}>
          <button type="submit" disabled={processing} className={styles.submitBtn}>
            {processing ? "Creating..." : "Create"}
          </button>
          <button type="button" onClick={onClose} className={styles.cancelBtn}>
            Cancel
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateGroupModal;
