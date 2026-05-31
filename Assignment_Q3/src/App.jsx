import React,{useState, useEffect} from 'react'
import ProductTable from "./assets/component/ProductTable"

function App(){
  //store product
  const[products, setProduct] = useState([]);
  //stores error
  const[error, setError] = useState("");
  //stores Sorting option 
  const[sortTypes, setSortTypes] = useState("");

  //fetch data
  useEffect(()=>{
    fetch("https://fakestoreapi.com/products")
    .then((res)=> res.json())
    .then((data)=> { 
      setProduct(data)
    })
    .catch(()=>{
      setError("Failed to load products")
    })
  },[]);

  //sorting logic 
  const sortedProduct = [...products].sort((a,b)=>{
    if(sortTypes === "LowToHigh"){
      return a.price-b.price;
    }
    else if(sortTypes === "HighToLow"){
      return b.price-a.price;
    }else return 0;
  });
  return (
    <>
    <h1>E-commerce Product Dashboard</h1>
    <select onChange = {(e)=>setSortTypes(e.target.value)}>
      <option value="">Select Sorting</option>
      <option value="LowToHigh">
          Price Low to High
        </option>

        <option value="HighToLow">
          Price High to Low
        </option>

      </select>

      {
        error ? <h1>{error}</h1> : <ProductTable products={sortedProduct}/>
      }
    </>
  )
}
export default App