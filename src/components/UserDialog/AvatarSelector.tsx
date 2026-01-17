import { useState } from 'react';
import { UserAvatar } from '../UserAvatar';
import styles from './AvatarSelector.module.css';

interface AvatarSelectorProps {
  selectedAvatarId: string;
  onSelect: (avatarId: string) => void;
  avatars: { id: string; url: string }[];
  disabled?: boolean;
}

export function AvatarSelector({ selectedAvatarId, onSelect, avatars, disabled }: AvatarSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <div>
        <div className={styles.avatarContainer}>
          <UserAvatar avatarId={selectedAvatarId} size={125} />

          <button type="button" className={styles.avatarSelectButton} onClick={() => setIsOpen(!isOpen)} disabled={disabled}>
            Select

            <i className={`fa-solid ${isOpen ? 'fa-chevron-up' : 'fa-chevron-down'}`}></i>
          </button>
        </div>
      </div>

      {isOpen && (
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
                    onSelect(`${avatar.id}.jpg`);
                    setIsOpen(false);
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
