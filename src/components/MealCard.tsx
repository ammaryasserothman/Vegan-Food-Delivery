import Image from 'next/image';
import Link from 'next/link';
import Button from './Button';
import styles from './MealCard.module.css';

interface MealCardProps {
    id?: string | number; // Added id for linking
    name: string;
    image?: string;
    calories: number;
    price: string;
    description?: string;
}

const MealCard: React.FC<MealCardProps> = ({ id = '1', name, image, calories, price, description }) => {
    return (
        <div className={styles.card}>
            <Link href={`/menu/${id}`} className={styles.linkWrapper}>
                <div className={styles.imageContainer}>
                    {image ? (
                        <Image
                            src={image}
                            alt={name}
                            fill
                            className={styles.image}
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                    ) : (
                        <div className={styles.placeholder}>🥗</div>
                    )}
                    <div className={styles.badge}>🌱 Vegan</div>
                </div>
                <div className={styles.content}>
                    <div className={styles.header}>
                        <h3 className={styles.name}>{name}</h3>
                        <span className={styles.price}>{price}</span>
                    </div>
                    <p className={styles.meta}>{calories} kcal • Gluten-free options</p>
                    {description && <p className={styles.description}>{description}</p>}
                </div>
            </Link>
            <div className={styles.actions}>
                <Button size="sm" className={styles.addBtn}>Add to Cart</Button>
            </div>
        </div>
    );
};

export default MealCard;
