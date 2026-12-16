export const EMAIL_PROVIDER = Symbol("EMAIL_PROVIDER");

export interface IEmailProvider {
  send(to: string, subject: string, body: string): Promise<void>;
}
