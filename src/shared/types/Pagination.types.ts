export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginationMeta extends PaginationParams {
  total: number;
}

// Retorne isto quando a rota precisar de meta; o ResponseInterceptor monta { data, meta }.
export class WithMeta<T, M = PaginationMeta> {
  constructor(
    readonly data: T,
    readonly meta: M,
  ) {}
}
