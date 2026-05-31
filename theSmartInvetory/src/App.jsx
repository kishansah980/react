import React from 'react'

function App(){
const products = [
  { id: 101, name: "Laptop", price: 85000, category: "Electronics", stock: 15 },
  { id: 102, name: "Office Chair", price: 12000, category: "Furniture", stock: 0 },
  { id: 103, name: "Smart Watch", price: 5000, category: "Electronics", stock: 4 },
  { id: 104, name: "Desk Lamp", price: 1500, category: "Furniture", stock: 8 },
  { id: 105, name: "Mechanical Keyboard", price: 7000, category: "Electronics", stock: 25 },
  { id: 106, name: "Gaming Mouse", price: 3500, category: "Electronics", stock: 2 }
];


return(
  <>
  <h1>Smart Inventory Dashboard</h1> 

  

  <table border='1'>
    <thead>
      <tr>
        <th>Name</th>
        <th>Category</th>
        <th>Price</th>
        <th>Stock</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      {
        products.map((product)=>(
          <tr
            key={product.id}
            style={{
              color:
              product.stock === 0 ? "red" : product.stock >= 1 && product.stock <= 10 ? "orange" : product.price > 50000 ? "green": "black",
              fontStyle: 
              product.stock === 0? "italic" : "normal"
            }}
            >
              <td>{product.name}</td>
              <td>{product.category}</td>
              <td>{product.price}</td>
              <td>{product.stock}</td>

              <td>
                {product.stock > 10 ? "In Stock": product.stock >=1 && product.stock <= 10 ? "Limited Stock" : "Out of Stock"}
              </td>
          </tr>
        ))
      }
    </tbody>
  </table>

     <h2>Statistics</h2>

      <div>
        Total Items in Catalog:
        {products.length}
         <br></br>
        Average Product Price:

        {
          products.reduce((sum,product)=>
          sum + product.price,0)/products.length
        }

      </div>
      <div>
        <h2>Premium Products</h2>
        {
          products.filter((p)=> p.price>10000).map((p)=>(
            <p>{p.name}</p>
          ))
        }
      </div>
      <div>
        <h2>Electronics Clearance</h2>
        {
          products.filter((p)=> p.category === "Electronics" && p.stock < 5 ).map((p)=>(
            <p>{p.name} - {p.stock}</p>
          ))
        }
      </div>

  </>
)
}

export default App


