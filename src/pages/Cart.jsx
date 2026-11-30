import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function Cart() {
    const { cart, removeFromCart, totalPrice } = useCart();

    if (cart.length === 0) {
        return (
            <div className="container">
                <h2>Корзина пуста</h2>
                <Link to="/" className="btn link-btn">Перейти в каталог</Link>
            </div>
        );
    }

    return (
        <div className="container">
            <h2>Ваша корзина</h2>
            <div className="cart-list">
                {cart.map((item) => (
                    <div key={item.id} className="cart-item">
                        <span className="cart-item-title">{item.name}</span>
                        <span className="cart-item-info">
              {item.count} шт. × {item.price} руб. = {item.count * item.price} руб.
            </span>
                        <button
                            className="btn btn-delete"
                            onClick={() => removeFromCart(item.id)}
                        >
                            Удалить
                        </button>
                    </div>
                ))}
            </div>
            <div className="cart-total">
                <h3>Итого: {totalPrice} руб.</h3>
            </div>
        </div>
    );
}