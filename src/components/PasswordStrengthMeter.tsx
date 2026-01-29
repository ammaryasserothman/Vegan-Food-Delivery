import React from 'react';
import styles from './PasswordStrengthMeter.module.css';

interface Props {
    password?: string;
}

export const PasswordStrengthMeter: React.FC<Props> = ({ password = '' }) => {
    const getStrength = (pass: string) => {
        let score = 0;
        if (!pass) return 0;
        if (pass.length > 6) score += 1;
        if (pass.length > 10) score += 1;
        if (/[A-Z]/.test(pass)) score += 1;
        if (/[0-9]/.test(pass)) score += 1;
        if (/[^A-Za-z0-9]/.test(pass)) score += 1;
        return score;
    };

    const strength = getStrength(password);

    const getStrengthLabel = (score: number) => {
        if (score === 0) return 'Enter password';
        if (score < 3) return 'Weak';
        if (score < 4) return 'Fair';
        if (score < 5) return 'Good';
        return 'Strong';
    };

    const getStrengthClass = (score: number) => {
        if (score < 3) return styles.weak;
        if (score < 4) return styles.fair;
        if (score < 5) return styles.good;
        return styles.strong;
    };

    return (
        <div className={styles.meterContainer}>
            <div className={`${styles.bars} ${getStrengthClass(strength)}`}>
                {[...Array(4)].map((_, i) => (
                    <div
                        key={i}
                        className={`${styles.bar} ${i < Math.min(strength, 4) ? styles.active : ''}`}
                    />
                ))}
            </div>
            <div className={styles.label}>
                {getStrengthLabel(strength)}
            </div>
        </div>
    );
};
