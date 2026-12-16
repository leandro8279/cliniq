export const HASH_PROVIDER = Symbol("HASH_PROVIDER");

export interface IHashProvider {
  generateHash(payload: string): Promise<string>;
  compareHash(payload: string, hashed: string): Promise<boolean>;
}
