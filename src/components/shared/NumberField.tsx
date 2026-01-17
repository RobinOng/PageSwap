import styles from './NumberField.module.css';

interface NumberFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  disabled?: boolean;
  error?: string;
}

export function NumberField({ 
  label, 
  name, 
  value, 
  onChange, 
  required = false, 
  disabled = false, 
  error 
}: NumberFieldProps) {
  return (
    <div className={styles.container}>
      <label className={styles.label} htmlFor={name}>
        <span>{label}</span>

        {required && (
          <span className={styles.requiredAsterisk}>*</span>
        )}
      </label>

      <input
        type="number"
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
