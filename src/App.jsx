import Navbar from "./components/Navbar/Navbar.jsx"
import Footer from "./components/Footer/Footer.jsx"
import CardsProductsContainer from "./components/CardsProductsContainer/CardsProductsContainer.jsx"
import { useState } from "react"

function App (){

  const [products,setProducts] = useState([
      {id:1,title:"Heladera",price:1200000},
      {id:2,title:"Lavarropas",price:400000},
      {id:3,title:"Cocina",price:500000}
  ])

  const [cart,setCart] = useState([])
  const [cartProductsCounter, setCartProductsCounter] = useState(0)
  const [orders,setOrders] = useState([])
  

  const incrementCounter = () =>{
    setCartProductsCounter(cartProductsCounter + 1)
  }

  const addProductToCart = (title,price) =>{
        incrementCounter()
        setCart([...cart,{title,price,quantity:1}])
  }



  return(
  <div>
    <Navbar cartProductsCounter={cartProductsCounter}/>
    <CardsProductsContainer products={products} addProductToCart={addProductToCart}   />
    <Footer/>
  </div>
)
}

export default App