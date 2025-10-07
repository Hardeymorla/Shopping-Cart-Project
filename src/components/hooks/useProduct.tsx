import { useContext } from "react"
import productsContext, { type useProductContextType } from "../context/ProductProvider"

const useProducts = (): useProductContextType => {
    return useContext(productsContext)        
}

export default useProducts
