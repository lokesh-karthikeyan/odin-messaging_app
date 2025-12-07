import { useForm, usePage } from "@inertiajs/react";
import SignedInLayout from "../../../../layouts/SignedInLayout/SignedInLayout";
import useRoutes from "../../../../hooks/useRoutes";
import { useEffect, useState } from "react";
import styles from './Edit.module.css';
import FormErrors from "../../../../components/v1/accounts/FormErrors/FormErrors";
import SettingsLayout from "../../../../layouts/SettingsLayout/SettingsLayout";
import { validateName, validateFile, validateBio } from "../../../../utils/validators";
import Field from "../../../../components/v1/accounts/Field/Field";
import FileField from "../../../../components/v1/accounts/Field/FileField";

const Edit = () => {
  const routes = useRoutes();
  const { user } = usePage().props;
  const { data, setData, post, errors } = useForm({
    full_name: user.full_name || '',
    profile_picture: null,
    bio: user.profile.bio || '',
  });
  const [preview, setPreview] = useState(user.profile.image_url);
  const [status, setStatus] = useState("idle");

  const handleFormSubmit = (event) => {
    event.preventDefault();
    if (!data.full_name.trim()) return;

    const unchanged =
      data.full_name === user.full_name &&
      data.bio === user.profile.bio &&
      !data.profile_picture;

    if (unchanged) return;

    post(routes.profileUpdate(), {
      forceFormData: true, preserveUrl: true, preserveState: true,
      onSuccess: () => setStatus("success"), onError: () => setStatus("error"),
    });
  };

  useEffect(() => {
    if (status === "success" || status === "error") {
      const timer = setTimeout(() => setStatus("idle"), 3000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  const handleFileChange = (file) => {
    setData("profile_picture", file);
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setPreview(previewUrl);
    } else {
      setPreview(user.profile.image_url);
    }
  };

  useEffect(() => {
    return () => {
      if (preview && preview !== user.profile.image_url) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview, user.profile.image_url]);

  const buttonClass = `${styles.submitBtn} ${status === "success" ? styles.success : status === "error" ? styles.failure : ""
    }`;

  const buttonText =
    status === "success"
      ? "Saved!"
      : status === "error"
        ? "Failed to Save"
        : "Save Changes";


  return (
    <div className={styles.container}>
      <form onSubmit={handleFormSubmit} className={styles.editInfoContainer}>
        <Field
          label="Full Name:"
          name="full_name"
          type="text"
          placeholder="John Doe"
          value={data.full_name}
          setData={setData}
          validate={validateName}
          patternMessage="Name should be more than one letter"
        />

        <Field
          label="Bio:"
          name="bio"
          type="text"
          placeholder="Tell us about yourself..."
          value={data.bio}
          setData={setData}
          validate={validateBio}
          patternMessage="Bio should be less than 300 characters"
        />

        <FileField
          label="Profile Picture:"
          name="profile_picture"
          accept="image/*"
          setData={(name, file) => {
            handleFileChange(file);
          }}
          validate={validateFile}
          patternMessage="Only image files under 5MB are allowed"
        />

        {preview && (
          <div className={styles.preview}>
            <p>Preview:</p>
            <img src={preview} alt="Profile preview" className={styles.previewImage} />
          </div>
        )}

        <FormErrors errors={errors} />

        <div className={styles.btnContainer}>
          <button type="submit" className={buttonClass}>
            {buttonText}
          </button>
        </div>
      </form >
    </div >
  );
};

Edit.layout = (page) => (
  <SignedInLayout>
    <SettingsLayout>{page}</SettingsLayout>
  </SignedInLayout>
);

export default Edit;
