import styles from "./index.module.css"
import CardProduct from "../CardProduct/CardProduct.jsx"


function CardsProductsContainer({products,addProductToCart}){
    return(
    <div className={styles.container}>
      {products.map(product => <CardProduct key={product.id} addProductToCart={addProductToCart} title={product.title} price={product.price}/>)}
    </div>
    )
}

export default CardsProductsContainer