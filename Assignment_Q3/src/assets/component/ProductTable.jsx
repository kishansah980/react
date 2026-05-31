import React from 'react'

function ProductTable({products}){
    return(
        <>
        <table border="1">
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Product Name</th>
                    <th>Price</th>
                    <th>Category</th>
                    <th>Rating</th>
                    <th>Images</th>
                </tr>
            </thead>
            <tbody>
                {
                    products.map((product)=>(
                        <tr key={product.id}>
                            <td>{product.id}</td>
                            <td>{product.title}</td>
                            <td>{product.price}</td>
                            <td>{product.category}</td>
                            <td>{product.rating.rate}</td>
                            <td>
                        <img
                            src={product.image}
                            alt="product"
                            width="100"
                        />
                         </td>
                            
                        </tr>
                    ))
                }
            </tbody>
        </table>
        </>
    )
}

export default ProductTable;