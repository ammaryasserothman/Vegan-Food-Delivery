import styles from './IngredientsList.module.css';

interface IngredientsProps {
    ingredients: string[];
}

const IngredientsList: React.FC<IngredientsProps> = ({ ingredients }) => {
    return (
        <div className={styles.container}>
            <h3 className={styles.title}>Ingredients</h3>
            <ul className={styles.list}>
                {ingredients.map((ing, idx) => (
                    <li key={idx} className={styles.item}>
                        <span className={styles.check}>✓</span>
                        {ing}
                    </li>
                ))}
            </ul>
            <div className={styles.note}>
                <span className={styles.leaf}>🌿</span> All ingredients are 100% organic and locally sourced when possible.
            </div>
        </div>
    );
};

export default IngredientsList;
