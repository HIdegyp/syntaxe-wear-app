import { RouterProvider, createRouter } from '@tanstack/react-router'
import { routeTree } from './router-tree-gen'
import { CartProvider } from './components/contexts/CartProvider'

// Cria o roteador usando a árvore de rotas gerada automaticamente pelo TanStack.
const router = createRouter({
  routeTree,
})

// Registra o tipo do roteador para o TanStack tipar os caminhos e a navegação.
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}



  function App() {
    return (
      <CartProvider>
      <RouterProvider router={router}/>
      </CartProvider>)
  }


    

  export default App
