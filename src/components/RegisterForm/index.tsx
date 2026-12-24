import { useRegisterForm } from "./register-form.schema"

export const RegisterForm = () => {
    const { register, errors, isSubmitting, } = useRegisterForm()

 
        return (
        <form className="text-black" >
            <div>
                <label className="text-xs text-gray-600" htmlFor="email">Email</label>
                <input
                    className={`w-full border rounded-xs px-1 mt-1 focus:outline-none focus:ring-2 ${errors.email ? "border-red-500 focus:ring-red-400" : "border-gray-300 focus:ring-[#5433eb]"}`}
                    aria-invalid={Boolean(errors.email)}
                    type="email"
                    {...register("email")}
                />
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
            </div>

            <div>
                <label className="text-xs text-gray-600" htmlFor="password">Senha</label>
                <input
                    className={`w-full border rounded-xs px-1 mt-1 focus:outline-none focus:ring-2 ${errors.password ? "border-red-500 focus:ring-red-400" : "border-gray-300 focus:ring-[#5433eb]"}`}
                    aria-invalid={Boolean(errors.password)}
                    type="password"
                    {...register("password")}
                />
                {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>}
            </div>

            <div>
                <label className="text-xs text-gray-600" htmlFor="confirmPassword">Confirmar senha</label>
                <input
                    className={`w-full border rounded-xs px-1 mt-1 focus:outline-none focus:ring-2 ${errors.confirmPassword ? "border-red-500 focus:ring-red-400" : "border-gray-300 focus:ring-[#5433eb]"}`}
                    aria-invalid={Boolean(errors.confirmPassword)}
                    type="password"
                    {...register("confirmPassword")}
                />
                {errors.confirmPassword && <p className="text-xs text-red-500 mt-1">{errors.confirmPassword.message}</p>}
            </div>

            <div>
                <label className="text-xs text-gray-600" htmlFor="firstName">Nome</label>
                <input
                    className={`w-full border rounded-xs px-1 mt-1 focus:outline-none focus:ring-2 ${errors.firstName ? "border-red-500 focus:ring-red-400" : "border-gray-300 focus:ring-[#5433eb]"}`}
                    aria-invalid={Boolean(errors.firstName)}
                    type="text"
                    {...register("firstName")}
                />
                {errors.firstName && <p className="text-xs text-red-500 mt-1">{errors.firstName.message}</p>}
            </div>

            <div>
                <label className="text-xs text-gray-600" htmlFor="lastName">Sobrenome</label>
                <input
                    className={`w-full border rounded-xs px-1 mt-1 focus:outline-none focus:ring-2 ${errors.lastName ? "border-red-500 focus:ring-red-400" : "border-gray-300 focus:ring-[#5433eb]"}`}
                    aria-invalid={Boolean(errors.lastName)}
                    type="text"
                    {...register("lastName")}
                />
                {errors.lastName && <p className="text-xs text-red-500 mt-1">{errors.lastName.message}</p>}
            </div>

            <div>
                <label className="text-xs text-gray-600" htmlFor="birthDate">Data de nascimento</label>
                <input
                    className={`w-full border rounded-xs px-1 mt-1 focus:outline-none focus:ring-2 ${errors.birthDate ? "border-red-500 focus:ring-red-400" : "border-gray-300 focus:ring-[#5433eb]"}`}
                    aria-invalid={Boolean(errors.birthDate)}
                    type="date"
                    {...register("birthDate")}
                />
                {errors.birthDate && <p className="text-xs text-red-500 mt-1">{errors.birthDate.message}</p>}
            </div>

            <div>
                <label className="text-xs text-gray-600" htmlFor="cpf">CPF</label>
                <input
                    className={`w-full border rounded-xs px-1 mt-1 focus:outline-none focus:ring-2 ${errors.cpf ? "border-red-500 focus:ring-red-400" : "border-gray-300 focus:ring-[#5433eb]"}`}
                    aria-invalid={Boolean(errors.cpf)}
                    type="text"
                    {...register("cpf")}
                />
                {errors.cpf && <p className="text-xs text-red-500 mt-1">{errors.cpf.message}</p>}
            </div>

            <div>
                <label className="text-xs text-gray-600" htmlFor="cellphone">Telefone</label>
                <input
                    className={`w-full border rounded-xs px-1 mt-1 focus:outline-none focus:ring-2 ${errors.cellphone ? "border-red-500 focus:ring-red-400" : "border-gray-300 focus:ring-[#5433eb]"}`}
                    aria-invalid={Boolean(errors.cellphone)}
                    type="tel"
                    {...register("cellphone")}
                />
                {errors.cellphone && <p className="text-xs text-red-500 mt-1">{errors.cellphone.message}</p>}
            </div>

            <button disabled={isSubmitting} className="bg-[#5433eb] text-white font-semibold uppercase rounded-md py-3 transition-all hover:bg-[#4028c7] disabled:opacity-50 w-full cursor-pointer mt-5">
                {isSubmitting ? "Enviando..." : "Cadastrar"}
            </button>
        </form>
    )

}