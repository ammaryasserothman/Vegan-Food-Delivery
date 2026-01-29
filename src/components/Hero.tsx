import Link from 'next/link';
import Button from './Button';
import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.overlay}></div>
            <div className={styles.content}>
                <h1 className={styles.headline}>
                    Healthy Vegan Meals,<br />
                    <span className={styles.highlight}>Delivered Fresh</span>
                </h1>
                <p className={styles.subtext}>
                    100% plant-based • Sustainable • Delicious.
                    Experience the taste of nature delivered to your doorstep.
                </p>
                <div className={styles.ctaGroup}>
                    <Link href="/menu">
                        <Button size="lg" className={styles.orderBtn}>Order Now</Button>
                    </Link>
                    <Link href="/about">
                        <Button variant="ghost" size="lg" className={styles.learnBtn}>Learn More</Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
