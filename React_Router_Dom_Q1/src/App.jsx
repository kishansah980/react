import React from "react"
import{BrowserRouter, Routes, Route} from "react-router-dom";

import Clothing from "./component/Clothing";
import Products from "./component/Product";
import Electronics from "./component/Electronics";
import Furniture from "./component/Furniture";


function App(){
  return(
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Products />} />
          <Route path='/electronics' element={<Electronics />} />
          <Route path='/clothing' element={<Clothing />} />
          <Route path='/furniture' element={<Furniture />} />
          
        </Routes>
      </BrowserRouter>

    </>
  )
}
export default App