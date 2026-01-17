import * as Dialog from '@radix-ui/react-dialog';
import styles from './UserDialog.module.css';
import { UserAvatar } from './UserAvatar';
import { useEffect, useState } from 'react';
import { AVATAR_IDS, useImageRepository, useUserRepository } from '../repositories';

interface UserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUserCreated(): void;
}

export function UserDialog({ open, onOpenChange, onUserCreated }: UserDialogProps) {
  const imageRepository = useImageRepository();
  const userRepository = useUserRepository();

  const [isAvatarOptionsOpen, setIsAvatarOptionsOpen] = useState(false);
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

    const errors: { firstName?: string; lastName?: string } = {};
    if (!trimedFirstName) {
      errors.firstName = 'Please enter a value';
    }
    if (!trimedLastName) {
      errors.lastName = 'Please enter a value';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});

    setError(undefined);
    setIsAvatarOptionsOpen(false);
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

          <form onSubmit={handleSubmit}>
            <div className={styles.body}>
              {error && <p className={styles.errorText}>Error: {error}</p>}

              <div>
                <div>
                  <div className={styles.avatarContainer}>
                    <UserAvatar avatarId={selectedAvatarId} size={125} />

                    <button type="button" className={styles.avatarSelectButton} onClick={() => setIsAvatarOptionsOpen(!isAvatarOptionsOpen)} disabled={isSaving}>
                      Select

                      <i className={`fa-solid ${isAvatarOptionsOpen ? 'fa-chevron-up' : 'fa-chevron-down'}`}></i>
                    </button>
                  </div>
                </div>

                {isAvatarOptionsOpen && (
                  <div>
                    <hr />

                    <div>
                      <div className={styles.label}>
                        Available avatars
                      </div>

                      <div className={styles.avatarOptionContainer}>
                        {avatars.map((avatar) => (
                          <img 
                            key={avatar.id} 
                            src={avatar.url} 
                            alt={`Avatar ${avatar.id}`}
                            className={styles.avatarOption}
                            onClick={() => {
                              setSelectedAvatarId(`${avatar.id}.jpg`);
                              setIsAvatarOptionsOpen(false);
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className={styles.label} htmlFor="firstName">
                  <span>
                    First name
                  </span>

                  <span className={styles.requiredAsterisk}>
                    *
                  </span>
                </label>

                <input 
                  className={`${styles.input} ${fieldErrors.firstName ? styles.inputErrorBorder : ''}`} 
                  name="firstName" 
                  id="firstName"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  disabled={isSaving}
                />

                {fieldErrors.firstName && (
                  <p className={styles.inputError}>
                    {fieldErrors.firstName}
                  </p>
                )}
              </div>

              <div>
                <label className={styles.label} htmlFor="lastName">
                  <span>
                    Last name
                  </span>

                  <span className={styles.requiredAsterisk}>
                    *
                  </span>
                </label>

                <input 
                  className={`${styles.input} ${fieldErrors.lastName ? styles.inputErrorBorder : ''}`} 
                  name="lastName" 
                  id="lastName"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  disabled={isSaving}
                />

                {fieldErrors.lastName && (
                  <p className={styles.inputError}>
                    {fieldErrors.lastName}
                  </p>
                )}
              </div>

              <div>
                <label className={styles.label} htmlFor="age">
                  Age
                </label>

                <input 
                  className={styles.input} 
                  name="age" 
                  id="age"
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  disabled={isSaving}
                />
              </div>
            </div>

            <div className={styles.footer}>
              <Dialog.Close asChild>
                <button className={styles.secondaryButton}>Cancel</button>
              </Dialog.Close>

              <button type="submit" className={styles.primaryButton}>
                <i className="fa-solid fa-check"></i>

                Create
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
