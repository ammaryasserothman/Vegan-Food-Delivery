import Link from 'next/link';
import Logo from './Logo';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.brandCol}>
                    <Link href="/" className={styles.logo}>
                        <Logo width={160} height={55} />
                    </Link>
                    <p className={styles.tagline}>
                        Nourishing your body while healing the planet.
                        100% plant-based, delivered fresh to your door.
                    </p>
                    <div className={styles.socials}>
                        {/* Social Icons Placeholders */}
                        <span className={styles.icon}>IG</span>
                        <span className={styles.icon}>FB</span>
                        <span className={styles.icon}>TW</span>
                    </div>
                </div>

                <div className={styles.linksCol}>
                    <h4 className={styles.heading}>Company</h4>
                    <ul className={styles.list}>
                        <li><Link href="/about">About Us</Link></li>
                        <li><Link href="/menu">Our Menu</Link></li>
                        <li><Link href="/sustainability">Sustainability</Link></li>
                        <li><Link href="/careers">Careers</Link></li>
                    </ul>
                </div>

                <div className={styles.linksCol}>
                    <h4 className={styles.heading}>Support</h4>
                    <ul className={styles.list}>
                        <li><Link href="/faq">FAQ</Link></li>
                        <li><Link href="/contact">Contact Us</Link></li>
                        <li><Link href="/shipping">Shipping & Delivery</Link></li>
                        <li><Link href="/returns">Returns Policy</Link></li>
                    </ul>
                </div>

                <div className={styles.newsletterCol}>
                    <h4 className={styles.heading}>Stay Fresh</h4>
                    <p className={styles.newsletterText}>Join our newsletter for exclusive offers and seasonal recipes.</p>
                    <form className={styles.form}>
                        <input type="email" placeholder="Your email address" className={styles.input} />
                        <button type="submit" className={styles.submitBtn}>→</button>
                    </form>
                </div>
            </div>

            <div className={styles.bottomBar}>
                <p>&copy; {new Date().getFullYear()} VeganFresh Delivery. All rights reserved.</p>
                <div className={styles.legal}>
                    <Link href="/privacy">Privacy Policy</Link>
                    <Link href="/terms">Terms of Service</Link>
                </div>
            </div>
        </footer>
    );
}
