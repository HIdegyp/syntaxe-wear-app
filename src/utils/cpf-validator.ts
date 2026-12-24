export function validarCPF(cpf: string): boolean {
  // Remove pontos e traço
  cpf = cpf.replace(/\D/g, "");

  // Verifica se possui 11 dígitos
  if (cpf.length !== 11) return false;

  // Impede CPFs com números repetidos
  if (/^(\d)\1{10}$/.test(cpf)) return false;

  // Valida o primeiro dígito verificador
  let soma = 0;

  for (let i = 0; i < 9; i++) {
    soma += Number(cpf[i]) * (10 - i);
  }

  let resto = (soma * 10) % 11;

  if (resto === 10) resto = 0;

  if (resto !== Number(cpf[9])) return false;

  // Valida o segundo dígito verificador
  soma = 0;

  for (let i = 0; i < 10; i++) {
    soma += Number(cpf[i]) * (11 - i);
  }

  resto = (soma * 10) % 11;

  if (resto === 10) resto = 0;

  return resto === Number(cpf[10]);
}
