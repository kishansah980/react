import React, {useState, useEffect} from 'react'

function App(){
  //for all rpoduct
  const [products, setProducts] = useState([]);
  //for selected product
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  useEffect(()=>{
    fetch("https://fakestoreapi.com/products")
    .then((res) => res.json())
    .then((data)=> {
      setProducts(data);
    });
  },[]);
  return (
    <div>

      <h1>Product Dropdown Viewer</h1>

      <select

        onChange={(e) => {

          const product = products.find(
            (p) => p.id == e.target.value
          );

          setSelectedProduct(product);

        }}

      >

        <option>
          Select Product
        </option>

        {

          products.map((product) => (

            <option
              key={product.id}
              value={product.id}
            >

              {product.title}

            </option>

          ))

        }

      </select>

      <hr />

      {

        selectedProduct

          ?

          <div>

            <img
              src={selectedProduct.image}
              alt="product"
              width="200"
            />

            <h2>
              {selectedProduct.title}
            </h2>

            <h3>
              Category:
              {selectedProduct.category}
            </h3>

            <h3>
              Price:
              ${selectedProduct.price}
            </h3>

            <p>
              {selectedProduct.description}
            </p>

          </div>

          :

          <h2>
            Select a product to view details
          </h2>

      }

    </div>
  );

}
export default App
