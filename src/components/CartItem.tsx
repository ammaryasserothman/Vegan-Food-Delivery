import Image from 'next/image';
import styles from './CartItem.module.css';

interface CartItemProps {
    id: string;
    name: string;
    price: number;
    image: string;
    quantity: number;
    onUpdateQuantity: (id: string, qty: number) => void;
    onRemove: (id: string) => void;
}

const CartItem: React.FC<CartItemProps> = ({ id, name, price, image, quantity, onUpdateQuantity, onRemove }) => {
    return (
        <div className={styles.item}>
            <div className={styles.imageContainer}>
                <Image src={image} alt={name} width={80} height={80} className={styles.image} />
            </div>

            <div className={styles.info}>
                <h4 className={styles.name}>{name}</h4>
                <p className={styles.price}>${price.toFixed(2)}</p>
            </div>

            <div className={styles.controls}>
                <div className={styles.quantity}>
                    <button
                        className={styles.qtyBtn}
                        onClick={() => onUpdateQuantity(id, quantity - 1)}
                    >-</button>
                    <span className={styles.qtyValue}>{quantity}</span>
                    <button
                        className={styles.qtyBtn}
                        onClick={() => onUpdateQuantity(id, quantity + 1)}
                    >+</button>
                </div>

                <button className={styles.removeBtn} onClick={() => onRemove(id)}>
                    Remove
                </button>
            </div>

            <div className={styles.total}>
                ${(price * quantity).toFixed(2)}
            </div>
        </div>
    );
};

export default CartItem;
