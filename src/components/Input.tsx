import React, { InputHTMLAttributes, ReactNode } from 'react';
import styles from './Input.module.css';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
    fullWidth?: boolean;
    icon?: ReactNode;
    rightElement?: ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, className = '', fullWidth = false, icon, rightElement, id, ...props }, ref) => {
        return (
            <div className={`${styles.inputWrapper} ${error ? styles.hasError : ''}`} style={{ width: fullWidth ? '100%' : 'auto' }}>
                <label className={styles.label} htmlFor={id}>{label}</label>
                <div style={{ position: 'relative' }}>
                    {icon && <div className={styles.iconWrapper}>{icon}</div>}
                    <input
                        id={id}
                        className={`${styles.inputField} ${icon ? styles.withIcon : ''} ${rightElement ? styles.withRightElement : ''} ${className}`}
                        ref={ref}
                        {...props}
                    />
                    {rightElement && <div className={styles.rightElementWrapper}>{rightElement}</div>}
                </div>

                {error && (
                    <span className={styles.errorText}>
                        {error}
                    </span>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';

export default Input;
