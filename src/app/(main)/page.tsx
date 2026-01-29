import Hero from "@/components/Hero";
import CategoryCard from "@/components/CategoryCard";
import MealCard from "@/components/MealCard";
import styles from "./page.module.css";

const categories = [
  { name: 'Breakfast', image: '' },
  { name: 'Lunch', image: '' },
  { name: 'Dinner', image: '' },
  { name: 'Snacks', image: '' },
  { name: 'Smoothies', image: '' },
  { name: 'Desserts', image: '' },
];

const featuredMeals = [
  {
    name: "Avocado Deluxe Toast",
    price: "$12.99",
    calories: 450,
    description: "Sourdough bread topped with mashed avocado, cherry tomatoes, radish, and microgreens.",
    image: ""
  },
  {
    name: "Quinoa Power Bowl",
    price: "$14.50",
    calories: 520,
    description: "A nutrient-packed bowl with quinoa, roasted sweet potatoes, kale, chickpeas, and tahini dressing.",
    image: ""
  },
  {
    name: "Classic Vegan Burger",
    price: "$16.00",
    calories: 680,
    description: "Plant-based patty, lettuce, tomato, vegan cheese, and secret sauce on a whole wheat bun.",
    image: ""
  },
  {
    name: "Berry Antioxidant Smoothie",
    price: "$8.50",
    calories: 280,
    description: "Blend of blueberries, strawberries, spinach, almond milk, and chia seeds.",
    image: ""
  }
];

export default function Home() {
  return (
    <main className={styles.main}>
      <Hero />

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Browse by Category</h2>
          <p className={styles.sectionSubtitle}>Find the perfect meal for any time of day</p>
        </div>
        <div className={styles.categoryGrid}>
          {categories.map((cat) => (
            <CategoryCard key={cat.name} name={cat.name} />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Featured Meals</h2>
          <p className={styles.sectionSubtitle}>Our most popular plant-based dishes</p>
        </div>
        <div className={styles.grid}>
          {featuredMeals.map((meal) => (
            <MealCard key={meal.name} {...meal} />
          ))}
        </div>
      </section>
    </main>
  );
}
