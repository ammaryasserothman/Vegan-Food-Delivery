"use client";

import { useCart } from '@/context/CartContext';
import CheckoutForm, { CheckoutFormData } from '@/components/CheckoutForm';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';

export default function CheckoutPage() {
    const { items, cartTotal, clearCart } = useCart();
    const router = useRouter();

    if (items.length === 0) {
        if (typeof window !== 'undefined') {
            router.push('/cart'); // Redirect if empty
        }
        return null;
    }

    const handleOrderSubmit = (data: CheckoutFormData) => {
        // Simulate API call
        console.log('Order submitted:', data);
        setTimeout(() => {
            alert('Order Placed Successfully! Your healthy meal is on the way.');
            clearCart();
            router.push('/');
        }, 1500);
    };

    return (
        <main className={styles.main}>
            <h1 className={styles.title}>Secure Checkout</h1>

            <div className={styles.content}>
                <div className={styles.formContainer}>
                    <CheckoutForm onSubmit={handleOrderSubmit} />
                </div>

                <div className={styles.summary}>
                    <h3 className={styles.summaryTitle}>Order Summary</h3>
                    <div className={styles.itemList}>
                        {items.map(item => (
                            <div key={item.id} className={styles.itemRow}>
                                <span className={styles.itemName}>{item.quantity}x {item.name}</span>
                                <span className={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>

                    <div className={styles.divider}></div>

                    <div className={styles.summaryRow}>
                        <span>Subtotal</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className={styles.summaryRow}>
                        <span>Delivery Fee</span>
                        <span>$5.00</span>
                    </div>
                    <div className={styles.summaryRow}>
                        <span>Taxes (8%)</span>
                        <span>${(cartTotal * 0.08).toFixed(2)}</span>
                    </div>
                    <div className={`${styles.summaryRow} ${styles.total}`}>
                        <span>Total to Pay</span>
                        <span>${(cartTotal + 5 + cartTotal * 0.08).toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </main>
    );
}
