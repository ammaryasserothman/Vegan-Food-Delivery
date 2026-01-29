import styles from './page.module.css';

export default function ProfilePage() {
    return (
        <main className={styles.main}>
            <h1 className={styles.title}>My Profile</h1>
            <div className={styles.card}>
                <div className={styles.userInfo}>
                    <div className={styles.avatar}>JD</div>
                    <div>
                        <h2>John Doe</h2>
                        <p>john.doe@example.com</p>
                    </div>
                </div>

                <hr className={styles.divider} />

                <h3>Order History</h3>
                <div className={styles.emptyOrders}>
                    <p>You haven&apos;t placed any orders yet.</p>
                </div>
            </div>
        </main>
    );
}
