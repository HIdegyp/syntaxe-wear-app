export const Subscription = () => {
    return (
          <form className="flex flex-col">
                            <label htmlFor="newsLetter">Inscreva-se para receber nossos e-mail  </label>
                                <input type="email" id="newsLetter" name="newsLetter"
                                    placeholder="Seu melhor e-mail"
                                    className="rounded-[30px] bg-white py-3 px-5 placeholder-gray-400"  />
                          
                        </form>
    )
}