import React, { createContext, useContext, useEffect, useState } from "react";
import useApi from "../api/hooks/useApi";
import ApiClient from "../api/core/ApiClient";
import { authContext } from "./AuthContext";
import { toast } from "react-toastify";

export const productContext = createContext();

const ProductContext = ({ children }) => {
  const { loading, error, execute } = useApi();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(new Set());

  const [isCartOpen, setIsCartOpen] = useState(false);

const openCart = () => setIsCartOpen(true);

const closeCart = () => setIsCartOpen(false);

  const {
    registeredUsers,
    setRegisteredUsers,
    loggedInUser,
    setLoggedInUser,
  } = useContext(authContext);

  const [cart, setCart] = useState(loggedInUser?.cart || []);

  useEffect(() => {
    execute(async () => {
      const response = await ApiClient.get("/products");

      setProducts(response.data);

      const uniqueCategories = new Set();

      response.data.forEach((product) => {
        uniqueCategories.add(product.category);
      });

      setCategories(uniqueCategories);
    });
  }, []);

  useEffect(() => {
    if (!loggedInUser || registeredUsers.length === 0) return;

    const updatedUsers = registeredUsers.map((user) => {
      if (user.email === loggedInUser.email) {
        return {
          ...user,
          cart,
        };
      }

      return user;
    });

    const updatedLoggedInUser = {
      ...loggedInUser,
      cart,
    };

    setRegisteredUsers(updatedUsers);
    setLoggedInUser(updatedLoggedInUser);

    localStorage.setItem(
      "registeredUsers",
      JSON.stringify(updatedUsers)
    );

    localStorage.setItem(
      "loggedInUser",
      JSON.stringify(updatedLoggedInUser)
    );
  }, [cart]);

  const addToCart = (product) => {
    const exists = cart.find((item) => item.id === product.id);


    if (exists) return;

    setCart((prev) => [
      ...prev,
      {
        ...product,
        quantity: 1,
      },
    ]);
  };

  const increaseQuantity = (productId) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  const decreaseQuantity = (productId) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id !== productId) return item;

          if (item.quantity === 1) return null;

          return {
            ...item,
            quantity: item.quantity - 1,
          };
        })
        .filter(Boolean)
    );
  };

  const clearCart = () => {
    setCart([]);
    toast.success("Cart cleared successfully");
  }

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  return (
    <productContext.Provider
      value={{
        products,
        categories,
        loading,
        error,
        cart,
        isCartOpen,
        openCart,
        closeCart,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </productContext.Provider>
  );
};

export default ProductContext;