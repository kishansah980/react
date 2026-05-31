import React from 'react'
import WelcomeMessage from './Component/WelcomeMessage'

function App(){
  return(
<>
<WelcomeMessage name="Alice" language="en" />
<WelcomeMessage name="Chloe" language="fr" />

</>
  )
}
export default App