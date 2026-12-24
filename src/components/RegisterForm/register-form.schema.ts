import { validarCPF } from "../../utils/cpf-validator";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";




export const registerSchema = z.object({
  email: z
    .string()
    .min(1, "Email é obrigatório")
    .pipe(z.email({ error: "E-mail inválido" })),
    

  password: z
    .string()
    .min(8, "A senha deve ter no mínimo 8 caracteres"),

  confirmPassword: z
    .string()
    .min(1, "Confirme sua senha"),

  cpf: z
    .string()
    .min(1, "CPF é obrigatório")
    .refine((cpf) => validarCPF(cpf), {
      message: "CPF inválido",
    }),

  birthDate: z
    .string()
    .min(1, "Data de nascimento é obrigatória")
    .refine((date) => {
      const parsedDate = new Date(date);
      return (
        !isNaN(parsedDate.getTime()) &&
        parsedDate < new Date()
      );
    }, {
      message: "Data de nascimento inválida",
    }),

    cellphone: z
    .string()
    .min(1, "Celular é obrigatório")
    .regex(/^\(\d{2}\) \d{5}-\d{4}$/, "Celular inválido"),

  firstName: z
    .string()
    .min(1, "Primeiro nome é obrigatório"),

  lastName: z
    .string()
    .min(1, "Último nome é obrigatório"),
}).refine(
  ({ password, confirmPassword }) =>
    !confirmPassword || password === confirmPassword,
  {
    message: "As senhas não coincidem",
    path: ["confirmPassword"],
  },
);

type RegisterFormData = z.infer<typeof registerSchema>;

export const useRegisterForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
    reset
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: "onBlur",
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
    criteriaMode: "all",

    });

  return {
    handleSubmit,
    register,
    isSubmitting,
    errors,
    setError,
    reset
  };
}