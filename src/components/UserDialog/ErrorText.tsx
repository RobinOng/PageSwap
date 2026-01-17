import styles from './ErrorText.module.css';

interface ErrorTextProps {
  message: string;
}

export function ErrorText({ message }: ErrorTextProps) {
  return <p className={styles.errorText}>{message}</p>;
}
