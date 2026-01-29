"use client";

import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import Image from 'next/image';
import styles from './LanguageSwitcher.module.css';

const languages = [
    { code: 'en', label: 'English', countryCode: 'US', flag: '/flags/us.png' },
    { code: 'ar', label: 'Arabic', countryCode: 'SA', flag: '/flags/sa.png' },
    { code: 'es', label: 'Spanish', countryCode: 'ES', flag: '/flags/es.png' },
    { code: 'fr', label: 'French', countryCode: 'FR', flag: '/flags/fr.png' },
    { code: 'de', label: 'German', countryCode: 'DE', flag: '/flags/de.png' },
] as const;

export default function LanguageSwitcher() {
    const { language, setLanguage } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [dropdownRef]);

    return (
        <div className={styles.container} ref={dropdownRef}>
            <button
                className={styles.button}
                onClick={() => setIsOpen(!isOpen)}
                title="Change Language"
                aria-label="Change Language"
            >
                <span>🌐</span>
            </button>

            {isOpen && (
                <div className={styles.dropdown}>
                    {languages.map((lang) => (
                        <button
                            key={lang.code}
                            className={`${styles.item} ${language === lang.code ? styles.active : ''}`}
                            onClick={() => {
                                setLanguage(lang.code);
                                setIsOpen(false);
                            }}
                        >
                            <span className={styles.flagAndLabel}>
                                <span className={styles.flagWrapper}>
                                    <Image
                                        src={lang.flag}
                                        alt={lang.label}
                                        width={20}
                                        height={15}
                                        className={styles.flagImage}
                                    />
                                </span>
                                <span>{lang.label}</span>
                            </span>
                            <span className={styles.countryCode}>{lang.countryCode}</span>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
