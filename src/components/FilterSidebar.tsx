"use client";

import { useState } from 'react';
import styles from './FilterSidebar.module.css';
import Button from './Button';

export default function FilterSidebar() {
    const [priceRange, setPriceRange] = useState(50);

    return (
        <aside className={styles.sidebar}>
            <div className={styles.section}>
                <h3 className={styles.heading}>Dietary</h3>
                <ul className={styles.options}>
                    <li><label><input type="checkbox" /> Vegan (100%)</label></li>
                    <li><label><input type="checkbox" /> Gluten-Free</label></li>
                    <li><label><input type="checkbox" /> Nut-Free</label></li>
                    <li><label><input type="checkbox" /> Soy-Free</label></li>
                    <li><label><input type="checkbox" /> High Protein</label></li>
                </ul>
            </div>

            <div className={styles.section}>
                <h3 className={styles.heading}>Price Range</h3>
                <input
                    type="range"
                    min="0"
                    max="100"
                    value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    className={styles.range}
                />
                <div className={styles.rangeLabels}>
                    <span>$0</span>
                    <span>${priceRange}</span>
                </div>
            </div>

            <div className={styles.section}>
                <h3 className={styles.heading}>Calories</h3>
                <ul className={styles.options}>
                    <li><label><input type="radio" name="cals" /> Under 400</label></li>
                    <li><label><input type="radio" name="cals" /> 400 - 600</label></li>
                    <li><label><input type="radio" name="cals" /> 600+</label></li>
                </ul>
            </div>

            <Button variant="secondary" size="sm" className={styles.applyBtn}>Apply Filters</Button>
        </aside>
    );
}
