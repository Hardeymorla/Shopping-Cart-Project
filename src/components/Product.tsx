import type { ReactElement } from "react";
import type { ReducerAction, ReducerActionType } from "./context/CartProvider";
import type { ProductType } from "./context/ProductProvider";

type PropsType = {
  product: ProductType;
  dispatch: React.ActionDispatch<[action: ReducerAction]>;
  REDUCER_ACTIONS: ReducerActionType;
  inCart: boolean;
};

const Product = ({
  product,
  dispatch,
  REDUCER_ACTIONS,
  inCart,
}: PropsType): ReactElement => {
  const img: string = new URL(
    `../images/${product.sku}.jpg`,
    import.meta.url
  ).href
  console.log(img)

  const addToCart = () => {
    dispatch({
      type: REDUCER_ACTIONS.ADD,
      payload: {
        ...product,
        qty: 1,
      },
    });
  };

  const itemInCart = inCart ? "-> item in caart √" : null;

  const content = (
    <article className="product">
      <h3>{product.name}</h3>
      <img src={img} alt={product.name} className="product__img" />
      <p>
        {new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        }).format(product.price)}
        <span>{itemInCart}</span>
      </p>
      <button onClick={addToCart}>Add to Cart</button>
    </article>
  );

  return content;
};

export default Product;
