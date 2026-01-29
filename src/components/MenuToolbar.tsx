import styles from './MenuToolbar.module.css';

export default function MenuToolbar() {
    return (
        <div className={styles.toolbar}>
            <div className={styles.searchWrapper}>
                <span className={styles.searchIcon}>🔍</span>
                <input
                    type="text"
                    placeholder="Search for meals, ingredients..."
                    className={styles.searchInput}
                />
            </div>

            <div className={styles.sortWrapper}>
                <label htmlFor="sort" className={styles.sortLabel}>Sort by:</label>
                <select id="sort" className={styles.sortSelect}>
                    <option value="recommended">Recommended</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="calories">Calories</option>
                </select>
            </div>
        </div>
    );
}
