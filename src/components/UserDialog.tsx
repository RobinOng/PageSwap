import * as Dialog from '@radix-ui/react-dialog';
import styles from './UserDialog.module.css';

interface UserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function UserDialog({ open, onOpenChange }: UserDialogProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Handle form submission logic here

    onOpenChange(false);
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
                  className={styles.input} 
                  name="firstName" 
                  id="firstName"
                />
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
                  className={styles.input} 
                  name="lastName" 
                  id="lastName"
                />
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
