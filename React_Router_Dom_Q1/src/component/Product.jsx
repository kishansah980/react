import React from "react"

import{ Link, Outlet} from "react-router-dom";

function Products(){
    return(
        <>
        <h1>Product Pages</h1>

        <Link to="electronics">Electronics</Link> <br></br>
        <Link to="clothing">Clothing</Link> <br></br>
        <Link to="furniture">Furniture</Link>

        <hr/>
        <outlet/>

        </>
    )

}
export default Products;