import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import styles from './ProductCard.module.css'
import drakengard3 from './assets/drakengard3.png'
import eldenRing from './assets/eldenRing.png'
import acZero from './assets/acZero.png'
import mhWilds from './assets/mhwilds.jpg'
import ac6 from './assets/ac6.jpg'

function ProductCard({name, image, price}) {
    const [counter, setCounter] = useState(0);
    return (
        <div className={styles.Card}>
            <h3 className={styles.Title}> {name}</h3>
            <img className={styles.Img} src={image}/>
            <p className={styles.Price}> цена: {price} руб.</p>
            <p className={styles.Counter}>Кол-во товара в корзине: {counter}</p>

            <div className={styles.BtnGroup}>
                <button className={styles.CartBtn} onClick={() => setCounter(counter + 1)}>Добавить товар в корзину</button>
                <button className={styles.CartBtn} onClick={() => setCounter(counter > 0 ? counter - 1: 0)}>Убрать один товар из корзины</button>
                <button className={styles.CartBtn} onClick={() => setCounter(0)}>Убрать товар из корзины</button>
            </div>
        </div>
    )
}

function App() {
    return (
        <div>
            <ProductCard name={"CD ключ Elden Ring"}
                         image={eldenRing}
                         price={2900}/>

            <ProductCard name={"CD ключ Drakengard 3"}
                         image={drakengard3}
                         price={1200}/>

            <ProductCard name={"CD ключ Ace combat zero"}
                         image={acZero}
                         price={1000}/>

            <ProductCard name={"CD ключ Armored core VI Fires of Rubicon"}
                         image={ac6}
                         price={2400}/>

            <ProductCard name={"CD ключ Monster hunter wilds"}
                         image={mhWilds}
                         price={2000}/>
        </div>
    )
}

export default App
