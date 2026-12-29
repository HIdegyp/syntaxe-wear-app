import { ProductsList } from '@/components/ProductsList'
import { products } from '@/mocks/products'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/products/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
  <div className="container pt-50 pb-10  px-2 md:px-10 mb-10 text-black bg-surface">

    <h1 className="text-3xl text-center mb-3">Lista de produtos</h1>

  <h2 className="text-center mb-10">Conforto expecional para suas aventuras do dia-a-dia</h2>

  <ProductsList products={products} />
   </div>

  )

}
