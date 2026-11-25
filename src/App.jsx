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
    // const [text, setText] = useState('')
    // function handleChange(e) {
    //     setText(e.target.value)//автоматически ставит содержание в перменную text
    // }
    //
    // function handleSubmit(e) {
    //     e.preventDefault()//предотвращает обновление страницы, чтобы локальные данные не пропадали
    //     alert(`Отправлено: ${text}`)//выводит содержание переменной text
    // }
    // return (
    //     <div>
    //         <form onSubmit={handleSubmit}>
    //             <input type="text" value={text} onChange={handleChange}/>
    //             <button type="submit">Отправить</button>
    //         </form>
    //     </div>
    // )
  //счётчик, setCount - функция для изменения, useState изначальное состояние
  // const [count, setCount] = useState(0)
  //
  // /* создаётся функция для возвращения значения переменной*/
  // function hello() {
  //   const name = "asdasd"
  //   return <h1> Hello, {name}</h1>
  // }
  //
  // function Welcome(props) {
  //   return <p>Hello, {props.name}</p>
  // }
  //
  // /* {hello()} - вызывает функцию*/
  // return (
  //     <div>
  //       <h1> dsadsds</h1>
  //       <h1>{hello()}</h1>
  //
  //       <Welcome name = "dasds"/>
  //       <Welcome name = "dsdvvvvv"/>
  //
  //       <p>Счётчик: {count}</p>
  //       <button onClick={()=>setCount(count+1)}>+1</button>
  //       <button onClick={()=>setCount(count-1)}>-1</button>
  //       <button onClick={()=>setCount(0)}>0</button>
  //     </div>
  // )
}

export default App
