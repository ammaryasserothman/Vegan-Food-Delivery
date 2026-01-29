import styles from './NutritionCard.module.css';

interface NutritionProps {
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
}

const NutritionCard: React.FC<NutritionProps> = ({ calories, protein, carbs, fats }) => {
    return (
        <div className={styles.card}>
            <h3 className={styles.title}>Nutritional Info</h3>
            <div className={styles.mainStat}>
                <span className={styles.calories}>{calories}</span>
                <span className={styles.calLabel}>Calories</span>
            </div>

            <div className={styles.macros}>
                <div className={styles.macro}>
                    <div className={styles.macroHeader}>
                        <span>Protein</span>
                        <span>{protein}g</span>
                    </div>
                    <div className={styles.progressBar}>
                        <div className={styles.progressFill} style={{ width: `${(protein / 50) * 100}%`, background: '#7FB685' }}></div>
                    </div>
                </div>

                <div className={styles.macro}>
                    <div className={styles.macroHeader}>
                        <span>Carbs</span>
                        <span>{carbs}g</span>
                    </div>
                    <div className={styles.progressBar}>
                        <div className={styles.progressFill} style={{ width: `${(carbs / 50) * 100}%`, background: '#E6C229' }}></div>
                    </div>
                </div>

                <div className={styles.macro}>
                    <div className={styles.macroHeader}>
                        <span>Fats</span>
                        <span>{fats}g</span>
                    </div>
                    <div className={styles.progressBar}>
                        <div className={styles.progressFill} style={{ width: `${(fats / 30) * 100}%`, background: '#D65108' }}></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NutritionCard;
