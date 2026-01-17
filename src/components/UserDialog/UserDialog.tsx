import * as Dialog from '@radix-ui/react-dialog';
import styles from './UserDialog.module.css';
import { useEffect, useState } from 'react';
import { AVATAR_IDS, useImageRepository, useUserRepository } from '../../repositories';
import { TextField } from '../shared/TextField';
import { NumberField } from '../shared/NumberField';
import { PrimaryButton } from '../shared/PrimaryButton';
import { ErrorText } from './ErrorText';
import { AvatarSelector } from './AvatarSelector';

const validateUserForm = (
  firstName: string,
  lastName: string
): { firstName?: string; lastName?: string } | null => {
  const errors: { firstName?: string; lastName?: string } = {};
  if (!firstName) {
    errors.firstName = 'Please enter a value';
  }
  if (!lastName) {
    errors.lastName = 'Please enter a value';
  }

  return Object.keys(errors).length > 0 ? errors : null;
}

interface UserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUserCreated(): void;
}

export function UserDialog({ open, onOpenChange, onUserCreated }: UserDialogProps) {
  const imageRepository = useImageRepository();
  const userRepository = useUserRepository();

  const [avatars, setAvatars] = useState<{ id: string; url: string }[]>([]);
  const [selectedAvatarId, setSelectedAvatarId] = useState<string>('placeholder-dp.png');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [age, setAge] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string>();
  const [fieldErrors, setFieldErrors] = useState<{ firstName?: string; lastName?: string }>({});

  useEffect(() => {
    const getAllImages = async () => {
      const results = await Promise.all(
        AVATAR_IDS.map(async (id) => ({
          id,
          url: await imageRepository.get(`${id}.jpg`)
        }))
      );

      setAvatars(results);
    };

    getAllImages();
  }, [imageRepository]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimedFirstName = firstName.trim();
    const trimedLastName = lastName.trim();

    const errors = validateUserForm(trimedFirstName, trimedLastName);
    if (errors) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setError(undefined);
    setIsSaving(true);

    try {
      const user = {
        id: crypto.randomUUID(),
        firstName: trimedFirstName,
        lastName: trimedLastName,
        age: age ? parseInt(age, 10) : undefined,
        profileImageUrl: selectedAvatarId,
      };

      await userRepository.add(user);
      onUserCreated();
      onOpenChange(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add user.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay} />

        <Dialog.Content className={styles.content}>
          <div className={styles.header}>
            <Dialog.Title className={styles.title}>Add User to System</Dialog.Title>
            
            <Dialog.Close asChild>
              <button className={styles.closeButton}>
                <i className="fa-solid fa-xmark"></i>
              </button>
            </Dialog.Close>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.body}>
              {error && <ErrorText message={error} />}

              <AvatarSelector
                selectedAvatarId={selectedAvatarId}
                onSelect={setSelectedAvatarId}
                avatars={avatars}
                disabled={isSaving}
              />

              <TextField
                label="First name"
                name="firstName"
                value={firstName}
                onChange={setFirstName}
                required
                disabled={isSaving}
                error={fieldErrors.firstName}
              />

              <TextField
                label="Last name"
                name="lastName"
                value={lastName}
                onChange={setLastName}
                required
                disabled={isSaving}
                error={fieldErrors.lastName}
              />

              <NumberField
                label="Age"
                name="age"
                value={age}
                onChange={setAge}
                disabled={isSaving}
              />
            </div>

            <div className={styles.footer}>
              <Dialog.Close asChild>
                <button className={styles.secondaryButton}>Cancel</button>
              </Dialog.Close>

              <PrimaryButton type="submit">
                <i className="fa-solid fa-check"></i>

                Create
              </PrimaryButton>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
