"use client";

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import CartItem from '@/components/CartItem';
import Button from '@/components/Button';
import styles from './page.module.css';

export default function CartPage() {
    const { items, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();

    if (items.length === 0) {
        return (
            <main className={`${styles.main} ${styles.empty}`}>
                <h1 className={styles.title}>Your Cart is Empty</h1>
                <p className={styles.description}>Looks like you haven&apos;t added any healthy meals yet.</p>
                <Link href="/menu">
                    <Button size="lg">Browse Menu</Button>
                </Link>
            </main>
        );
    }

    return (
        <main className={styles.main}>
            <h1 className={styles.title}>Your Cart ({items.length} items)</h1>

            <div className={styles.content}>
                <div className={styles.itemsList}>
                    {items.map((item) => (
                        <CartItem
                            key={item.id}
                            {...item}
                            onUpdateQuantity={updateQuantity}
                            onRemove={removeFromCart}
                        />
                    ))}
                    <button className={styles.clearBtn} onClick={clearCart}>
                        Clear Cart
                    </button>
                </div>

                <div className={styles.summary}>
                    <h2 className={styles.summaryTitle}>Order Summary</h2>
                    <div className={styles.summaryRow}>
                        <span>Subtotal</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className={styles.summaryRow}>
                        <span>Delivery Fee</span>
                        <span>$5.00</span>
                    </div>
                    <div className={styles.summaryRow}>
                        <span>Taxes</span>
                        <span>${(cartTotal * 0.08).toFixed(2)}</span>
                    </div>
                    <div className={`${styles.summaryRow} ${styles.total}`}>
                        <span>Total</span>
                        <span>${(cartTotal + 5 + cartTotal * 0.08).toFixed(2)}</span>
                    </div>

                    <Link href="/checkout" className={styles.checkoutLink}>
                        <Button size="lg" className={styles.checkoutBtn}>Proceed to Checkout</Button>
                    </Link>
                </div>
            </div>
        </main>
    );
}
