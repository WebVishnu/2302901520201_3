"use client"
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Premium Wireless Headphones",
      description: "Noise-cancelling headphones with premium sound quality",
      price: 5000,
      image:
        "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      inventory: 5,
      color: "Black",
      cartQty: 1
    },
    {
      id: 2,
      name: "Smart Fitness Tracker",
      description: "Track your fitness goals with this advanced tracker",
      price: 5999.99,
      image:
        "https://images.pexels.com/photos/4397841/pexels-photo-4397841.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      inventory: 8,
      color: "Navy Blue",
      cartQty: 1
    },
    {
      id: 3,
      name: "Portable Bluetooth Speaker",
      description: "High-quality portable speaker with 20 hours of battery life",
      price: 3200.5,
      image:
        "https://images.pexels.com/photos/1279107/pexels-photo-1279107.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      inventory: 12,
      color: "Gray",
      cartQty: 1

    },
    {
      id: 4,
      name: "Ultralight Laptop",
      description: "Powerful and lightweight laptop for professionals",
      price: 59999.99,
      image:
        "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      inventory: 3,
      color: "Silver",
      cartQty: 1

    },
  ])
  const [sum, setSum] = useState(0)
  const [estimatedTax, setEstimatedTax] = useState(0)
  const effectStock = (productId, type, qty) => {
    const updatedProducts = products.map((product) => {
      if (product.id == productId) {
        if (type == "-" && product.cartQty > 1) {
          return {
            ...product, cartQty: product.cartQty - qty
          }
        } else if (type == "+") {
          return {
            ...product, cartQty: (product.inventory > product.cartQty ? product.cartQty + qty : product.cartQty)
          }
        } else {
          return {
            ...product, cartQty: qty
          }
        }
      } else {
        return {
          ...product
        }
      }
    })
    setProducts(updatedProducts)
  }

  const removeProduct = (productId) => {
    setProducts(products.filter(product => (product.id != productId)))
  }


  const calculateSum = () => {
    var sum = 0
    products.map(product => {
      sum += product.price * product.cartQty
    })
    // setSum(sum.toFixed(2))
    return sum.toFixed(2)
  }

  return (
    <div>
      <h1>Shopping cart</h1>
      <p>4 items in the cart</p>

      <div>
        {products.map((product, index) => (<div key={index}>
          <Image height={100} width={100} src={product.image} />
          <div>
            <div>
              <span>
                {product.name}
              </span>
              <span>
                {product.description}
              </span>
              <span>
                {product.color}
              </span>
            </div>
            {product.inventory < 5 &&
              <span>
                Only {product.inventory} left!!
              </span>}
          </div>
          <div>
            <div>
              <button onClick={() => { effectStock(product.id, "-", 1) }}>-</button>
              <input type="number" value={product.cartQty} onChange={(e) => { effectStock(product.id, "-", 5) }} />
              <button onClick={() => { effectStock(product.id, "+", 1) }}>+</button>
            </div>
            <h4>${product.price}</h4>
            <span onClick={() => { removeProduct(product.id) }}>Remove</span>
          </div>
        </div>))}


      </div>
      <div>
        <h2>Order summary</h2>
        <hr />
        <div>
          <span>Items ({products.length})</span>
          <span>${calculateSum()}</span>
        </div>
        <div>
          <span>Shipping & handling</span>
          <span>{Number(calculateSum()) < 4000 ? "100" : "Free"}</span>
        </div>
        <div>
          <span>Estimated Tax</span>
          <span>{estimatedTax}</span>
        </div>
        <hr />
        <div>
          <h4>ORder Total Tax</h4>
          <h4>{calculateSum() + estimatedTax}</h4>
        </div>
        <button>Proceed to checkout</button>
      </div>
    </div>
  );
}
