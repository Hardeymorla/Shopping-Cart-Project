import { useContext } from "react";
import cartContext, { type UseCartContextType } from "../context/CartProvider";

const useCart = (): UseCartContextType => {
    return useContext(cartContext)
}

export default useCart