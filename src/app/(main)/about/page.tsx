import Image from 'next/image';
import Button from '@/components/Button';
import styles from './page.module.css';

export default function AboutPage() {
    return (
        <main className={styles.main}>
            <section className={styles.heroSection}>
                <div className={styles.heroContent}>
                    <h1 className={styles.title}>From Our Soil to Your Soul</h1>
                    <p className={styles.subtitle}>
                        We believe that food should be healing—for you and for the planet.
                        That’s why we source 100% organic, locally grown ingredients.
                    </p>
                </div>
            </section>

            <section className={styles.storySection}>
                <div className={styles.storyImage}>
                    <Image
                        src="/images/farm.png"
                        alt="Organic Farm"
                        width={600}
                        height={400}
                        className={styles.image}
                    />
                </div>
                <div className={styles.storyText}>
                    <h2 className={styles.heading}>Our Journey</h2>
                    <p>
                        VeganFresh started with a simple seed of an idea: what if fast food could be good food?
                        Founded in 2024 by a group of chefs and environmentalists, we set out to prove that
                        plant-based eating doesn&apos;t mean sacrificing flavor or convenience.
                    </p>
                    <p>
                        Today, we partner with over 50 local farms to bring you the freshest produce,
                        harvested at peak ripeness and delivered to your door within 24 hours.
                    </p>
                    <div className={styles.stats}>
                        <div className={styles.stat}>
                            <span className={styles.number}>50+</span>
                            <span className={styles.label}>Farm Partners</span>
                        </div>
                        <div className={styles.stat}>
                            <span className={styles.number}>10k+</span>
                            <span className={styles.label}>Happy Eaters</span>
                        </div>
                        <div className={styles.stat}>
                            <span className={styles.number}>100%</span>
                            <span className={styles.label}>Compostable Packaging</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className={styles.missionSection}>
                <h2 className={styles.missionTitle}>Our Mission</h2>
                <div className={styles.values}>
                    <div className={styles.valueCard}>
                        <span className={styles.icon}>🌱</span>
                        <h3>Plant-Powered</h3>
                        <p>Every meal is 100% vegan, cruelty-free, and packed with nutrients.</p>
                    </div>
                    <div className={styles.valueCard}>
                        <span className={styles.icon}>🌍</span>
                        <h3>Sustainability First</h3>
                        <p>Zero-emission delivery fleet and plastic-free packaging.</p>
                    </div>
                    <div className={styles.valueCard}>
                        <span className={styles.icon}>🤝</span>
                        <h3>Community Focused</h3>
                        <p>5% of our profits go to supporting urban community gardens.</p>
                    </div>
                </div>
            </section>

            <section className={styles.ctaSection}>
                <h2>Ready to taste the difference?</h2>
                <Button size="lg" className={styles.ctaBtn}>Explore Menu</Button>
            </section>
        </main>
    );
}
