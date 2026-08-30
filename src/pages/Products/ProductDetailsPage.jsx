import Breadcrumb from "../../components/product/Breadcrumb.jsx";
import ProductGallery from "../../components/product/ProductGallery";
import ProductInfo from "../../components/product/ProductInfo";
import ProductFeatures from "../../components/product/ProductFeatures";
import ProductNavigation from "../../components/product/ProductNavigation";
import useApi from "../../api/hooks/useApi.js";
import ApiClient from "../../api/core/ApiClient.js";
import { useParams } from "react-router";
import { useEffect, useState, useContext } from "react";
import { productContext } from "../../context/ProductContext";

const ProductDetailsPage = () => {
  const { productId } = useParams();
  const {loading, error, execute} = useApi();
  const [product, setProduct] = useState(null);
  const { addToCart, cart, increaseQuantity, decreaseQuantity } = useContext(productContext);
  const isInCart = cart.some(item => item.id === Number(productId))
  const cartItem = cart.find(item => item.id === Number(productId))

  useEffect(() => {
    execute(async () => {
      const response = await ApiClient.get(`/products/${productId}`);
      setProduct(response.data);

    });
  }, [productId]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 py-8">

      <Breadcrumb />

      <div className="grid gap-10 lg:grid-cols-2">

        <ProductGallery product={product} />

        <div className="space-y-8">

          <ProductInfo cartItem={cartItem} product={product} addToCart={addToCart} isInCart={isInCart} increaseQuantity={increaseQuantity} decreaseQuantity={decreaseQuantity} />

          <ProductFeatures product={product} />

          <ProductNavigation product={product} />

        </div>

      </div>

    </div>
  );
};

export default ProductDetailsPage;