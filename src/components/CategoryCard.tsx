import Image from 'next/image';
import styles from './CategoryCard.module.css';

interface CategoryCardProps {
    name: string;
    image?: string; // Optional for now, fallback to icon/color
}

const CategoryCard: React.FC<CategoryCardProps> = ({ name, image }) => {
    return (
        <div className={styles.card}>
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
                    <div className={styles.placeholder}>🌿</div>
                )}
            </div>
            <h3 className={styles.name}>{name}</h3>
        </div>
    );
};

export default CategoryCard;
