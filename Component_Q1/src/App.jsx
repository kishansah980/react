import React from 'react'


function App(){
const products = [
  { id: 1, name: "Laptop", price: 55000, category: "Electronics" },
  { id: 2, name: "Shoes", price: 2000, category: "Fashion"  },
  { id: 3, name: "Watch", price: 3500, category: "Accessories" },
  { id: 4, name: "Phone", price: 30000, category: "Electronics" }
];

return(
  <div style={{backgroundColor:"white"}}>
    <h1>Product Dashboard</h1>

    {
      products.map((product)=>(
        <div style={{border:"2px solid black", margin:"2px", color:"black", textAlign:"center"}}>
          <h2>{product.name}</h2>
          <h2>{product.price}</h2>
          <h2>{product.category}</h2>
           <h3
           style={{color: product.price > 30000? "red" : "black"}}
           >
            {
              product.price > 30000 ? "primium product" : "Regular Product"
            }
           </h3>
        </div>
      ))
    }

  </div>
)

}
export default App