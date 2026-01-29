"use client";

import React, { useState } from 'react';

import { useRouter } from 'next/navigation';
import Button from '@/components/Button';
import Logo from '@/components/Logo';
import Input from '@/components/Input';
import { MailIcon, LockIcon, EyeIcon, EyeOffIcon, UserIcon, CheckIcon, AlertCircleIcon, SparklesIcon, UtensilsIcon, GoogleIcon, AppleIcon } from '@/components/Icons';
import { PasswordStrengthMeter } from '@/components/PasswordStrengthMeter';
import styles from './Register.module.css';
import { useLanguage } from '@/context/LanguageContext';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import HelpButton from '@/components/HelpButton';

export default function RegisterPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
        agreedToTerms: false
    });
    const [error, setError] = useState<string | null>(null);
    const { t } = useLanguage();

    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

    const slides = [
        {
            src: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=2069&auto=format&fit=crop", // Diverse group eating
            title: 'registerSlide1Title',
            desc: 'registerSlide1Desc'
        },
        {
            src: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=2070&auto=format&fit=crop", // Healthy ingredients top down
            title: 'registerSlide2Title',
            desc: 'registerSlide2Desc'
        },
        {
            src: "https://images.unsplash.com/photo-1472141521881-95d0e87e2e39?q=80&w=2072&auto=format&fit=crop", // Nature/Green field
            title: 'registerSlide3Title',
            desc: 'registerSlide3Desc'
        }
    ];

    React.useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlideIndex((prevIndex) => (prevIndex + 1) % slides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);


    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (formData.password !== formData.confirmPassword) {
            setError(t('passwordsNoMatch'));
            return;
        }

        if (!formData.agreedToTerms) {
            setError(t('agreeTermsError'));
            return;
        }

        setIsLoading(true);
        // Simulate API call
        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            router.push('/');
        } catch {
            setError("Something went wrong. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const isFormValid =
        formData.fullName &&
        formData.email &&
        formData.password &&
        formData.password === formData.confirmPassword &&
        formData.agreedToTerms;

    return (
        <div className={styles.pageContainer}>
            {/* Left Side - Visual */}
            <div className={styles.leftSide}>
                <div className={styles.blob1}></div>
                <div className={styles.blob2}></div>



                <div className={styles.mainComposition}>
                    <div className={styles.imageFrameWrapper}>
                        <div className={styles.frameShadow}></div>
                        <div className={styles.frameImage}>
                            {slides.map((slide, index) => (
                                <div
                                    key={slide.src}
                                    className={`${styles.sliderImage} ${index === currentSlideIndex ? styles.active : ''}`}
                                >
                                    <img
                                        src={slide.src}
                                        alt={`Fresh Vegan Food ${index + 1}`}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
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




                    </div>

                    <div className={styles.welcomeText}>
                        <h2 className={styles.welcomeTitle}>{t('joinMovement')}</h2>
                        <p className={styles.welcomeDesc}>
                            {t('joinDesc')}
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className={styles.rightSide}>
                <div className={styles.navBar}>
                    <div onClick={() => router.push('/')} className={styles.logoArea} style={{ cursor: 'pointer' }}>
                        <Logo width={160} height={50} />
                    </div>

                    <div className={styles.navIcons}>
                        <LanguageSwitcher />
                        <HelpButton />
                    </div>
                </div>

                <div className={styles.formContainer}>
                    <div className={styles.formHeader}>
                        <h1 className={styles.formTitle}>{t('createAccount')}</h1>
                        <p className={styles.formDesc}>{t('registerDesc')}</p>
                    </div>

                    {error && (
                        <div className={styles.alert}>
                            <AlertCircleIcon size={18} />
                            {error}
                        </div>
                    )}

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                        <Button
                            variant="secondary"
                            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', background: '#fff', border: '1px solid #e2e8f0' }}
                            onClick={() => { }}
                        >
                            <GoogleIcon size={20} />
                            <span style={{ color: '#1e293b', fontWeight: 500 }}>{t('continueGoogle')}</span>
                        </Button>
                        <Button
                            variant="secondary"
                            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', background: '#fff', border: '1px solid #e2e8f0' }}
                            onClick={() => { }}
                        >
                            <AppleIcon size={20} />
                            <span style={{ color: '#1e293b', fontWeight: 500 }}>{t('continueApple')}</span>
                        </Button>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', color: '#94a3b8', fontSize: '0.875rem' }}>
                        <div style={{ flex: 1, height: '1px', background: '#e2e8f0' }}></div>
                        {t('orContinue')}
                        <div style={{ flex: 1, height: '1px', background: '#e2e8f0' }}></div>
                    </div>

                    <form onSubmit={handleRegister} className={styles.form}>
                        {/* Single Full Name Field */}
                        <Input
                            label={t('fullName')}
                            placeholder={t('fullNamePlaceholder')}
                            icon={<UserIcon size={18} />}
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                            required
                        />

                        <Input
                            label={t('emailLabel')}
                            placeholder={t('emailPlaceholder')}
                            type="email"
                            icon={<MailIcon size={18} />}
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                        />

                        <div>
                            <Input
                                label={t('passwordLabel')}
                                placeholder={t('passwordPlaceholder')}
                                type={showPassword ? "text" : "password"}
                                icon={<LockIcon size={18} />}
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                rightElement={
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}
                                    >
                                        {showPassword ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
                                    </button>
                                }
                                required
                            />
                            {/* Strength Meter - Conditional Render */}
                            <div style={{
                                transition: 'all 0.3s',
                                maxHeight: formData.password ? '100px' : '0',
                                opacity: formData.password ? 1 : 0,
                                overflow: 'hidden'
                            }}>
                                <PasswordStrengthMeter password={formData.password} />
                            </div>
                        </div>

                        <Input
                            label={t('confirmPassword')}
                            placeholder={t('confirmPassword')}
                            type="password"
                            icon={<LockIcon size={18} />}
                            value={formData.confirmPassword}
                            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                            error={formData.confirmPassword && formData.password !== formData.confirmPassword ? t('passwordsNoMatch') : undefined}
                            required
                        />

                        <label className={styles.termsLabel}>
                            <div style={{ position: 'relative' }}>
                                <input
                                    type="checkbox"
                                    className={styles.checkboxInput}
                                    checked={formData.agreedToTerms}
                                    onChange={(e) => setFormData({ ...formData, agreedToTerms: e.target.checked })}
                                    required
                                />
                                <div className={styles.customCheckbox}>
                                    <CheckIcon size={12} className={styles.checkboxIcon} />
                                </div>
                            </div>
                            <span className={styles.termsText}>
                                {t('iAgree')} <a href="/terms" className={styles.link}>{t('terms')}</a> & <a href="/privacy" className={styles.link}>{t('privacy')}</a>.
                            </span>
                        </label>

                        <Button
                            type="submit"
                            size="lg"
                            isLoading={isLoading}
                            disabled={!isFormValid || isLoading}
                        >
                            {t('createAccount')}
                        </Button>
                    </form>

                    <div className={styles.footer}>
                        <span>{t('alreadyAccount')} </span>
                        <button onClick={() => router.push('/login')} className={styles.link} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 'inherit' }}>
                            {t('loginBtn')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
