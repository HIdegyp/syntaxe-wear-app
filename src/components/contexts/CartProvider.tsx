import { useState } from "react";
import type { Product } from "../../interface/product";
import { CartContext } from "./Cartcontext";



interface CartProviderProps {
    children: React.ReactNode;
}

export interface ProductCart extends Product {
    quantity: number;
}

export function CartProvider({ children }: CartProviderProps) {

    const [cart, setCart] = useState<ProductCart[]>([]);

    //adicionando produto ao carrinho
    function addToCart(product: Product): void {

        const productExists = cart.find((itemInCart) => itemInCart.id === product.id);

        let newCart;

        if (productExists) {
            newCart = cart.map(itemInCart =>
                (itemInCart.id === product.id) ?
                    { ...itemInCart, quantity: itemInCart.quantity + 1 } :
                    itemInCart
            )
        } else {
            newCart = [...cart, { ...product, quantity: 1 }];
        }



        setCart(newCart);
    }

    function removeItem(productId: number): void {
        setCart(cart.filter(itemInCart => itemInCart.id !== productId));
    }


    function increment(product: ProductCart): void {
        updateProductQuantity(product, product.quantity + 1);
    }

    function decrement(product: ProductCart): void {
        updateProductQuantity(product, product.quantity - 1);
    }

    function updateProductQuantity(product: ProductCart, newQuantity: number): void {
        if (newQuantity <= 0) return;
        const productExists = cart.find((itemInCart) => itemInCart.id === product.id);

        if (!productExists) return;


        const newCart = cart.map(itemInCart =>
            (itemInCart.id === product.id) ?
                { ...itemInCart, quantity: newQuantity } :
                itemInCart
        )
        setCart(newCart);
    }


    return (
        <CartContext.Provider value={{
            cart,
            addToCart,
            removeItem,
            increment,
            decrement
        }}>
            {children}
        </CartContext.Provider>
    );
}