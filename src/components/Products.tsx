import useProducts from "./hooks/useProduct";
import useCart from "./hooks/useCart";
import type { ReactElement } from "react";
import Product from "./Product";
import type { useProductContextType } from "./context/ProductProvider";

const Products = () => {
  const { products }: useProductContextType = useProducts();
  const { dispatch, REDUCER_ACTIONS, sortItems } = useCart();
  console.log(Products);

  let pageContent: ReactElement | ReactElement[] = <p>Loadig...</p>;

  if (products?.length) {
    pageContent = products.map((product) => {
      const inCart: boolean = sortItems.some(
        (item) => item.sku === product.sku
      );

      return (
        <Product
          key={product.sku}
          product={product}
          dispatch={dispatch}
          REDUCER_ACTIONS={REDUCER_ACTIONS}
          inCart={inCart}
        />
      );
    });
  }

  return <main className="main main--products">{pageContent}</main>;
};

export default Products;
