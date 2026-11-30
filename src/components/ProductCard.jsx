import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
    const { addToCart } = useCart();
    const navigate = useNavigate();

    const handleAdd = () => {
        addToCart(product);
    };

    return (
        <div className="card">
            <img src={product.image} alt={product.name} className="card-img" />
            <h3 className="card-title">{product.name}</h3>
            <p className="card-price">{product.price} руб.</p>
            <div className="btn-group">
                <button className="btn" onClick={handleAdd}>
                    В корзину
                </button>
                <button className="btn btn-secondary" onClick={() => { handleAdd(); navigate('/cart'); }}>
                    Купить сразу
                </button>
            </div>
        </div>
    );
}