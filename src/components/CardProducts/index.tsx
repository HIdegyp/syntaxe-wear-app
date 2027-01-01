import type { Product } from "@/interface/product"
import { Link } from "@tanstack/react-router";
import { MdAddShoppingCart } from "react-icons/md";
import { CartContext } from "../contexts/Cartcontext";
import { useContext } from "react";

interface ProductCardProps {
    product: Product;
}

export const CardProducts = ({product}: ProductCardProps) => {

    const { addToCart }=useContext(CartContext);

    return (
         <div className="bg-white rounded-2xl shadow-md">
                            <Link to="/products/$productId" params={{ productId: String(product.id) }}>
                                <img className="w-full max-h-[400px] object-cover rounded-md mb-2" src={product.image} alt={product.name} />
                            </Link>
        
                            <div className= " text-black rounded-2xl p-4">
                                {product.name}
        
        
        
        
                                <h3 className="text-lg font-semibold">{product.name}</h3>
                                <p>{product.color}</p>
        
                                <div className="flex justify-between mt-2.5">
                                    <p className="font-semibold">R${product.price},00</p>
        
                                    <button className="cursor-pointer" onClick={() => addToCart(product)}>
                                        <MdAddShoppingCart className="w-6 h-6" />
                                    </button>
                                </div>
                            </div>
                        </div>
        
    )
}