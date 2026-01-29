"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Button from '@/components/Button';
import Logo from '@/components/Logo';
import Input from '@/components/Input';
import { MailIcon, LockIcon, CheckIcon, ArrowLeftIcon, ShieldCheckIcon, HelpCircleIcon, EyeIcon, EyeOffIcon } from '@/components/Icons';
import styles from './ForgotPassword.module.css';
import { useLanguage } from '@/context/LanguageContext';
import HelpButton from '@/components/HelpButton';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function ForgotPasswordPage() {
    const { t, dir } = useLanguage();
    const router = useRouter();

    // Steps: 1: Email, 2: OTP, 3: Reset Password, 4: Success
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmitEmail = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setIsLoading(true);
        // Simulate sending email
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsLoading(false);
        setStep(2);
    };

    const handleSubmitOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!otp || otp.length < 6) {
            setError('Please enter a valid 6-digit code');
            return;
        }

        setIsLoading(true);
        // Simulate OTP verification
        await new Promise(resolve => setTimeout(resolve, 1000));
        setIsLoading(false);
        setStep(3);
        setError('');
    };

    const handleResetPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newPassword || !confirmPassword) {
            setError('Please fill in all fields');
            return;
        }
        if (newPassword !== confirmPassword) {
            setError(t('passwordsNoMatch'));
            return;
        }

        setIsLoading(true);
        // Simulate password reset
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsLoading(false);
        setStep(4);
    };

    return (
        <div className={styles.pageContainer}>

            {/* --- LEFT SIDE: ILLUSTRATION --- */}
            <div className={styles.leftSide}>
                <div className={styles.blob1}></div>
                <div className={styles.blob2}></div>

                <div className={styles.mainComposition}>
                    <div className={styles.illustrationWrapper}>
                        <svg className={styles.connectingLines}>
                            <path d="M100,150 Q200,50 350,100" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="6 6" />
                            <path d="M350,350 Q200,400 100,300" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="6 6" />
                        </svg>

                        <div className={styles.circleBg}></div>

                        <div className={styles.imageContainer}>
                            <div
                                className={styles.mainImage}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    backgroundImage: "url('https://img.freepik.com/premium-vector/clueless-puzzled-thoughtful-man-forgot-password-access-denied-account-trying-log-remember_199628-437.jpg')",
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    backgroundRepeat: 'no-repeat'
                                }}
                                role="img"
                                aria-label="Thinking person illustration"
                            />
                        </div>

                        {/* Floating Elements (unchanged) */}
                        <div className={styles.floatLock}>
                            <div className={`${styles.iconBox} ${styles.blue}`}>
                                <LockIcon size={28} />
                            </div>
                        </div>

                        <div className={styles.floatMail}>
                            <div className={`${styles.iconBox} ${styles.green}`}>
                                <MailIcon size={24} />
                            </div>
                            <div className={styles.statusText}>
                                <div className={styles.statusLabel}>{t('statusLabel')}</div>
                                <div className={styles.statusValue}>{t('checkInboxShort')}</div>
                            </div>
                        </div>

                        <div className={styles.floatQuestion}>
                            <HelpCircleIcon size={24} style={{ color: 'var(--primary-green)' }} />
                        </div>

                        <div className={styles.floatShield}>
                            <ShieldCheckIcon size={24} style={{ color: '#94a3b8' }} />
                        </div>
                    </div>

                    <div className={styles.textCenter}>
                        <h2 className={styles.sideTitle}>{t('forgotPasswordTitle')}</h2>
                        <p className={styles.sideDesc}>
                            {t('forgotPasswordDesc')}
                        </p>
                    </div>
                </div>
            </div>

            {/* --- RIGHT SIDE: FORM --- */}
            <div className={styles.rightSide}>
                <nav className={styles.navBar}>
                    <Link href="/" className="flex items-center gap-2">
                        <Logo width={160} height={50} />
                    </Link>
                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                        <LanguageSwitcher />
                        <HelpButton />
                    </div>
                </nav>

                <div className={styles.mainContent}>

                    {/* Go Back Link (only show in early steps) */}
                    {step < 4 && (
                        <Link href={step === 1 ? "/login" : "#"} onClick={(e) => { if (step > 1) { e.preventDefault(); setStep(step - 1); } }} className={styles.backButton}>
                            <ArrowLeftIcon
                                size={16}
                                className={styles.backIcon}
                                style={{ transform: dir === 'rtl' ? 'rotate(180deg)' : 'none' }}
                            />
                            {step === 1 ? t('backToLogin') : t('back')}
                        </Link>
                    )}

                    {error && (
                        <div style={{
                            padding: '0.75rem',
                            marginBottom: '1rem',
                            background: '#fef2f2',
                            border: '1px solid #fee2e2',
                            color: '#991b1b',
                            borderRadius: '0.75rem',
                            fontSize: '0.875rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}>
                            ⚠️ {error}
                        </div>
                    )}

                    {step === 1 && (
                        <>
                            <div className={styles.header}>
                                <h1 className={styles.title}>{t('resetPassword')} 🔒</h1>
                                <p className={styles.desc}>{t('resetDesc')}</p>
                            </div>
                            <div className={styles.card}>
                                <form onSubmit={handleSubmitEmail} className={styles.form}>
                                    <Input
                                        label={t('emailLabel')}
                                        type="email"
                                        placeholder={t('emailPlaceholder')}
                                        icon={<MailIcon size={20} />}
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        fullWidth
                                    />
                                    <Button type="submit" size="lg" isLoading={isLoading} style={{ width: '100%' }}>
                                        {t('sendResetLink')}
                                    </Button>
                                </form>
                            </div>
                        </>
                    )}

                    {step === 2 && (
                        <div className={styles.submittedContainer} style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
                            <div className={styles.header}>
                                <h1 className={styles.title}>{t('checkEmail')} 📧</h1>
                                <p className={styles.desc}>
                                    {t('sentLinkTo')} <strong dir="ltr">{email}</strong>
                                </p>
                            </div>

                            <div className={styles.card}>
                                <form onSubmit={handleSubmitOtp} className={styles.form}>
                                    <Input
                                        label={t('enterCode')}
                                        type="text"
                                        placeholder={t('codePlaceholder')}
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                        required
                                        fullWidth
                                        style={{ letterSpacing: '0.25rem', fontSize: '1.25rem', textAlign: 'center', fontFamily: 'var(--font-body)' }}
                                    />
                                    <Button type="submit" size="lg" isLoading={isLoading} style={{ width: '100%' }}>
                                        {t('verifyCode')}
                                    </Button>

                                    <div className={styles.actionButtons} style={{ marginTop: '1rem' }}>
                                        <Button
                                            type="button"
                                            size="lg"
                                            onClick={() => {
                                                const domain = email.split('@')[1]?.toLowerCase();
                                                if (domain === 'gmail.com') {
                                                    window.open('https://mail.google.com/mail/u/0/#inbox', '_blank');
                                                } else if (domain === 'outlook.com' || domain === 'hotmail.com' || domain === 'live.com') {
                                                    window.open('https://outlook.live.com/mail/0/inbox', '_blank');
                                                } else if (domain === 'yahoo.com') {
                                                    window.open('https://mail.yahoo.com', '_blank');
                                                } else if (domain === 'icloud.com' || domain === 'me.com') {
                                                    window.open('https://www.icloud.com/mail', '_blank');
                                                } else {
                                                    window.location.href = 'mailto:';
                                                }
                                            }}
                                            style={{ width: '100%', background: '#F1F5F9', color: '#475569', border: 'none' }}
                                        >
                                            {t('openEmailApp') || "Open Email App"}
                                        </Button>
                                    </div>

                                    <div className={styles.resendText} style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                                        {t('didNotReceiveCode')} <button type="button" onClick={() => alert("Resent code!")} className={styles.resendLink} style={{ margin: '0 5px' }}>{t('resendCode')}</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <>
                            <div className={styles.header}>
                                <h1 className={styles.title}>{t('resetPassword')} 🔐</h1>
                                <p className={styles.desc}>{t('enterNewPasswordDesc')}</p>
                            </div>
                            <div className={styles.card}>
                                <form onSubmit={handleResetPassword} className={styles.form}>
                                    <Input
                                        label={t('newPassword')}
                                        type={showPassword ? "text" : "password"}
                                        placeholder={t('min8Chars')}
                                        icon={<LockIcon size={20} />}
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        required
                                        fullWidth
                                        rightElement={
                                            <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}>
                                                {showPassword ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
                                            </button>
                                        }
                                    />
                                    <Input
                                        label={t('confirmNewPassword')}
                                        type={showPassword ? "text" : "password"}
                                        placeholder={t('min8Chars')}
                                        icon={<LockIcon size={20} />}
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        required
                                        fullWidth
                                    />
                                    <Button type="submit" size="lg" isLoading={isLoading} style={{ width: '100%' }}>
                                        {t('resetPassword')}
                                    </Button>
                                </form>
                            </div>
                        </>
                    )}

                    {step === 4 && (
                        <div className={styles.submittedContainer}>
                            <div className={styles.successIconCircle}>
                                <CheckIcon size={48} />
                            </div>
                            <h1 className="text-2xl font-bold mb-4">{t('passwordResetSuccess')}</h1>
                            <p className={styles.desc} style={{ marginBottom: '2rem' }}>
                                You can now log in with your new password.
                            </p>
                            <Button size="lg" onClick={() => router.push('/login')} style={{ width: '100%' }}>
                                {t('loginNow')}
                            </Button>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}
