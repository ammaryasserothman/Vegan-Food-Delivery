import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import styles from './HelpButton.module.css';
import { SearchIcon, MessageCircleIcon, MailIcon, SparklesIcon, CheckIcon } from './Icons';

export default function HelpButton() {
    const { t, dir } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <button
                className={styles.helpBtn}
                title={t('help')}
                onClick={() => setIsOpen(true)}
                type="button"
            >
                ?
            </button>

            {isOpen && (
                <div className={styles.overlay} onClick={() => setIsOpen(false)}>
                    <div className={styles.modal} onClick={(e) => e.stopPropagation()}>

                        {/* Header */}
                        <div className={styles.header}>
                            <div className={styles.title}>
                                <SparklesIcon size={20} className="text-teal-500" /> {/* Inline class helper if using Tailwind, otherwise styles rely on CSS modules logic which I used purely */}
                                <span style={{ color: 'var(--primary-green)' }}>{t('helpTitle')}</span>
                            </div>
                        </div>

                        {/* Search */}
                        <div className={styles.searchContainer}>
                            <SearchIcon size={18} className={styles.searchIcon} />
                            <input
                                type="text"
                                className={styles.searchInput}
                                placeholder={t('searchPlaceholder')}
                                autoFocus
                            />
                        </div>

                        {/* Content */}
                        <div className={styles.content}>

                            {/* FAQ Section */}
                            <h4 className={styles.sectionTitle}>{t('popularArticles')}</h4>
                            <div className={styles.linkList}>
                                {[t('faq1'), t('faq2'), t('faq3')].map((faq, i) => (
                                    <button key={i} className={styles.linkItem}>
                                        {faq}
                                        <span style={{ opacity: 0.3, transform: dir === 'rtl' ? 'rotate(180deg)' : 'none', display: 'inline-block' }}>→</span>
                                    </button>
                                ))}
                            </div>

                            {/* Contact Section */}
                            <h4 className={styles.sectionTitle}>{t('helpContact')}</h4>
                            <div className={styles.contactGrid}>
                                <button className={styles.contactCard}>
                                    <div className={styles.contactIcon}>
                                        <MessageCircleIcon size={24} />
                                    </div>
                                    <span className={styles.contactLabel}>{t('chatSupport')}</span>
                                </button>
                                <button className={styles.contactCard}>
                                    <div className={styles.contactIcon}>
                                        <MailIcon size={24} />
                                    </div>
                                    <span className={styles.contactLabel}>{t('emailSupport')}</span>
                                </button>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className={styles.footer}>
                            <button
                                className={styles.closeBtn}
                                onClick={() => setIsOpen(false)}
                            >
                                {t('close')}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
