import { createFileRoute, Link } from '@tanstack/react-router'
import { products } from '@/mocks/products'
import { formatCurrency } from '@/helpers/format-currency'
import { CartContext } from '@/components/contexts/Cartcontext'
import { useContext } from 'react'

export const Route = createFileRoute('/_app/products/$productId')({
  component: RouteComponent,
})



function RouteComponent() {
 const {addToCart} = useContext(CartContext)
  const { productId } = Route.useParams()

  const filteredProduct = products.find(product => product.id === Number(productId))

  const originalPrice = filteredProduct?.price ?? 0;
  const discuntPrice = originalPrice * 0.9;

  const inInstallmentsPrice = originalPrice / 8;

  if(!filteredProduct) return;

  return (
    <section className='container mb-10 pt-44 md:px-10 mb-10'>
      <nav className="text-black text-sm mb-15 ml-5">

        <Link to="/">Home</Link> {""}
        <Link to="/products">Produtos</Link> {""}
        <span className="font-semibold">{filteredProduct?.name}</span>
      </nav>

      <div className='flex justify-center gap-11'>
        <img src={filteredProduct?.image} alt={filteredProduct?.name} className='w-[500px] bg-white rounded-2xl' />

        <div className="text-black">
          <h1 className="text-4xl font-bold mb-1">{filteredProduct?.name}</h1>


          <p className="mb-2">
            cor: {filteredProduct?.color}
          </p>

          <p className="line-through text-sm text-[#878787]">{formatCurrency(originalPrice)}</p>

          <p className="text-3xl font-bold mb-2">
            {formatCurrency(discuntPrice)} no pix
          </p>

          <p className="text-sm text-[#878787]">Você economiza:<span className="font-semibold">10%</span>
          </p>

          <p className="mb-2">ou<span className="text-[#38373a] font-semibold">6x</span>de{""}<span className="text-[#38373a] font-semibold">{formatCurrency(inInstallmentsPrice)}
          </span>
          </p>

          <p className="max-w-[500px] mb-3">{filteredProduct?.description}</p>

          <div className="mb-6">
            <p className="text-sm">Calcular o prazo de entrega</p>
            <form className="flex gap-3">
              <input type="text" placeholder="Digite seu CEP"
              className="border border-[#c0c0c0]rounded-md p-3" />
            
              <button className="bg-black text-white py-3 px-6 rounded-md cursor-pointer hover:bg-gray-800">
                calcular
              </button>
            </form>

                <button className="bg-black w-full text-white py-3 px-6 rounded-md cursor-pointer mt-5 hover:bg-gray-800" onClick={() => addToCart(filteredProduct)}>
                  Adicionar ao carrinho
                </button>
          </div>
        </div>
      </div>

    </section>
  )
}
