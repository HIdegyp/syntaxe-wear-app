export const   LoginForm = () => { 
return(
<form className="flex flex-col gap-3.5">
    <input className="border rounded-[1px] w-full border-gray-200 text-black " 
    type="email" placeholder="E-mail" />
    <button className="bg-[#212a2f] w-full p-3.5 roudend-[1px] cursor-pointer text-white">Continuar</button>
</form>
)
}