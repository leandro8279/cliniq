import { StreamableFile, type CallHandler, type ExecutionContext, type NestInterceptor } from "@nestjs/common";

import { map, type Observable } from "rxjs";

import { WithMeta } from "@/shared/types/Pagination.types";

export class ResponseInterceptor implements NestInterceptor {
  intercept(_context: ExecutionContext, next: CallHandler): Observable<unknown> {
    return next.handle().pipe(
      map((result: unknown) => {
        if (result === undefined || result instanceof StreamableFile) return result; // 204 e downloads
        if (result instanceof WithMeta) return { data: result.data, meta: result.meta };
        return { data: result };
      }),
    );
  }
}
