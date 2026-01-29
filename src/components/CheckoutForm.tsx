"use client";

import { useState } from 'react';
import Button from './Button';
import styles from './CheckoutForm.module.css';

export interface CheckoutFormData {
    firstName: string;
    lastName: string;
    email: string;
    address: string;
    city: string;
    zip: string;
    deliveryTime: string;
    scheduledTime: string;
    cardNumber: string;
    expiry: string;
    cvc: string;
}

interface CheckoutFormProps {
    onSubmit: (data: CheckoutFormData) => void;
}

export default function CheckoutForm({ onSubmit }: CheckoutFormProps) {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        address: '',
        city: '',
        zip: '',
        deliveryTime: 'ASAP',
        scheduledTime: '',
        cardNumber: '',
        expiry: '',
        cvc: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <section className={styles.section}>
                <h3 className={styles.sectionTitle}>1. Shipping Information</h3>
                <div className={styles.row}>
                    <div className={styles.field}>
                        <label>First Name</label>
                        <input type="text" name="firstName" required onChange={handleChange} />
                    </div>
                    <div className={styles.field}>
                        <label>Last Name</label>
                        <input type="text" name="lastName" required onChange={handleChange} />
                    </div>
                </div>
                <div className={styles.field}>
                    <label>Email Address</label>
                    <input type="email" name="email" required onChange={handleChange} />
                </div>
                <div className={styles.field}>
                    <label>Street Address</label>
                    <input type="text" name="address" required onChange={handleChange} />
                </div>
                <div className={styles.row}>
                    <div className={styles.field}>
                        <label>City</label>
                        <input type="text" name="city" required onChange={handleChange} />
                    </div>
                    <div className={styles.field}>
                        <label>ZIP Code</label>
                        <input type="text" name="zip" required onChange={handleChange} />
                    </div>
                </div>
            </section>

            <section className={styles.section}>
                <h3 className={styles.sectionTitle}>2. Delivery Details</h3>
                <div className={styles.radioGroup}>
                    <label className={`${styles.radioCard} ${formData.deliveryTime === 'ASAP' ? styles.selected : ''}`}>
                        <input
                            type="radio"
                            name="deliveryTime"
                            value="ASAP"
                            checked={formData.deliveryTime === 'ASAP'}
                            onChange={handleChange}
                        />
                        <span className={styles.radioInfo}>
                            <strong>ASAP (Standard)</strong>
                            <span>30-45 mins</span>
                        </span>
                    </label>
                    <label className={`${styles.radioCard} ${formData.deliveryTime === 'Scheduled' ? styles.selected : ''}`}>
                        <input
                            type="radio"
                            name="deliveryTime"
                            value="Scheduled"
                            checked={formData.deliveryTime === 'Scheduled'}
                            onChange={handleChange}
                        />
                        <span className={styles.radioInfo}>
                            <strong>Schedule for later</strong>
                            <span>Choose time</span>
                        </span>
                    </label>
                </div>
                {formData.deliveryTime === 'Scheduled' && (
                    <div className={styles.field}>
                        <label>Select Time</label>
                        <input type="datetime-local" name="scheduledTime" className={styles.input} onChange={handleChange} />
                    </div>
                )}
            </section>

            <section className={styles.section}>
                <h3 className={styles.sectionTitle}>3. Payment Method</h3>
                <div className={styles.field}>
                    <label>Card Number</label>
                    <input type="text" name="cardNumber" placeholder="0000 0000 0000 0000" maxLength={19} required onChange={handleChange} />
                </div>
                <div className={styles.row}>
                    <div className={styles.field}>
                        <label>Expiry Date</label>
                        <input type="text" name="expiry" placeholder="MM/YY" maxLength={5} required onChange={handleChange} />
                    </div>
                    <div className={styles.field}>
                        <label>CVC</label>
                        <input type="text" name="cvc" placeholder="123" maxLength={3} required onChange={handleChange} />
                    </div>
                </div>
            </section>

            <Button size="lg" className={styles.submitBtn}>Place Order</Button>
        </form>
    );
}
