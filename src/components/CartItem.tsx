import type { ChangeEvent, ReactElement } from "react";
import type { CartItemType, ReducerAction, ReducerActionType } from "./context/CartProvider";

type PropsType = {
    item: CartItemType
    dispatch: React.ActionDispatch<[action: ReducerAction]>;
    REDUCER_ACTIONS: ReducerActionType;

}

const CartItem = ({ item, dispatch, REDUCER_ACTIONS }: PropsType): ReactElement => {
    
    const img: string = new URL(
        `../images/${item.sku}.jpg`,
        import.meta.url
    ).href

    console.log("This is cart image " + img)
    
    const lineTotal:number = (item.qty + item.price)

    const highestQty:number = 20 > item.qty 
        ? 20 : item.qty
    const optionValues:number[] = [...Array(highestQty).keys()]
        .map(i => i + 1)
    const options: ReactElement[] = optionValues.map(val => {
        return <option key={`opt${val}`} value={val}>{ val}</option>
    })

    const onChangeQty = (e:ChangeEvent<HTMLSelectElement>) => {
        dispatch({type: REDUCER_ACTIONS.QUANTITY, payload: {
            ...item, qty: Number(e.target.value)
        }})
    }

    const onRemove = () => {
        dispatch({type: REDUCER_ACTIONS.REMOVE, payload: item})
    }

    const cartItemContent = (
        <li className="cart__item">
            <img src={img} alt={item.name} className="cart__img" />
            <div aria-label="Item Name">{item.name}</div>
            <div aria-label="Item Price">
                {new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
                }).format(item.price)}
            </div>
            <label htmlFor="itemQTY" className="offscreen">Item Quantity</label>
            <select name="itemQty" id="itemQty" className="cart__select" aria-label="Item Quantity"
                value={item.qty} onChange={onChangeQty}>{options}
            </select>
            <div className="cart__item-subtotal" aria-label="Line Item Subtotal">
                {new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
                }).format(lineTotal)}
            </div>
            <button className="cart__button" aria-label="Remove Item from Cart"
                title="Remove Item from Cart" onClick={onRemove}>Х</button>
        </li>

    )
  return cartItemContent

}

export default CartItem
