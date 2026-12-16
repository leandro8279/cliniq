import { PaginationParams, WithMeta } from "@/shared/types/Pagination.types";

export const getSkip = ({ page, limit }: PaginationParams): number => (page - 1) * limit;

export const buildPaginatedResult = <T>(data: T[], total: number, { page, limit }: PaginationParams): WithMeta<T[]> => new WithMeta(data, { total, page, limit });
