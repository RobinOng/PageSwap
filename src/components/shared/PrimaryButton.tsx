import styles from './PrimaryButton.module.css';

interface PrimaryButtonProps {
  type?: 'button' | 'submit';
  children: React.ReactNode;
  onClick?: () => void;
}

export function PrimaryButton({ 
  type = 'button', 
  children, 
  onClick 
}: PrimaryButtonProps) {
  return (
    <button 
      type={type} 
      className={styles.primaryButton}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
