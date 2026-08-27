import styles from "./index.module.css"
import CartWidget from "../CartWidget/CartWidget.jsx"

function Navbar({cartProductsCounter}){
    return(
        <nav className={styles.navbar}>
            <ul className={styles.links}>
                <li className={styles.link}>Productos</li>
                <li className={styles.link}>Favoritos</li>
                <li className={styles.link}>Ordenes</li>
            </ul>
            <CartWidget cartProductsCounter={cartProductsCounter}/>
        </nav>
    )
}

export default Navbar