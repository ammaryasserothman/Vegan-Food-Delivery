"use client";

import { use, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/Button';
import NutritionCard from '@/components/NutritionCard';
import IngredientsList from '@/components/IngredientsList';
import { useCart } from '@/context/CartContext';
import styles from './page.module.css';

// Mock Data (In a real app, fetch based on ID)
const productData = {
    id: '1',
    name: "Avocado Deluxe Toast",
    price: "$12.99",
    description: "Our signature sourdough toasted to perfection, topped with creamy smashed avocado, heirloom cherry tomatoes, thinly sliced radish, and a sprinkle of microgreens. Finished with a drizzle of lemon-infused olive oil and sea salt.",
    image: "/images/avocado-toast.png",
    rating: 4.8,
    reviews: 124,
    nutrition: {
        calories: 450,
        protein: 12,
        carbs: 45,
        fats: 22
    },
    ingredients: [
        "Sourdough Bread",
        "Hass Avocado",
        "Cherry Tomatoes",
        "Radish",
        "Microgreens",
        "Lemon Olive Oil",
        "Sea Salt",
        "Chili Flakes"
    ],
    gallery: [
        "/images/avocado-toast.png",
        // placeholders for gallery
        "/images/hero.png"
    ]
};

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    // Unwrap params using React.use() - Next.js 15+ pattern
    const { id } = use(params);
    // Use id to fetch real data in future
    console.log('Fetching product:', id);

    const [quantity, setQuantity] = useState(1);
    const [activeImage, setActiveImage] = useState(productData.image);
    const { addToCart } = useCart();

    const increment = () => setQuantity(q => q + 1);
    const decrement = () => setQuantity(q => Math.max(1, q - 1));

    // Simulating fetching different data based on ID
    // For demo, we just use the same mock data but pretend
    const product = productData;

    const handleAddToCart = () => {
        for (let i = 0; i < quantity; i++) {
            addToCart({
                id: product.id,
                name: product.name,
                price: parseFloat(product.price.replace('$', '')),
                image: product.image
            });
        }
        alert(`Added ${quantity} ${product.name}(s) to cart!`);
    };

    return (
        <main className={styles.main}>
            <div className={styles.breadcrumb}>
                <Link href="/menu">Menu</Link> / <span>{product.name}</span>
            </div>

            <div className={styles.grid}>
                {/* Left Column: Images */}
                <section className={styles.imageSection}>
                    <div className={styles.mainImageContainer}>
                        <Image
                            src={activeImage}
                            alt={product.name}
                            fill
                            className={styles.mainImage}
                            priority
                        />
                    </div>
                    <div className={styles.thumbnails}>
                        {product.gallery.map((img, idx) => (
                            <div
                                key={idx}
                                className={`${styles.thumb} ${activeImage === img ? styles.activeThumb : ''}`}
                                onClick={() => setActiveImage(img)}
                            >
                                <Image src={img} alt="Thumbnail" width={80} height={80} className={styles.thumbImg} />
                            </div>
                        ))}
                    </div>
                </section>

                {/* Right Column: Info */}
                <section className={styles.infoSection}>
                    <div className={styles.header}>
                        <h1 className={styles.title}>{product.name}</h1>
                        <div className={styles.meta}>
                            <span className={styles.rating}>★ {product.rating} ({product.reviews} reviews)</span>
                            <span className={styles.badge}>Vegan</span>
                        </div>
                        <p className={styles.price}>{product.price}</p>
                    </div>

                    <p className={styles.description}>{product.description}</p>

                    <div className={styles.actions}>
                        <div className={styles.quantity}>
                            <button onClick={decrement} className={styles.qtyBtn}>-</button>
                            <span className={styles.qtyValue}>{quantity}</span>
                            <button onClick={increment} className={styles.qtyBtn}>+</button>
                        </div>
                        <Button size="lg" className={styles.addBtn} onClick={handleAddToCart}>Add to Cart</Button>
                        <button className={styles.wishlistBtn}>♡</button>
                    </div>

                    <div className={styles.details}>
                        <NutritionCard {...product.nutrition} />
                        <IngredientsList ingredients={product.ingredients} />
                    </div>
                </section>
            </div>
        </main>
    );
}
