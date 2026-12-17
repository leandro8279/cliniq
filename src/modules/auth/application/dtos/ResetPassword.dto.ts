export interface ResetPasswordInput {
  tokenHash: string;
  newPassword: string;
}

export interface ResetPasswordOutput {
  message: string;
}

export function toResetPasswordResponse(): ResetPasswordOutput {
  return { message: "Senha redefinida com sucesso" };
}
