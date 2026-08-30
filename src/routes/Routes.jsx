import React from 'react'
import { Navigate, Routes as ReactRoutes, Route } from 'react-router'
import LoginPage from '../pages/auth/LoginPage'
import AuthLayout from '../layouts/AuthLayout'
import RegisterPage from '../pages/auth/RegisterPage'
import HomePage from '../pages/Home/HomePage'
import ProtectedRoutes from './ProtectedRoutes'
import MainLayout from '../layouts/MainLayout'
import ProductsPage from '../pages/Products/ProductsPage'
import CartPage from '../pages/Cart/CartPage'
import ProductDetailsPage from '../pages/Products/ProductDetailsPage'


const Routes = () => {
  return (
        <ReactRoutes>
        <Route path="/" element={<ProtectedRoutes><HomePage /></ProtectedRoutes>} />
        <Route path="/auth" element={<AuthLayout />}>
          <Route index element={<Navigate to="login" replace />} />

          <Route path="login" element={<LoginPage />} />

          {/* Later */}
          <Route path="register" element={<RegisterPage />} />
        </Route>

      {/* Main Application */}

      <Route
        element={
          <ProtectedRoutes>
              <MainLayout />
          </ProtectedRoutes>
        }
      >
        <Route index element={<HomePage />} />

              {/* Products Route  */}

      <Route path="products">
    <Route index element={<ProductsPage />} />

    <Route
        path=":productId"
        element={<ProductDetailsPage />}
    />
  </Route>

        <Route
          path="cart"
          element={<CartPage />}
        />
      </Route>

        </ReactRoutes>
  )
}

export default Routes