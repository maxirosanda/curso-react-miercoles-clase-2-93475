import styles from "./index.module.css"

function CardProduct ({title,price,addProductToCart}){
 
    return(
    <div className={styles.card}>
        <h3>{title}</h3>
        <p>{price}</p>
        <button onClick={()=> addProductToCart(title,price)}>Agregar al carrito</button>
    </div>
    )
}

export default CardProduct