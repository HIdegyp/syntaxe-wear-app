import { RegisterForm } from '@/components/RegisterForm'
import { Seperator } from '@/components/Seperator'
import { Logo } from '@/Logo'
import { Link, createFileRoute } from '@tanstack/react-router'
import GoogleIcon from '@/assets/images/google-icon.png'


export const Route = createFileRoute('/_auth/sign-up')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <section className="flex min-h-screen w-full items-center justify-center bg-[#f5f5f5] p-5">
      <div className="flex w-full max-w-[400px] flex-col gap-6 rounded-lg bg-white p-6 shadow-md">
        <Logo/>
    <RegisterForm />
    <Seperator/>

    <button
      type="button"
      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-gray-300 py-3 transition hover:bg-gray-50"
    >
      <img className="h-5 w-5 object-contain" src={GoogleIcon} alt="" />
      <span className="text-sm font-medium text-black">Entrar com Google</span>
    </button>

    <p className="text-sm text-gray-600 mt-6 text-center ">
      Já tem uma conta ? <Link to="/sign-in" className="text-sm font-medium text-[#5433eb] hover:underline">
        Faça login
      </Link>
    </p>
    </div>
    </section>
  )
  
}
