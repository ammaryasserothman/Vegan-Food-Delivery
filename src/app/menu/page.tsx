import FilterSidebar from "@/components/FilterSidebar";
import MenuToolbar from "@/components/MenuToolbar";
import MealCard from "@/components/MealCard";
import styles from "./page.module.css";

const menuItems = [
    { id: '1', name: "Avocado Deluxe Toast", price: "$12.99", calories: 450, description: "Sourdough bread topped with mashed avocado, cherry tomatoes, radish, and microgreens." },
    { id: '2', name: "Quinoa Power Bowl", price: "$14.50", calories: 520, description: "A nutrient-packed bowl with quinoa, roasted sweet potatoes, kale, chickpeas, and tahini dressing." },
    { id: '3', name: "Classic Vegan Burger", price: "$16.00", calories: 680, description: "Plant-based patty, lettuce, tomato, vegan cheese, and secret sauce on a whole wheat bun." },
    { id: '4', name: "Berry Antioxidant Smoothie", price: "$8.50", calories: 280, description: "Blend of blueberries, strawberries, spinach, almond milk, and chia seeds." },
    { id: '5', name: "Zucchini Noodle Pasta", price: "$13.50", calories: 320, description: "Fresh zucchini noodles tossed with homemade basil pesto and pine nuts." },
    { id: '6', name: "Spicy Tofu Stir-fry", price: "$15.00", calories: 480, description: "Crispy tofu cubes with broccoli, bell peppers, and snap peas in a spicy ginger sauce." },
];

export default function MenuPage() {
    return (
        <main className={styles.main}>
            <div className={styles.header}>
                <h1 className={styles.title}>Our Menu</h1>
                <p className={styles.subtitle}>Explore our chef-curated plant-based dishes.</p>
            </div>

            <div className={styles.content}>
                <div className={styles.sidebar}>
                    <FilterSidebar />
                </div>

                <div className={styles.gridContainer}>
                    <MenuToolbar />
                    <div className={styles.grid}>
                        {menuItems.map((item) => (
                            <MealCard key={item.id} {...item} />
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}
