"use client";

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Button from '@/components/Button';
import Logo from '@/components/Logo';
import Input from '@/components/Input';
import { MailIcon, LockIcon, EyeIcon, EyeOffIcon, CheckIcon } from '@/components/Icons';
import styles from './Login.module.css';
import { useLanguage } from '@/context/LanguageContext';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import HelpButton from '@/components/HelpButton';

export default function LoginPage() {
    const router = useRouter();
    const isMountedRef = useRef(true);
    useEffect(() => {
        return () => { isMountedRef.current = false; };
    }, []);

    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        rememberMe: false
    });
    const [error, setError] = useState<string | null>(null);
    const { t } = useLanguage();

    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

    const slides = [
        {
            src: "https://images.unsplash.com/photo-1540914124281-342587941389?q=80&w=2074&auto=format&fit=crop",
            title: 'slide1Title',
            desc: 'slide1Desc'
        },
        {
            src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1780&auto=format&fit=crop",
            title: 'slide2Title',
            desc: 'slide2Desc'
        },
        {
            src: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop",
            title: 'slide3Title',
            desc: 'slide3Desc'
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlideIndex((prevIndex) => (prevIndex + 1) % slides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const validateEmail = (value: string) => {
        // simple but sufficient client-side check; server should re-validate
        return /^\S+@\S+\.\S+$/.test(value);
    };

    const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isLoading) return; // prevent double-submit
        setError(null);
        setFieldErrors({}); // Clear field errors
        setIsLoading(true);
        console.log('[login] started');

        const email = formData.email.trim();
        const password = formData.password;

        if (!email || !password) {
            setError(t('pleaseEnterEmailAndPassword') || 'Please enter both email and password.');
            setIsLoading(false);
            console.log('[login] validation failed: empty fields');
            return;
        }

        if (!validateEmail(email)) {
            setFieldErrors(prev => ({ ...prev, email: t('invalidEmail') || 'Please enter a valid email address.' }));
            // Also set general error if desired, or rely on field error
            setError(t('invalidEmail') || 'Please enter a valid email address.');
            setIsLoading(false);
            console.log('[login] validation failed: invalid email');
            return;
        }

        try {
            // Replace with your real API call. Example with fetch:
            const controller = new AbortController();
            const timeout = setTimeout(() => controller.abort(), 15000);

            // Simulate API call for now (as requested by user constraints "APIs assumed")
            // But structured like a real call
            await new Promise(resolve => setTimeout(resolve, 1500));
            const res = { ok: true, status: 200 }; // Simulated success

            clearTimeout(timeout);
            console.log('[login] simulated response', res);

            if (!isMountedRef.current) return;

            if (res.ok) {
                // Successful login. Clear password from memory.
                setFormData(prev => ({ ...prev, password: '' }));

                // Clear UI loading first (so spinner stops immediately).
                setIsLoading(false);
                console.log('[login] success, navigating');
                router.push('/');
                return;
            }

            // Map common statuses to messages (Simulated logic)
            // Error handling logic would go here
            setError(t('unexpectedError') || 'Something went wrong. Please try again.');
        } catch (err) {
            console.error('[login] error', err);
            if ((err as any).name === 'AbortError') {
                setError(t('requestTimedOut') || 'Request timed out. Please try again.');
            } else {
                setError(t('networkError') || 'Network error. Please check your connection.');
            }
        } finally {
            // Defensive: ensure isLoading cleared if still true
            setTimeout(() => {
                // guard against setting state on unmounted component
                if (isMountedRef.current) {
                    setIsLoading(false);
                    console.log('[login] finally - cleared loading');
                }
            }, 0);
        }
    };

    return (
        <div className={styles.pageContainer}>
            {/* Left Side - Visual */}
            <div className={styles.leftSide}>
                <div className={styles.blob1}></div>
                <div className={styles.blob2}></div>

                <div className={styles.mainComposition}>
                    <div className={styles.imageFrameWrapper}>
                        {slides.map((slide, index) => (
                            <div
                                key={index}
                                className={`${styles.sliderImage} ${index === currentSlideIndex ? styles.active : ''}`}
                                aria-hidden={index !== currentSlideIndex}
                            >
                                <Image
                                    src={slide.src}
                                    alt={t(slide.title)}
                                    fill
                                    style={{ objectFit: 'cover' }}
                                    priority={index === 0}
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                />
                                <div className={styles.sliderOverlay}>
                                    <div className={styles.sliderContent}>
                                        <h3 className={styles.sliderTitle}>{t(slide.title)}</h3>
                                        <p className={styles.sliderDesc}>{t(slide.desc)}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={styles.welcomeText}>
                        <h2 className={styles.welcomeTitle}>{t('welcomeBack')}</h2>
                        <p className={styles.welcomeDesc}>
                            {t('welcomeDesc')}
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className={styles.rightSide}>
                <nav className={styles.navBar}>
                    <Link href="/" className={styles.logo}>
                        <Logo width={160} height={50} />
                    </Link>
                    <div className={styles.navIcons}>
                        <LanguageSwitcher />
                        <HelpButton />
                    </div>
                </nav>

                <main className={styles.formContainer} aria-labelledby="login-heading">
                    <div className={styles.formHeader}>
                        <h1 className={styles.formTitle} id="login-heading">{t('loginTitle')}</h1>
                        <p className={styles.formDesc}>{t('loginDesc')}</p>
                    </div>

                    <form onSubmit={handleLogin} className={styles.form} noValidate aria-describedby={error ? 'login-error' : undefined}>
                        {error && (
                            <div id="login-error" className={styles.errorBanner} role="alert" aria-live="assertive">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                    <path d="M12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12s4.5 10 10 10ZM12 8v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M11.995 16h.009" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                <span>{error}</span>
                            </div>
                        )}

                        <Input
                            id="login-email"
                            name="email"
                            label={t('emailLabel')}
                            placeholder={t('emailPlaceholder')}
                            type="email"
                            icon={<MailIcon size={18} />}
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            autoComplete="email"
                            aria-invalid={!!fieldErrors.email}
                            aria-describedby={fieldErrors.email ? 'login-email-error' : (error ? 'login-error' : undefined)}
                        />
                        {fieldErrors.email && <div id="login-email-error" className={styles.errorText} style={{ marginBottom: '0.5rem', color: '#991B1B', fontSize: '0.875rem' }}>{fieldErrors.email}</div>}

                        <Input
                            id="login-password"
                            name="password"
                            label={t('passwordLabel')}
                            placeholder={t('passwordPlaceholder')}
                            type={showPassword ? "text" : "password"}
                            icon={<LockIcon size={18} />}
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            autoComplete="current-password"
                            aria-invalid={!!fieldErrors.password}
                            aria-describedby={fieldErrors.password ? 'login-password-error' : (error ? 'login-error' : undefined)}
                            rightElement={
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className={styles.passwordToggle}
                                    aria-label={showPassword ? t('hidePassword') : t('showPassword')}
                                    aria-pressed={showPassword}
                                >
                                    {showPassword ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
                                </button>
                            }
                        />
                        {fieldErrors.password && <div id="login-password-error" className={styles.errorText} style={{ marginBottom: '0.5rem', color: '#991B1B', fontSize: '0.875rem' }}>{fieldErrors.password}</div>}

                        <div className={styles.rememberRow}>
                            <label className={styles.checkboxLabel}>
                                <input
                                    id="rememberMe"
                                    type="checkbox"
                                    className={styles.checkboxInput}
                                    checked={formData.rememberMe}
                                    onChange={(e) => setFormData({ ...formData, rememberMe: e.target.checked })}
                                />
                                <div className={styles.customCheckbox} aria-hidden="true">
                                    <CheckIcon size={12} className={styles.checkboxIcon} />
                                </div>
                                <span className={styles.checkboxText}>{t('rememberMe')}</span>
                            </label>

                            <Link href="/forgot-password" className={styles.forgotLink}>
                                {t('forgotPassword')}
                            </Link>
                        </div>

                        <Button
                            type="submit"
                            size="lg"
                            isLoading={isLoading}
                            disabled={isLoading}
                            style={{ width: '100%', fontSize: '1rem', fontWeight: 600, padding: '0.875rem' }}
                        >
                            {t('loginBtn')}
                        </Button>
                    </form>

                    <div className={styles.socialAuth} aria-hidden={isLoading}>
                        <div className={styles.socialDivider}>{t('orContinue')}</div>
                        <div className={styles.socialGrid}>
                            <button className={styles.socialBtn} type="button" disabled={isLoading} aria-disabled={isLoading}>
                                {/* Google icon */}
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                </svg>
                                Google
                            </button>
                            <button className={styles.socialBtn} type="button" disabled={isLoading} aria-disabled={isLoading}>
                                <svg width="20" height="20" fill="#1877F2" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.791-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                </svg>
                                Facebook
                            </button>
                        </div>
                    </div>

                    <div className={styles.footer}>
                        <span>{t('noAccount')} </span>
                        <button onClick={() => router.push('/register')} className={styles.signupLink} type="button">
                            {t('signUp')}
                        </button>
                    </div>
                </main>
            </div>
        </div>
    );
}
