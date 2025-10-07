import { useState, type ReactElement } from "react";
import useCart from "./hooks/useCart";
import CartItem from "./CartItem";

const Cart = () => {
  const { dispatch, REDUCER_ACTIONS, totalItems, totalPrice, sortItems } =
    useCart();
  const [confirm, setConfirm] = useState(false);

  const onSubmit = () => {
    dispatch({ type: REDUCER_ACTIONS.SUBMIT });
    setConfirm(true);
  };
  const cartContent: ReactElement = confirm ? (
    <h2>Thank you for your Order</h2>
  ) : (
    <>
      <h2 className="offscreen">Cart</h2>
      <ul className="cart">
        {sortItems.map((item) => {
          return (
            <CartItem
              key={item.sku}
              item={item}
              dispatch={dispatch}
              REDUCER_ACTIONS={REDUCER_ACTIONS}
            />
          );
        })}
      </ul>
      <div className="cart__totals">
        <p>total Items: {totalItems}</p>
        <p>total Price: {totalPrice}</p>
        <button
          className="cart__submit"
          disabled={!totalItems}
          onClick={onSubmit}
        >
          Place Order
        </button>
      </div>
    </>
  );

  return (
    <main className="main main--cart">{cartContent}</main>
  )
};

export default Cart;
