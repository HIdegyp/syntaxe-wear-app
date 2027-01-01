import { CardProducts } from "../CardProducts";
import type { Product } from "../../interface/product";


interface ProductsListProps {
    products: Product[];
}

export const ProductsList = ({ products }: ProductsListProps) => {
    return (
        <section className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(350px,1fr))] mb-10">
            {products.map((product) => (
               <CardProducts key={product.id} product={product} />
            ))}
          
        </section>
    );
};