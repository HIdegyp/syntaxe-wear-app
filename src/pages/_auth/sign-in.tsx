import { Link, createFileRoute } from '@tanstack/react-router'
import { LoginForm } from '../../components/LoginForm'
import { Logo } from '@/Logo'
import GoogleIcon from '@/assets/images/google-icon.png'
import { Seperator } from '@/components/Seperator'

export const Route = createFileRoute('/_auth/sign-in')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <section className="flex min-h-screen w-full items-center justify-center bg-[#f5f5f5] p-5">
      <div className="flex w-full max-w-[400px] flex-col gap-6 rounded-lg bg-white p-6 shadow-md">
        <div className="flex flex-col gap-3.5">
          <Logo />
          <h2 className="text-2xl font-bold text-black">Entrar</h2>
          <p className="text-sm text-gray-600">Escolha como você gostaria de entrar</p>
          <button
            type="button"
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-gray-300 py-3 transition hover:bg-gray-50"
          >
            <img className="h-5 w-5 object-contain" src={GoogleIcon} alt="" />
            <span className="text-sm font-medium text-black">Entrar com Google</span>
          </button>

          <Seperator />
          <LoginForm />

          <p className="text-sm text-gray-600 mt-6 text-center">
            Aindanão possui uma conta?{' '}
            <Link to="/sign-up" className="text-sm font-medium text-[#5433eb] hover:underline">
              Cadastre-se
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}