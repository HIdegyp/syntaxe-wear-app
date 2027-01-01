import type { Product } from "@/interface/product";
import {createContext} from "react";
import type { ProductCart } from "./CartProvider";

interface CartContextType {
    cart: ProductCart[];
    addToCart: (product: Product) => void;
    removeItem: (productId: number) => void;
    increment: (product: ProductCart) => void;
    decrement: (product: ProductCart) => void;
}

export const CartContext = createContext({} as CartContextType); 
