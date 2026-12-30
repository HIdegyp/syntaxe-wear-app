import { useState } from 'react';
import IconCart from '../../assets/images/icon-cart.png';
import MensTreeDasher from '../../assets/images/tree-dasher-2-natural-black-boyal-blue.webp';
import MensTreeRunnerNz from '../../assets/images/tree-runner-nz-weathered-brown.webp';
import MensWoolCruiser from '../../assets/images/wool-cruiser-burgundy.webp';
import MensWoolCruiserSlipOn from '../../assets/images/wool-cruiser-slip-on-dark-grey.webp';
import MensWoolCruiserWaterproof from '../../assets/images/wool-cruiser-waterproof-natural-black.webp';
import { formatCurrency } from '@/helpers/format-currency';

const productsInCart = [
    { id: 1, name: 'Tênis Urbano', price: 249.9, quantity: 1, image: MensTreeDasher },
    { id: 2, name: 'Tênis Casual', price: 189.9, quantity: 1, image: MensTreeRunnerNz },
    { id: 3, name: 'Bota Adventure', price: 329.9, quantity: 1, image: MensWoolCruiser },
    { id: 4, name: 'Tênis Esportivo', price: 279.9, quantity: 1, image: MensWoolCruiserSlipOn },
    { id: 5, name: 'Tênis Aquático', price: 399.9, quantity: 1, image: MensWoolCruiserWaterproof },
];

export const ShoppingCart = () => {
    const [cartIsOpen, setCartIsOpen] = useState<boolean>(false);

    return (
        <>
            <button className="cursor-pointer" onClick={() => setCartIsOpen(!cartIsOpen)}>
                <img src={IconCart} alt="Carrinho de Compras" />
            </button>

            <div className={`${cartIsOpen ? "bg-black/70 visible" : "w-0 bg-transparent invisible"} fixed top-0 bottom-0 left-0 right-0`}
                onClick={() => setCartIsOpen(false)}>

                <div className={`${cartIsOpen ? "translate-x-0" : "translate-x-full"} absolute top-0 right-0 bottom-0 bg-white p-6 transition-all duration-500 ease-in-out `} onClick={(e) => e.stopPropagation}>

                    <header className="flex  items-center justify-between px-5">
                        <p className="text-2xl">
                            ({productsInCart.length})
                            Carrinho
                        </p>
                        <button className="text-xl cursor-pointer" onClick={() => setCartIsOpen(!cartIsOpen)}>
                            X
                        </button>
                    </header>

                    <ul className="px-4 py-4 overflow-y-auto scrollbar-hide::-webkit-scrollbar h-[cal(100%_-_140px)] flex flex-col gap-4">
                        {productsInCart.map(product => (
                            <li key={product.id} className="flex flex-col gap-1 px-6 ">
                                <button className="self-end text-xl cursor-pointer">X</button>

                                <div className="flex gap-4">
                                    <img src={product.image} alt={product.name} className="w-16 h-16" />
                                </div>

                                <div className="flex flex-col items-start ">
                                    <p className="mb-1 text-sm">{product.name}</p>
                                    <p className="mb-1 text-sm">{product.quantity}Quantidade:
                                    </p>

                                    <p className="mb-3.5">
                                        <span className="font-bold mr-1.5">
                                            {formatCurrency(product.price * product.quantity)}
                                        </span>
                                        á vista 
                                    </p>

                                    <div className="border flex gap-6 py-1 px-3">
                                        <button className="cursor-pointer">-</button>
                                        <p>{product.quantity}</p>
                                        <button className="cursor-pointer">+</button>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <footer className="absolute bottom-0 w-full h-[100px] p-4">
                        <button className="w-full h-full bg-black text-white
                        rounded-xs cursor-pointer hover:bg-gray-800">fechar pedido
                            
                        </button>
                    </footer>
                </div>
            </div>
        </>
    )
}