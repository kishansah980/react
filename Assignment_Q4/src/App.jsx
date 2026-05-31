import React, {useState}from 'react'

function App(){
const products = [
  {
    id: 1,
    name: "Laptop",
    category: "Electronics",
    price: 50000
  },
  {
    id: 2,
    name: "T-Shirt",
    category: "Clothing",
    price: 1200
  },
  {
    id: 3,
    name: "Mobile",
    category: "Electronics",
    price: 30000
  },
  {
    id: 4,
    name: "Jeans",
    category: "Clothing",
    price: 2000
  }
];
//checkbox states
const [electronic, setElectronic] = useState(false);
const [clothing, setClothing] = useState(false);
// filtering products
const filteredProduct = products.filter((product)=>{
  //no checkedbox selected 
  if(!electronic && !clothing) return true;
  //electronic select
  if(electronic && product.category === "Electronics") return true
  //cloth select
  if(clothing && product.category === "Clothing"){
    return true
  } 
  return false
});
return(
  <>
  <h1>Product Category Filter</h1>
  <label>
    <input
    type="checkbox"
    checked={electronic}
    onChange={(e)=> setElectronic(e.target.checked)}
    />
  </label>

  <label>
    <input 
    type="checkbox"
    checked={clothing}
    onChange={(c)=> setClothing(c.target.checked)}
    />
  </label>

<table>
  <thead>
    <tr>
      <th>Id</th>
      <th>NAme</th>
      <th>Category</th>
      <th>Price</th>
    </tr>
  </thead>
<tbody>
  {
    filteredProduct.map((product)=>(
   <tr key={product.id}>

  <td>{product.id}</td>
 <td>{product.name}</td>
 <td>{product.category}</td>
 <td>{product.price}</td>

</tr>
    ))
  }
</tbody>


</table>


  </>
)
}
export default App