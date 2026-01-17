import styles from './TextField.module.css';

interface TextFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  disabled?: boolean;
  error?: string;
}

export function TextField({ 
  label, 
  name, 
  value, 
  onChange, 
  required = false, 
  disabled = false, 
  error 
}: TextFieldProps) {
  return (
    <div className={styles.container}>
      <label className={styles.label} htmlFor={name}>
        <span>{label}</span>

        {required && (
          <span className={styles.requiredAsterisk}>*</span>
        )}
      </label>

      <input
        className={`${styles.input} ${error ? styles.inputErrorBorder : ''}`}
        name={name}
        id={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
      />

      {error && (
        <p className={styles.inputError}>{error}</p>
      )}
    </div>
  );
}
