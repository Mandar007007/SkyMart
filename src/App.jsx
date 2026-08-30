import React from 'react'
import Routes from './routes/Routes'
import AuthContext from './context/AuthContext'
import ProductContext from './context/ProductContext'

const App = () => {
  return (
    <AuthContext>
      <ProductContext>
        <Routes />
      </ProductContext>
    </AuthContext>  
  )
} 

export default App