import ProductCard from '../components/ProductCard';

import drakengard3 from '../assets/drakengard3.png';
import eldenRing from '../assets/eldenRing.png';
import acZero from '../assets/acZero.png';
import mhWilds from '../assets/mhwilds.jpg';
import ac6 from '../assets/ac6.jpg';

const PRODUCTS = [
    { id: 1, name: 'CD ключ Elden Ring', price: 2900, image: eldenRing },
    { id: 2, name: 'CD ключ Drakengard 3', price: 1200, image: drakengard3 },
    { id: 3, name: 'CD ключ Ace combat zero', price: 1000, image: acZero },
    { id: 4, name: 'CD ключ Armored core VI', price: 2400, image: ac6 },
    { id: 5, name: 'CD ключ Monster hunter wilds', price: 2000, image: mhWilds },
];

export default function Catalog() {
    return (
        <div className="container">
            <h2>Каталог товаров</h2>
            <div className="catalog-grid">
                {PRODUCTS.map((prod) => (
                    <ProductCard key={prod.id} product={prod} />
                ))}
            </div>
        </div>
    );
}